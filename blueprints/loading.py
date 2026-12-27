from flask import Blueprint, render_template

loading_bp = Blueprint('loading', __name__)

@loading_bp.route("/")
def loading():
    return render_template("loading.html")