import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";

const Home = ({ isAuthenticated }) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-4 overflow-hidden">
        {/* Background glow: radial gradients fade out by themselves, so there are no cut-off edges */}
        <div className="absolute inset-0 pointer-events-none animate-pulse bg-[radial-gradient(ellipse_35%_45%_at_15%_35%,rgba(202,138,4,0.16),transparent_70%)]"></div>
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_40%_48%_at_85%_52%,rgba(202,138,4,0.12),transparent_70%)]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
            <span className="block leading-tight">Voice-Driven Analytics</span>
            <span className="block mt-3 text-4xl md:text-6xl leading-tight">
              Made Simple
            </span>
          </h1>

          <p className="text-xl leading-relaxed text-gray-300 mb-10 max-w-3xl mx-auto">
            Query SQL and spreadsheet datasets using natural language.{" "}
            <span className="text-yellow-400 inline-block">
              No code required.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isAuthenticated ? (
              <Button
                onClick={() => navigate("/register")}
                className="text-lg px-8 py-4"
              >
                Get Started Free
              </Button>
            ) : (
              <Button
                onClick={() => navigate("/dashboard")}
                className="text-lg px-8 py-4"
              >
                Go to Dashboard
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Powerful Features for Modern Analytics
            </h2>

            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Everything you need to query and analyze your data using natural
              language
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SQL Queries */}
            <Card hover>
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-yellow-500/30">
                <svg
                  className="w-6 h-6 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4 8a9 9 0 110-18 9 9 0 010 18z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold text-yellow-400 mb-3">
                SQL Queries
              </h3>

              <p className="text-gray-400">
                Query your relational databases using natural language. No SQL
                knowledge required.
              </p>
            </Card>

            {/* Spreadsheet Analytics */}
            <Card hover>
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-lg flex items-center justify-center mb-4 shadow-lg shadow-yellow-500/30">
                <svg
                  className="w-6 h-6 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                Spreadsheet Analytics
              </h3>

              <p className="text-gray-400">
                Analyze CSV and Excel files with simple voice commands. No code
                required.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;