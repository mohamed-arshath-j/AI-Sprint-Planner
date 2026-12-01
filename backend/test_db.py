from database import engine
from sqlalchemy import text

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1"))
        print("PostgreSQL Connected Successfully!")
        print("Test Result:", result.fetchone())

except Exception as e:
    print("Database Connection Failed!")
    print(e)