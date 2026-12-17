import os
import shutil
from typing import List
from fastapi import APIRouter, HTTPException, UploadFile, File, status, Depends
from sqlalchemy import create_engine, text

from auth.dependencies import require_user
from datasources.schemas import (
    SQLConnectionRequest,
    DataSourceResponse,
    SQLType
)
from datasources.store import save_datasource, list_datasources, delete_datasource
from utils.sql import build_sql_url
from utils.tabular import ALLOWED_EXTENSIONS, read_table

router = APIRouter(prefix="/datasources", tags=["datasources"])

UPLOAD_DIR = "data/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.get("/", response_model=List[dict])
def get_datasources(user: dict = Depends(require_user)):
    """
    List all saved data sources for the current user.
    """
    return list_datasources(str(user["id"]))

@router.post("/sql/connect", response_model=DataSourceResponse)
def connect_sql(payload: SQLConnectionRequest, user: dict = Depends(require_user)):
    """
    Connect to a SQL database (MySQL or PostgreSQL).
    """
    db_url = build_sql_url(
        payload.type.value, username=payload.username, password=payload.password,
        host=payload.host, port=payload.port, database=payload.database,
    )
    
    try:
        engine = create_engine(db_url)
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
            
        # Save connection details
        saved = save_datasource(str(user["id"]), payload.type.value, payload.dict())
        datasource_id = str(saved["_id"]) if saved else None
        
        return DataSourceResponse(
            message=f"Successfully connected to {payload.type.value} database",
            status="success",
            datasource_id=datasource_id,
            details={"database": payload.database, "host": payload.host}
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to connect to database: {str(e)}"
        )

@router.post("/pandas/upload", response_model=DataSourceResponse)
def upload_pandas(file: UploadFile = File(...), user: dict = Depends(require_user)):
    """
    Upload a CSV or Excel file for Pandas analysis.
    """
    # Keep only the file name: "../x.csv" must not reach outside the user's folder.
    filename = os.path.basename((file.filename or "").replace("\\", "/"))
    if not filename.lower().endswith(ALLOWED_EXTENSIONS):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid file format. Please upload a CSV or Excel file."
        )
    
    # Use user ID in filename to avoid collisions or organize folders
    user_upload_dir = os.path.join(UPLOAD_DIR, str(user["id"]))
    os.makedirs(user_upload_dir, exist_ok=True)
    file_path = os.path.join(user_upload_dir, filename)
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Verify if it can be read by pandas
        df = read_table(file_path)
            
        # Save datasource details
        details = {
            "filename": filename,
            "path": file_path,
            "rows": len(df),
            "columns": list(df.columns)
        }
        saved = save_datasource(str(user["id"]), "pandas", details)
        datasource_id = str(saved["_id"]) if saved else None
            
        return DataSourceResponse(
            message="Successfully uploaded and verified file",
            status="success",
            datasource_id=datasource_id,
            details=details
        )
    except Exception as e:
        # Clean up if failed
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Failed to process file: {str(e)}"
        )


@router.delete("/{datasource_id}")
def remove_datasource(datasource_id: str, user: dict = Depends(require_user)):
    """
    Delete a saved datasource connection.
    """
    deleted = delete_datasource(datasource_id, str(user["id"]))
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Datasource not found or access denied"
        )
    return {"message": "Datasource deleted", "status": "success"}
