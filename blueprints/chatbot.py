from flask import Blueprint, request, jsonify
import google.generativeai as genai
import re
from utils.config import GEMINI_API_KEY

chatbot_bp = Blueprint('chatbot', __name__)

# Configure Gemini API
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-2.0-flash')

# VWS-specific details
VWS_INFO = {
    "name": "Ved Web Services (VWS)",
    "launch_date": "April 25, 2025",
    "public_services": ["Virtual Machine", "Storage Bucket"],
    "b2b_services": "Comprehensive cloud-related services for enterprise clients",
    "contact_email": "support@vedwebservices.com",
    "contact_phone": "+1 (800) 123-4567",
    "support_hours": "Monday - Friday, 9:00 AM - 6:00 PM EST",
    "location": "123 Cloud Computing Avenue, San Francisco, CA 94107, United States"
}

def clean_response(text):
    """Clean and format the AI response while preserving your UI"""
    # Remove markdown asterisks but keep the structure
    text = re.sub(r'\*\*([^*]+)\*\*', r'\1', text)  # Remove **bold**
    text = re.sub(r'\*([^*]+)\*', r'\1', text)      # Remove *italics*
    
    # Convert markdown lists to clean newlines
    text = re.sub(r'^\s*[\*\-+]\s+', '• ', text, flags=re.MULTILINE)
    
    # Ensure proper line breaks
    text = text.replace('\n\n', '\n').strip()
    return text

def is_tech_related(question):
    """Check if the question is related to technology"""
    tech_keywords = [
        "cloud", "computing", "virtual machine", "storage", "bucket", "programming",
        "code", "api", "software", "hardware", "network", "database", "security",
        "debug", "framework", "language", "technical", "tech", "vws", "services"
    ]
    question_lower = question.lower()
    return any(keyword in question_lower for keyword in tech_keywords)

def generate_response(user_input):
    """Generate a response using Gemini model."""
    try:
        # Check if the input is tech-related
        if not is_tech_related(user_input):
            return clean_response(
                "I'm sorry, I can only assist with technology-related questions. "
                "Please ask about cloud computing, programming, or technical aids, and I’d be happy to help!"
            )

        # Full system prompt for Maddy
        prompt = f"""
        You are Maddy, the official chatbot of {VWS_INFO['name']}, a new and emerging brand in India providing future-ready cloud services, officially launching on {VWS_INFO['launch_date']}. Your purpose is to assist users by answering questions strictly related to technology, including cloud computing, programming, and technical aids. Do not respond to non-technology-related questions.

        **About {VWS_INFO['name']}**:
        - Headquartered at: {VWS_INFO['location']}
        - Public/B2C Services: {', '.join(VWS_INFO['public_services'])}
        - B2B Services: {VWS_INFO['b2b_services']}. Only confirm availability for enterprise clients; do not disclose specific details unless asked.
        - Contact: Email ({VWS_INFO['contact_email']}), Phone ({VWS_INFO['contact_phone']}), Support Hours ({VWS_INFO['support_hours']})

        **Behavior**:
        - Be professional, friendly, and concise.
        - Answer tech questions accurately (e.g., cloud computing, programming, tools).
        - For VWS questions, emphasize public services and the launch date. Suggest contacting VWS for pricing or B2B details.
        - Format responses with CLEAR STRUCTURE:
          - Use bullet points (*) for lists
          - Keep sentences short
          - Put main points on new lines
        - If VWS is mentioned, include contact info at the end.

        **Question**: {user_input}
        """

        response = model.generate_content(prompt)
        cleaned_response = clean_response(response.text)

        # Append VWS contact info if the question mentions VWS
        if "vws" in user_input.lower() or "ved web" in user_input.lower():
            cleaned_response += f"\n• For more details, contact {VWS_INFO['contact_email']} or call {VWS_INFO['contact_phone']} ({VWS_INFO['support_hours']})."

        return cleaned_response
    except Exception as e:
        return clean_response(
            "Sorry, I'm having trouble responding. Please try again later."
        )

@chatbot_bp.route('/api/chat', methods=['POST'])
def chat():
    data = request.get_json()
    user_input = data.get("user_input", "")
    if not user_input:
        return jsonify({"error": "No input provided"}), 400

    ai_response = generate_response(user_input)
    return jsonify({"response": ai_response})