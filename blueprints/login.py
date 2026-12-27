from flask import Blueprint, request, redirect, flash, session, url_for
from utils.database import find_user_by_email
from utils.security import check_password

login_bp = Blueprint('login', __name__)

@login_bp.route('/login', methods=['POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        
        if not email or not password:
            flash('Please fill in all fields', 'login_error')
            return redirect(url_for('signup.signup'))
        
        user = find_user_by_email(email)
        
        if not user:
            flash('No user found with that email address', 'login_error')
            return redirect(url_for('signup.signup'))
        
        if not check_password(user['password'], password):
            flash('Incorrect password', 'login_error')
            return redirect(url_for('signup.signup'))
        
        # Successful login
        session.permanent = True
        session['user_id'] = user['user_id']
        session['user_name'] = user['name']
        session['user_email'] = user['email']
        
        flash('Login successful!', 'success')
        return redirect(url_for('home.content'))
    
    return redirect(url_for('signup.signup'))