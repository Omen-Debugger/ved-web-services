# Ved Web Services (VWS)

A Flask-based web application for virtual machine provisioning and cloud storage management using Amazon Web Services (AWS), with AI-powered technical assistance.

## Overview

**Ved Web Services (VWS)** is an academic project developed to explore web application development, database integration, cloud computing, and AI integration.

The platform allows users to register, log in, submit cloud resource requirements, and interact with AWS services through a web interface. It also includes an AI-powered chatbot named **Maddy**, designed to assist users with technology-related queries.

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

| Category        | Technologies              |
| --------------- | ------------------------- |
| Backend         | Python, Flask             |
| Frontend        | HTML, CSS, JavaScript     |
| Database        | MySQL                     |
| Cloud Platform  | Amazon Web Services (AWS) |
| AWS Services    | EC2, S3                   |
| AWS SDK         | Boto3                     |
| AI Integration  | Google Gemini API         |
| Authentication  | Flask-Bcrypt              |
| Configuration   | Python dotenv             |
| Version Control | Git, GitHub               |

## Project Structure

```text
ved-web-services/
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
├── database
├── docs/
│   ├── diagrams/
│   ├── documents/
│   ├── presentation/
│   └── screenshots/
├── demo/
│   ├── README.md
│   └── ved-web-services-demo.mp4
├── static/
├── templates/
├── utils/
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## Application Screenshots

### Home Page

![Home Page](docs/screenshots/Home%20Page.png)

### User Authentication

| Sign In | Sign Up |
| ------- | ------- |
| ![Sign In](docs/screenshots/Signin%20Page.png) | ![Sign Up](docs/screenshots/Signup%20Page.png) |

### User Dashboard

![User Dashboard](docs/screenshots/User%20Dashboard.png)

### AWS EC2 Instance Creation

![EC2 Creation](docs/screenshots/EC2%20creation.png)

### AWS S3 Bucket Creation

![S3 Bucket Creation](docs/screenshots/S3%20bucket%20creation.png)

### Contact Page

![Contact Page](docs/screenshots/Contact%20us%20Page.png)


## Architecture and Flow Diagrams

The following diagrams illustrate the application's architecture and workflows.

- [Application Architecture](docs/diagrams/Diagramly_2024-08-04T20_37_08.529Z.png)
- [Project Block Diagram](docs/diagrams/Project%20block%20dig.PNG)
- [Project Flowchart](docs/diagrams/Project%20FlowChart.PNG)

## Project Documentation

- [Final Project Report](docs/documents/Vedant%20black%20book%20format%20final.pdf)
- [Project Presentation](docs/presentation/Vedant-project%20Final%20PPt.pptx)

## Project Demonstration

Watch the application demonstration:

[**Ved Web Services – Demo Video**](demo/ved-web-services-demo.mp4)

See [demo/README.md](demo/README.md) for demonstration details.

## Prerequisites

Install the following before running the application:

- Python 3.12
- MySQL Server
- AWS account
- AWS CLI
- AWS credentials with appropriate EC2 and S3 permissions
- Google Gemini API key

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Omen-Debugger/ved-web-services.git
cd ved-web-services
```

### 2. Create a Virtual Environment

```bash
python3 -m venv .venv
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

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure MySQL

Make sure your MySQL server is running.

The current application database configuration uses:

- Host: `127.0.0.1`
- Port: `3307`
- Database: `vws_db`

Import the provided SQL script:

```bash
mysql -h 127.0.0.1 -P 3307 -u root < database
```

Adjust the database connection settings in the application if your local MySQL configuration differs.

### 5. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Configure the following variables:

```env
FLASK_SECRET_KEY=your_flask_secret_key
GEMINI_API_KEY=your_gemini_api_key

SENDER_EMAIL=your_email@gmail.com
SENDER_PASSWORD=your_gmail_app_password
RECEIVER_EMAIL=recipient@example.com

AWS_SECURITY_GROUP_ID=your_security_group_id
```

Replace the placeholder values with your own configuration.

**Security Note:** Never commit your `.env` file or expose API keys, passwords, or other secret credentials publicly.

### 6. Configure AWS

Configure your AWS credentials using the AWS CLI:

```bash
aws configure
```

Provide your AWS Access Key ID, Secret Access Key, default region, and output format.

Ensure your IAM identity has the required EC2 and S3 permissions. Configure an appropriate security group and provide its ID through `AWS_SECURITY_GROUP_ID`.

**Note:** AWS operations may incur charges depending on the resources created.

### 7. Run the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## AWS Integration

The application uses Boto3 to communicate with AWS services.

### Amazon EC2

- Launch virtual machine instances.
- Configure instance type and AMI.
- Specify instance count.
- Configure root storage size.
- Assign an instance name and key pair.

### Amazon S3

- Create cloud storage buckets.
- Specify bucket names.
- Select AWS regions.

## Roadmap / Future Enhancements

The following improvements are planned for future development:

- [ ] Containerize the Flask application using Docker.
- [ ] Build and manage Docker images and containers.
- [ ] Deploy the application using Kubernetes.
- [ ] Configure Kubernetes deployments and services.
- [ ] Explore Kubernetes scaling and resource management.
- [ ] Implement CI/CD pipelines for automated build and deployment.
- [ ] Explore infrastructure provisioning using Terraform.
- [ ] Improve AWS resource lifecycle management.
- [ ] Enhance application logging, error handling, and automated testing.

*These are planned enhancements and are not part of the current implemented version.*

## Academic Project

This project was developed as part of my Bachelor's degree in Electronics and Telecommunication Engineering.

It provided practical exposure to Python web development, database connectivity, cloud service integration, and AI-powered application development.

---

**Author:** Vedant Wagh

**Project:** Ved Web Services (VWS)
