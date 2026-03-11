"""
Add Comprehensive Polity Questions (Bilingual with Explanations)
This script adds 50+ quality polity questions covering all major topics
"""
from app.db.session import SessionLocal
from app.models.question import Question, Subject

def get_polity_questions():
    """Returns comprehensive list of polity questions"""
    return [
        # Constitutional Framework
        {
            "question": "Who is known as the 'Father of the Indian Constitution'?",
            "question_mr": "भारतीय राज्यघटनेचे 'जनक' कोणाला म्हणतात?",
            "options": ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
            "options_mr": ["महात्मा गांधी", "डॉ. बी.आर. आंबेडकर", "जवाहरलाल नेहरू", "सरदार पटेल"],
            "correct_answer": 1,
            "explanation": "Dr. B.R. Ambedkar is known as the Father of the Indian Constitution. He was the Chairman of the Drafting Committee and played a pivotal role in drafting the Constitution. His vision and legal expertise shaped the fundamental structure of Indian democracy.",
            "explanation_mr": "डॉ. बी.आर. आंबेडकर यांना भारतीय राज्यघटनेचे जनक म्हणून ओळखले जाते. ते मसुदा समितीचे अध्यक्ष होते आणि राज्यघटनेच्या मसुद्याच्या निर्मितीत त्यांची महत्त्वपूर्ण भूमिका होती. त्यांच्या दृष्टीकोनाने आणि कायदेशीर कौशल्याने भारतीय लोकशाहीच्या मूलभूत संरचनेला आकार दिला.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "When was the Constitution of India adopted?",
            "question_mr": "भारतीय राज्यघटना कधी स्वीकारण्यात आली?",
            "options": ["26 January 1950", "26 November 1949", "15 August 1947", "26 January 1949"],
            "options_mr": ["26 जानेवारी 1950", "26 नोव्हेंबर 1949", "15 ऑगस्ट 1947", "26 जानेवारी 1949"],
            "correct_answer": 1,
            "explanation": "The Constitution of India was adopted on 26 November 1949 by the Constituent Assembly. However, it came into effect on 26 January 1950, which is celebrated as Republic Day. The date 26 January was chosen to commemorate the Purna Swaraj declaration of 1930.",
            "explanation_mr": "भारतीय राज्यघटना 26 नोव्हेंबर 1949 रोजी संविधान सभेने स्वीकारली. तथापि, ती 26 जानेवारी 1950 रोजी अंमलात आली, जी प्रजासत्ताक दिन म्हणून साजरी केली जाते. 1930 च्या पूर्ण स्वराज्य घोषणेच्या स्मरणार्थ 26 जानेवारीची तारीख निवडली गेली.",
            "difficulty": "easy",
            "is_bilingual": True
        },
