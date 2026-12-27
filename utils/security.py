from flask_bcrypt import Bcrypt

bcrypt = Bcrypt()

def check_password(hashed_password, password):
    return bcrypt.check_password_hash(hashed_password, password)

def configure_security(app):
    bcrypt.init_app(app)