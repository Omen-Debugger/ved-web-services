from flask import Blueprint, render_template, request, redirect, flash, session, url_for
from flask_bcrypt import Bcrypt
from datetime import timedelta
import mysql.connector
from utils.database import get_db_connection

auth = Blueprint('auth', __name__)
bcrypt = Bcrypt()

def find_user_by_email(email):
    db = get_db_connection()
    cursor = db.cursor(dictionary=True)
    try:
        cursor.execute("SELECT * FROM users WHERE email = %s", (email,))
        return cursor.fetchone()
    finally:
        cursor.close()
        db.close()

@auth.route('/login', methods=['POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        
        if not email or not password:
            flash('Please fill in all fields', 'login_error')
            return redirect(url_for('auth.signup'))
        
        user = find_user_by_email(email)
        
        if not user:
            flash('No user found with that email address', 'login_error')
            return redirect(url_for('auth.signup'))
        
        if not bcrypt.check_password_hash(user['password'], password):
            flash('Incorrect password', 'login_error')
            return redirect(url_for('auth.signup'))
        
        # Successful login
        session.permanent = True
        session['user_id'] = user['user_id']
        session['user_name'] = user['name']
        session['user_email'] = user['email']
        
        flash('Login successful!', 'success')
        return redirect(url_for('home.home'))
    
    return redirect(url_for('auth.signup'))

@auth.route("/signup", methods=["GET", "POST"])
def signup():
    if "user_id" in session:
        return redirect(url_for("home.home"))
    
    if request.method == "POST":
        name = request.form.get("name")
        email = request.form.get("email")
        password = request.form.get("password")
        confirm_password = request.form.get("confirm_password")
        
        if not all([name, email, password, confirm_password]):
            flash("Please fill in all fields", "signup_error")
            return redirect(url_for("auth.signup"))
        
        if password != confirm_password:
            flash("Passwords do not match", "signup_error")
            return redirect(url_for("auth.signup"))
        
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
            return redirect(url_for("home.home"))
        except mysql.connector.IntegrityError:
            flash("Email already exists!", "signup_error")
        except mysql.connector.Error as err:
            flash(f"Database error: {err}", "signup_error")
        finally:
            cursor.close()
            db.close()
    
    return render_template("signup.html")

@auth.route("/logout")
def logout():
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for("auth.signup"))