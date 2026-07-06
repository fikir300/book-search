"""
Main API module for the Bookaneers E-Commerce platform.
Handles book searching and detailed book retrieval.
"""
import logging
import psycopg2
from fastapi import FastAPI, Query, HTTPException

app = FastAPI()

# Setup basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Database configuration - In a real app, use environment variables
# Example: DB_URL = os.getenv("DATABASE_URL")
DB_CONFIG = {
    "dbname": "default_database",
    "user": "username",
    "password": "password",
    "host": "db",
    "port": "5432"
}

def get_db_connection():
    """Helper to create a database connection."""
    return psycopg2.connect(**DB_CONFIG)

@app.get("/")
def root():
    """Root endpoint for health checks."""
    return {"message": "FastAPI is running!"}

@app.get("/search")
def search_books(query: str = Query(..., min_length=1)):
    """
    Search for books in the database.
    """
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                # Use ILIKE for case-insensitive search
                sql = "SELECT * FROM books WHERE book_name ILIKE %s OR author ILIKE %s LIMIT 10"
                cur.execute(sql, (f"%{query}%", f"%{query}%"))
                columns = [desc[0] for desc in cur.description]
                results = [dict(zip(columns, row)) for row in cur.fetchall()]
                return {"results": results}
    except Exception as e:
        logger.error("Search error: %s", e, exc_info=True)
        raise HTTPException(status_code=500, detail="Internal Server Error") from e

@app.get("/view_book")
def view_book(book_id: int = Query(..., alias="query")):
    """
    Fetch details for a single book by its index/ID.
    """
    try:
        with get_db_connection() as conn:
            with conn.cursor() as cur:
                cur.execute('SELECT * FROM books WHERE index = %s', (book_id,))
                result = cur.fetchone()

                if not result:
                    raise HTTPException(status_code=404, detail="Book not found")

                columns = [desc[0] for desc in cur.description]
                return dict(zip(columns, result))
    except psycopg2.Error as e:
        logger.error("Database error: %s", e, exc_info=True)
        raise HTTPException(status_code=500, detail="Database connection failed") from e
