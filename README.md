# Ved Web Services (VWS)

A Flask-based web application that provides a platform for virtual machine provisioning and cloud storage management through Amazon Web Services (AWS), with AI-powered technical assistance.

## Overview

Ved Web Services (VWS) is a web application developed as an academic project to explore web development, database integration, cloud computing, and AI integration.

The platform allows users to register, log in, submit cloud resource requirements, and interact with AWS services through a web interface. It also includes an AI-powered chatbot named Maddy to assist users with technology-related queries.

## Features

- **User Authentication:** User registration, login, logout, and password hashing.
- **AWS EC2 Integration:** Create virtual machine instances by specifying AMI, instance type, key pair, instance count, and storage size.
- **AWS S3 Integration:** Create cloud storage buckets by specifying bucket names and AWS regions.
- **AI Chatbot:** Gemini-powered chatbot for technology-related assistance.
- **Database Integration:** MySQL database for user information and cloud resource requirements.
- **Contact Form:** Submit enquiries through an email-based contact system.
- **Web Interface:** Separate pages for home, about, compute, storage, and contact sections.
- **Theme Management:** User interface theme preferences.

## Technologies Used

| Category | Technologies |
|---|---|
| Backend | Python, Flask |
| Frontend | HTML, CSS, JavaScript |
| Database | MySQL |
| Cloud Platform | Amazon Web Services (AWS) |
| AWS Services | EC2, S3 |
| AWS SDK | Boto3 |
| AI Integration | Google Gemini API |
| Authentication | Flask-Bcrypt |
| Configuration | Python dotenv |
| Version Control | Git, GitHub |

## Project Structure

```text
final/
│
├── app.py
├── blueprints/
│   ├── about.py
│   ├── auth.py
│   ├── aws.py
│   ├── chatbot.py
│   ├── contact.py
│   ├── home.py
│   ├── loading.py
│   ├── login.py
│   └── signup.py
│
├── database
├── path/
├── static/
├── templates/
├── utils/
│   ├── config.py
│   ├── database.py
│   └── security.py
│
├── requirements.txt
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the application:

- Python 3.10 or later
- MySQL Server
- AWS account
- AWS credentials configured with appropriate EC2 and S3 permissions
- Google Gemini API key

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
cd YOUR-REPOSITORY
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it:

**macOS / Linux**
```bash
source .venv/bin/activate
```

**Windows**
```bash
.venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure MySQL

Create the database using the provided SQL script:

```bash
mysql -u root -p < database
```

Update the database connection settings in the relevant configuration files to match your local MySQL setup.

### 5. Configure environment variables

Create a `.env` file in the project root directory.

Add the following configuration:

```env
FLASK_SECRET_KEY=your_flask_secret_key

GEMINI_API_KEY=your_gemini_api_key

SENDER_EMAIL=your_email@gmail.com
SENDER_PASSWORD=your_gmail_app_password
RECEIVER_EMAIL=recipient@example.com
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your `.env` file or expose API keys, passwords, or secret credentials publicly.

### 6. Configure AWS

Configure AWS credentials using the AWS CLI:

```bash
aws configure
```

Provide your AWS Access Key ID, Secret Access Key, default region, and output format.

Ensure the IAM identity has the required EC2 and S3 permissions.

Review the security group configuration in `blueprints/aws.py` and update it for your AWS environment before creating instances.

### 7. Run the application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## AWS Integration

The application uses Boto3 to communicate with AWS services.

**Amazon EC2**
- Launch virtual machine instances.
- Configure instance type and AMI.
- Specify instance count.
- Configure root storage size.
- Assign an instance name and key pair.

**Amazon S3**
- Create storage buckets.
- Specify bucket names.
- Select AWS regions.

AWS operations may incur charges depending on the resources created.

## Future Improvements

- Docker containerization.
- Infrastructure provisioning automation using Terraform.
- Improved AWS resource management.
- Centralized application configuration.
- Enhanced error handling and logging.
- Automated testing and CI/CD integration.

## Academic Project

This project was developed as part of my Bachelor's degree in Electronics and Telecommunication Engineering.

It provided practical exposure to Python web development, database connectivity, cloud service integration, and AI-powered application development.

---

**Author:** Vedant Wagh

**Project:** Ved Web Services (VWS)
