from flask import Blueprint, request, redirect, flash, session, render_template, url_for
from utils.database import get_db_connection
from utils.security import bcrypt

signup_bp = Blueprint('signup', __name__)

@signup_bp.route("/signup", methods=["GET", "POST"])
def signup():
    if "user_id" in session:
        return redirect(url_for('home.content'))
    
    if request.method == "POST":
        action = request.form.get("action")
        if action == "signup":
            name = request.form.get("name")
            email = request.form.get("email")
            password = request.form.get("password")
            confirm_password = request.form.get("confirm_password")
            
            if not all([name, email, password, confirm_password]):
                flash("Please fill in all fields", "signup_error")
                return redirect(url_for('signup.signup'))
            
            if password != confirm_password:
                flash("Passwords do not match", "signup_error")
                return redirect(url_for('signup.signup'))
            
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
                return redirect(url_for('home.content'))
            except mysql.connector.IntegrityError:
                flash("Email already exists!", "signup_error")
            except mysql.connector.Error as err:
                flash(f"Database error: {err}", "signup_error")
            finally:
                cursor.close()
                db.close()
    
    return render_template("signup.html")