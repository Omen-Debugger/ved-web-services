import mysql.connector
from flask import current_app


def get_db_connection():
    try:
        return mysql.connector.connect(
            host="127.0.0.1", port=3307, user="root", password="", database="vws_db"
        )
    except mysql.connector.Error as err:
        current_app.logger.error(f"Database connection failed: {err}")
        raise


def find_user_by_email(email):
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        return user
    except mysql.connector.Error as err:
        current_app.logger.error(f"Database error: {err}")
        return None
    finally:
        cursor.close()
        db.close()
