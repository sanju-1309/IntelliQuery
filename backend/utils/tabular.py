"""Reading uploaded CSV / Excel files (shared by upload and query code)."""
import pandas as pd

ALLOWED_EXTENSIONS = (".csv", ".xlsx", ".xls")


def read_table(path: str) -> pd.DataFrame:
    """Load a CSV or Excel file into a DataFrame. The extension may be in any case."""
    name = path.lower()
    if name.endswith(".csv"):
        with open(path, "rb") as f:
            start = f.read(2)
        if start in (b"\xff\xfe", b"\xfe\xff"):
            return pd.read_csv(path, encoding="utf-16")
        # Excel on Windows often saves CSV as cp1252 rather than UTF-8.
        for encoding in ("utf-8-sig", "cp1252"):
            try:
                return pd.read_csv(path, encoding=encoding)
            except UnicodeDecodeError:
                pass
        return pd.read_csv(path, encoding="latin-1")
    if name.endswith(".xls"):
        # Old Excel format, read by the python-calamine package.
        return pd.read_excel(path, engine="calamine")
    if name.endswith(".xlsx"):
        return pd.read_excel(path)
    raise ValueError(f"Unsupported file format: {path}")
