# blueprints/contact.py
import os
from dotenv import load_dotenv

load_dotenv()
from flask import Blueprint, render_template, request, jsonify
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import smtplib

contact_bp = Blueprint('contact', __name__, template_folder='templates')

# Email configuration (replace with your actual email settings)
SENDER_EMAIL = os.getenv("SENDER_EMAIL")
SENDER_PASSWORD = os.getenv("SENDER_PASSWORD")
RECEIVER_EMAIL = os.getenv("RECEIVER_EMAIL")     # Replace with your email password or app-spe  # Replace with the recipient email
SMTP_SERVER = "smtp.gmail.com"          # Use your SMTP server (e.g., smtp.gmail.com for Gmail)
SMTP_PORT = 587                         # Port for TLS

@contact_bp.route('/contact_us')
def contact_us():
    return render_template('contact_us.html')

@contact_bp.route('/submit', methods=['POST'])
def submit_form():
    f_name = request.form.get("first-name")
    s_name = request.form.get("last-name")
    email = request.form.get("email")
    phone = request.form.get("phone")
    message = request.form.get("message")

    # Check if the checkbox is selected
    subscribe = "Yes" if "subscribe" in request.form else "No"

    # Email Content
    subject = "New Contact Form Submission"
    body = f"""
    Name: {f_name} {s_name}
    Email: {email}
    Phone: {phone}
    I would like to receive news and offers via email: {subscribe}

    Message:
    {message}
    """

    try:
        msg = MIMEMultipart()
        msg['From'] = SENDER_EMAIL
        msg['To'] = RECEIVER_EMAIL
        msg['Subject'] = subject
        msg.attach(MIMEText(body, 'plain'))

        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.sendmail(SENDER_EMAIL, RECEIVER_EMAIL, msg.as_string())
        server.quit()

        return jsonify({"success": True, "message": "Your message has been sent. We will contact you soon."})

    except Exception as e:
        return jsonify({"success": False, "message": "Error sending message. Please try again later." + str(e)})
