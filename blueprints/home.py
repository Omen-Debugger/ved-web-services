from flask import Blueprint, render_template, redirect, flash, session, url_for, request, jsonify
import mysql.connector
from mysql.connector import Error
from datetime import datetime

home_bp = Blueprint('home', __name__)
# Database configuration
db_config = {
    'host': '127.0.0.1',
    'port':3307,
    'user': 'root',
    'password': '',  # Leave empty for default XAMPP
    'database': 'vws_db'
}

def create_connection():
    """Create a database connection"""
    try:
        connection = mysql.connector.connect(**db_config)
        return connection
    except Error as e:
        print(f"Error connecting to MySQL: {e}")
        return None

def create_table():
    """Create requirements table if not exists"""
    create_table_sql = """
    CREATE TABLE IF NOT EXISTS requirements (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        cpu VARCHAR(20) NOT NULL,
        storage VARCHAR(20) NOT NULL,
        os VARCHAR(50) NOT NULL,
        created_at DATETIME NOT NULL
    )
    """
    try:
        connection = create_connection()
        if connection:
            cursor = connection.cursor()
            cursor.execute(create_table_sql)
            connection.commit()
            cursor.close()
            connection.close()
    except Error as e:
        print(f"Error creating table: {e}")

# Create table when blueprint is initialized
create_table()

@home_bp.route("/home")
def home():
    if "user_id" not in session:
        flash('Please log in to access this page', 'login_error')
        return redirect(url_for('signup.signup'))
    return render_template("home.html", name=session.get('name'))

@home_bp.route('/save-requirements', methods=['POST'])
def save_requirements():
    if "user_id" not in session:
        return jsonify({'success': False, 'message': 'Not logged in'}), 401

    data = request.get_json()
    required_fields = ['email', 'phone', 'cpu', 'storage', 'os']

    if not all(field in data for field in required_fields):
        return jsonify({'success': False, 'message': 'Missing required fields'}), 400

    try:
        connection = create_connection()
        if connection:
            cursor = connection.cursor()

            insert_query = """
            INSERT INTO requirements
            (user_id, email, phone, cpu, storage, os, created_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s)
            """

            record = (
                session['user_id'],
                data['email'],
                data['phone'],
                data['cpu'],
                data['storage'],
                data['os'],
                datetime.now()
            )

            cursor.execute(insert_query, record)
            connection.commit()

            requirement_id = cursor.lastrowid
            cursor.close()
            connection.close()

            return jsonify({
                'success': True,
                'message': 'Requirements saved successfully',
                'requirement_id': requirement_id
            })
        else:
            return jsonify({
                'success': False,
                'message': 'Database connection failed'
            }), 500

    except Error as e:
        return jsonify({
            'success': False,
            'message': f'Error saving requirements: {str(e)}'
        }), 500

@home_bp.route("/content")
def content():
    if "user_id" not in session:
        flash('Please log in to access this page', 'login_error')
        return redirect(url_for('signup.signup'))

    # Get user initial from session
    user_initial = session['user_name'][0].upper() if 'user_name' in session else '?'
    return render_template("content.html", user_initial=user_initial)

@home_bp.route('/load-content/<content_name>')
def load_content(content_name):
    if "user_id" not in session:
        return jsonify({'error': 'Unauthorized'}), 401

    if content_name == 'home':
        return render_template('home.html')
    elif content_name == 'compute':
        return render_template('compute.html')
    elif content_name=="storage" :
        return render_template('storage.html')
    # Add other content cases as needed
    return render_template('home.html')

@home_bp.route('/set-theme', methods=['POST'])
def set_theme():
    if "user_id" not in session:
        return jsonify({'error': 'Unauthorized'}), 401

    theme = request.json.get('theme')
    session['dark_mode'] = theme == 'dark'
    return jsonify({'status': 'success'})

@home_bp.route("/logout")
def logout():
    session.pop("user_id", None)
    session.pop("user_name", None)
    session.pop('_flashes', None)
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for('signup.signup'))
