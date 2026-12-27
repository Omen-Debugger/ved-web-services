
"""
from flask import Flask, render_template, request, redirect, flash, session, url_for
from flask_bcrypt import Bcrypt
from datetime import timedelta
import mysql.connector

app = Flask(__name__)
bcrypt = Bcrypt(app)
app.permanent_session_lifetime = timedelta(days=365)

# Database configuration
db_config = {
    "host": "localhost",
    "user": "root",
    "password": "",  # Update with your MySQL password
    "database": "vws_db"
}

def get_db_connection():
    try:
        return mysql.connector.connect(**db_config)
    except mysql.connector.Error as err:
        app.logger.error(f"Database connection failed: {err}")
        raise

def find_user_by_email(email):
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cursor.fetchone()
        return user
    except mysql.connector.Error as err:
        app.logger.error(f"Database error: {err}")
        return None
    finally:
        cursor.close()
        db.close()

def check_password(hashed_password, password):
    return bcrypt.check_password_hash(hashed_password, password)


@app.route("/")
def loading():
    return render_template("loading.html")

@app.route('/login', methods=['POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        if not email or not password:
            flash('Please fill in all fields', 'login_error')
            return redirect(url_for('signup'))

        user = find_user_by_email(email)

        if not user:
            flash('No user found with that email address', 'login_error')
            return redirect(url_for('signup'))

        if not check_password(user['password'], password):
            flash('Incorrect password', 'login_error')
            return redirect(url_for('signup'))

        # Successful login
        session.permanent = True
        session['user_id'] = user['user_id']
        session['user_name'] = user['name']
        session['user_email'] = user['email']

        flash('Login successful!', 'success')
        return redirect(url_for('home'))

    return redirect(url_for('signup'))

@app.route("/signup", methods=["GET", "POST"])
def signup():
    if "user_id" in session:
        return redirect(url_for("home"))

    if request.method == "POST":
        action = request.form.get("action")
        if action == "signup":
            name = request.form.get("name")
            email = request.form.get("email")
            password = request.form.get("password")
            confirm_password = request.form.get("confirm_password")

            if not all([name, email, password, confirm_password]):
                flash("Please fill in all fields", "signup_error")
                return redirect(url_for("signup"))

            if password != confirm_password:
                flash("Passwords do not match", "signup_error")
                return redirect(url_for("signup"))

            hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")
            db = get_db_connection()
            cursor = db.cursor()
            try:
                cursor.execute(
                    "INSERT INTO users (name, email, password) VALUES (%s, %s, %s)",
                    (name, email, hashed_password)
                )
                db.commit()

                # Automatically log in the user after signup
                session.permanent = True
                session['user_id'] = cursor.lastrowid
                session['user_name'] = name
                session['user_email'] = email

                flash("Signup successful! You are now logged in.", "success")
                return redirect(url_for("home"))
            except mysql.connector.IntegrityError:
                flash("Email already exists!", "signup_error")
            except mysql.connector.Error as err:
                flash(f"Database error: {err}", "signup_error")
            finally:
                cursor.close()
                db.close()

    return render_template("signup.html")

@app.route("/home")
def home():
    if "user_id" not in session:
        flash('Please log in to access this page', 'login_error')
        return redirect(url_for("signup"))  # Redirect to signup if not logged in
    return render_template("home.html")

@app.route("/logout")
def logout():
    session.pop("user_id", None)
    session.pop("user_name", None)
    session.pop('_flashes', None)
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for("signup"))

if __name__ == "__main__":
    app.run(debug=True)
"""

import os
from dotenv import load_dotenv

load_dotenv()
from flask import Flask, jsonify
from blueprints.loading import loading_bp
from blueprints.login import login_bp
from blueprints.signup import signup_bp
from blueprints.home import home_bp
from blueprints.chatbot import chatbot_bp
from blueprints.contact import contact_bp  # Add this line
from utils.database import get_db_connection
from utils.security import configure_security
from flask_bcrypt import Bcrypt
from datetime import timedelta
from blueprints.about import about_bp
from blueprints.aws import aws_bp

def create_app():
    app = Flask(__name__)

    # Configuration
    app.secret_key = os.getenv("FLASK_SECRET_KEY")
    app.permanent_session_lifetime = timedelta(days=365)

    # Initialize extensions
    bcrypt = Bcrypt(app)

    # Register blueprints
    app.register_blueprint(loading_bp)
    app.register_blueprint(login_bp)
    app.register_blueprint(signup_bp)
    app.register_blueprint(home_bp)
    app.register_blueprint(chatbot_bp)
    app.register_blueprint(about_bp)
    app.register_blueprint(contact_bp)
    app.register_blueprint(aws_bp)

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)
