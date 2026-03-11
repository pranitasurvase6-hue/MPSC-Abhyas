from app.db.session import SessionLocal
from app.models.question import Question, Subject

questions_data = [
    {
        'question': 'The concept of Concurrent List is borrowed from:',
        'question_mr': 'समवर्ती यादीची संकल्पना कोठून घेतली आहे:',
        'options': ['USA', 'Australia', 'Canada', 'UK'],
        'options_mr': ['यूएसए', 'ऑस्ट्रेलिया', 'कॅनडा', 'यूके'],
        'correct_answer': 1,
        'explanation': 'The concept of Concurrent List is borrowed from Australia. It contains subjects on which both Centre and States can make laws.',
        'explanation_mr': 'समवर्ती यादीची संकल्पना ऑस्ट्रेलियाकडून घेतली आहे. यात असे विषय आहेत ज्यावर केंद्र आणि राज्ये दोघेही कायदे करू शकतात.',
        'difficulty': 'medium',
        'is_bilingual': True
    },
    {
        'question': 'How many subjects are there in the Union List?',
        'question_mr': 'केंद्रीय यादीत किती विषय आहेत?',
        'options': ['97', '98', '99', '100'],
        'options_mr': ['97', '98', '99', '100'],
        'correct_answer': 3,
        'explanation': 'Originally there were 97 subjects in Union List. Currently there are 100 subjects after various amendments.',
        'explanation_mr': 'मूळतः केंद्रीय यादीत 97 विषय होते. सध्या विविध दुरुस्त्यांनंतर 100 विषय आहेत.',
        'difficulty': 'hard',
        'is_bilingual': True
    },
    {
        'question': 'The State List contains how many subjects?',
        'question_mr': 'राज्य यादीत किती विषय आहेत?',
        'options': ['59', '61', '66', '70'],
        'options_mr': ['59', '61', '66', '70'],
        'correct_answer': 1,
        'explanation': 'The State List originally had 66 subjects. Currently it has 61 subjects after reorganization.',
        'explanation_mr': 'राज्य यादीत मूळतः 66 विषय होते. पुनर्रचनेनंतर सध्या 61 विषय आहेत.',
        'difficulty': 'hard',
        'is_bilingual': True
    },
    {
        'question': 'The Concurrent List contains how many subjects?',
        'question_mr': 'समवर्ती यादीत किती विषय आहेत?',
        'options': ['47', '52', '57', '62'],
        'options_mr': ['47', '52', '57', '62'],
        'correct_answer': 1,
        'explanation': 'The Concurrent List originally had 47 subjects. Currently it has 52 subjects.',
        'explanation_mr': 'समवर्ती यादीत मूळतः 47 विषय होते. सध्या 52 विषय आहेत.',
        'difficulty': 'hard',
        'is_bilingual': True
    },
    {
        'question': 'In case of conflict between Union and State law on a Concurrent subject, which prevails?',
        'question_mr': 'समवर्ती विषयावर केंद्र आणि राज्य कायद्यात संघर्ष झाल्यास, कोणता प्रचलित होतो?',
        'options': ['State law', 'Union law', 'Both are void', 'President decides'],
        'options_mr': ['राज्य कायदा', 'केंद्रीय कायदा', 'दोन्ही रद्द', 'राष्ट्रपती ठरवतात'],
        'correct_answer': 1,
        'explanation': 'In case of conflict between Union and State law on a Concurrent subject, the Union law prevails.',
        'explanation_mr': 'समवर्ती विषयावर केंद्र आणि राज्य कायद्यात संघर्ष झाल्यास, केंद्रीय कायदा प्रचलित होतो.',
        'difficulty': 'medium',
        'is_bilingual': True
    },
    {
        'question': 'The Governor of a State is appointed by:',
        'question_mr': 'राज्याच्या राज्यपालाची नियुक्ती कोण करते:',
        'options': ['President', 'Prime Minister', 'Chief Minister', 'Chief Justice'],
        'options_mr': ['राष्ट्रपती', 'पंतप्रधान', 'मुख्यमंत्री', 'मुख्य न्यायाधीश'],
        'correct_answer': 0,
        'explanation': 'The Governor is appointed by the President. He holds office during the pleasure of the President.',
        'explanation_mr': 'राज्यपालाची नियुक्ती राष्ट्रपती करतात. ते राष्ट्रपतींच्या इच्छेनुसार पद धारण करतात.',
        'difficulty': 'easy',
        'is_bilingual': True
    },
    {
        'question': 'The term of office of the Governor is:',
        'question_mr': 'राज्यपालाचा कार्यकाळ आहे:',
        'options': ['4 years', '5 years', '6 years', 'At the pleasure of President'],
        'options_mr': ['4 वर्षे', '5 वर्षे', '6 वर्षे', 'राष्ट्रपतींच्या इच्छेनुसार'],
        'correct_answer': 1,
        'explanation': 'The normal term of Governor is 5 years, but he holds office during the pleasure of the President.',
        'explanation_mr': 'राज्यपालाचा सामान्य कार्यकाळ 5 वर्षे आहे, परंतु ते राष्ट्रपतींच्या इच्छेनुसार पद धारण करतात.',
        'difficulty': 'easy',
        'is_bilingual': True
    },
    {
        'question': 'The Chief Minister is appointed by:',
        'question_mr': 'मुख्यमंत्र्यांची नियुक्ती कोण करते:',
        'options': ['President', 'Governor', 'Prime Minister', 'Legislative Assembly'],
        'options_mr': ['राष्ट्रपती', 'राज्यपाल', 'पंतप्रधान', 'विधानसभा'],
        'correct_answer': 1,
        'explanation': 'The Chief Minister is appointed by the Governor. The leader of the majority party is usually appointed.',
        'explanation_mr': 'मुख्यमंत्र्यांची नियुक्ती राज्यपाल करतात. बहुमत पक्षाचा नेता सहसा नियुक्त केला जातो.',
        'difficulty': 'easy',
        'is_bilingual': True
    },
    {
        'question': 'The maximum strength of a State Legislative Assembly can be:',
        'question_mr': 'राज्य विधानसभेची कमाल संख्या असू शकते:',
        'options': ['400', '450', '500', '550'],
        'options_mr': ['400', '450', '500', '550'],
        'correct_answer': 2,
        'explanation': 'The maximum strength of a State Legislative Assembly is 500 members and minimum is 60.',
        'explanation_mr': 'राज्य विधानसभेची कमाल संख्या 500 सदस्य आणि किमान 60 आहे.',
        'difficulty': 'medium',
        'is_bilingual': True
    },
    {
        'question': 'The Legislative Council can have maximum:',
        'question_mr': 'विधान परिषदेची कमाल संख्या असू शकते:',
        'options': ['1/4th of Assembly strength', '1/3rd of Assembly strength', '1/2 of Assembly strength', 'Equal to Assembly'],
        'options_mr': ['विधानसभेच्या 1/4', 'विधानसभेच्या 1/3', 'विधानसभेच्या 1/2', 'विधानसभेच्या बरोबरीचे'],
        'correct_answer': 1,
        'explanation': 'The Legislative Council can have maximum 1/3rd of the strength of Legislative Assembly, but not less than 40.',
        'explanation_mr': 'विधान परिषदेची कमाल संख्या विधानसभेच्या संख्येच्या 1/3 असू शकते, परंतु 40 पेक्षा कमी नाही.',
        'difficulty': 'medium',
        'is_bilingual': True
    }
]

def add_questions():
    db = SessionLocal()
    try:
        polity = db.query(Subject).filter(Subject.slug == 'polity').first()
        if not polity:
            print('Error: Polity subject not found')
            return
        
        added = 0
        for q in questions_data:
            existing = db.query(Question).filter(
                Question.question == q['question'],
                Question.subject_id == polity.id
            ).first()
            if not existing:
                question = Question(subject_id=polity.id, **q)
                db.add(question)
                added += 1
        
        db.commit()
        total = db.query(Question).filter(Question.subject_id == polity.id).count()
        print(f'Added {added} questions. Total: {total}')
    except Exception as e:
        print(f'Error: {e}')
        db.rollback()
    finally:
        db.close()

if __name__ == '__main__':
    add_questions()
