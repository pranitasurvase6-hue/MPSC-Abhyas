"""
Add Quality Polity Questions (Bilingual with Explanations)
This script adds comprehensive polity questions to the database
"""
from app.db.session import SessionLocal
from app.models.question import Question, Subject

def add_polity_questions():
    db = SessionLocal()
    try:
        # Get Polity subject
        polity_subject = db.query(Subject).filter(Subject.slug == "polity").first()
        if not polity_subject:
            print("✗ Polity subject not found. Please run init_db.py first.")
            return
        
        print(f"Adding questions to subject: {polity_subject.name} (ID: {polity_subject.id})")
        
        # Quality Polity Questions with Bilingual Support
        polity_questions = [
            {
                "question": "Which article of the Indian Constitution deals with the Right to Equality?",
                "question_mr": "भारतीय राज्यघटनेच्या कोणत्या कलमात समानतेच्या अधिकाराचा उल्लेख आहे?",
                "options": ["Article 12", "Article 14", "Article 19", "Article 21"],
                "options_mr": ["कलम 12", "कलम 14", "कलम 19", "कलम 21"],
                "correct_answer": 1,
                "explanation": "Article 14 of the Indian Constitution guarantees equality before law and equal protection of laws. It states that the State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.",
                "explanation_mr": "भारतीय राज्यघटनेचे कलम 14 कायद्यासमोर समानता आणि कायद्याचे समान संरक्षण याची हमी देते. यात असे नमूद केले आहे की राज्य भारताच्या हद्दीतील कोणत्याही व्यक्तीला कायद्यासमोर समानता किंवा कायद्याचे समान संरक्षण नाकारणार नाही.",
                "difficulty": "medium",
                "is_bilingual": True
            },
            {
                "question": "The concept of 'Judicial Review' in India is borrowed from which country?",
                "question_mr": "भारतातील 'न्यायिक पुनरावलोकन' ही संकल्पना कोणत्या देशातून घेतली आहे?",
                "options": ["United Kingdom", "United States", "Canada", "Australia"],
                "options_mr": ["युनायटेड किंगडम", "युनायटेड स्टेट्स", "कॅनडा", "ऑस्ट्रेलिया"],
                "correct_answer": 1,
                "explanation": "The concept of Judicial Review is borrowed from the United States Constitution. It empowers the judiciary to review and strike down laws and executive actions that are inconsistent with the Constitution. This is a crucial check on legislative and executive powers.",
                "explanation_mr": "न्यायिक पुनरावलोकनाची संकल्पना युनायटेड स्टेट्सच्या राज्यघटनेतून घेतली आहे. हे न्यायपालिकेला राज्यघटनेशी विसंगत असलेल्या कायद्यांचे आणि कार्यकारी कृतींचे पुनरावलोकन करण्याचा आणि रद्द करण्याचा अधिकार देते. विधायी आणि कार्यकारी अधिकारांवर हे एक महत्त्वपूर्ण नियंत्रण आहे.",
                "difficulty": "medium",
                "is_bilingual": True
            },
            {
                "question": "Which part of the Indian Constitution deals with Fundamental Rights?",
                "question_mr": "भारतीय राज्यघटनेच्या कोणत्या भागात मूलभूत अधिकारांचा उल्लेख आहे?",
                "options": ["Part II", "Part III", "Part IV", "Part V"],
                "options_mr": ["भाग II", "भाग III", "भाग IV", "भाग V"],
                "correct_answer": 1,
                "explanation": "Part III (Articles 12-35) of the Indian Constitution deals with Fundamental Rights. These rights are justiciable and can be enforced by courts. They include Right to Equality, Right to Freedom, Right against Exploitation, Right to Freedom of Religion, Cultural and Educational Rights, and Right to Constitutional Remedies.",
                "explanation_mr": "भारतीय राज्यघटनेचा भाग III (कलम 12-35) मूलभूत अधिकारांशी संबंधित आहे. हे अधिकार न्याय्य आहेत आणि न्यायालयांद्वारे लागू केले जाऊ शकतात. यामध्ये समानतेचा अधिकार, स्वातंत्र्याचा अधिकार, शोषणाविरुद्ध अधिकार, धर्म स्वातंत्र्याचा अधिकार, सांस्कृतिक आणि शैक्षणिक अधिकार आणि घटनात्मक उपायांचा अधिकार यांचा समावेश आहे.",
                "difficulty": "easy",
                "is_bilingual": True
            },
            {
                "question": "The President of India is elected by which method?",
                "question_mr": "भारताच्या राष्ट्रपतीची निवड कोणत्या पद्धतीने केली जाते?",
                "options": ["Direct election", "Proportional representation by single transferable vote", "First past the post system", "Indirect election by electoral college"],
                "options_mr": ["प्रत्यक्ष निवडणूक", "एकल हस्तांतरणीय मताद्वारे प्रमाणबद्ध प्रतिनिधित्व", "फर्स्ट पास्ट द पोस्ट प्रणाली", "निवडणूक मंडळाद्वारे अप्रत्यक्ष निवडणूक"],
                "correct_answer": 1,
                "explanation": "The President of India is elected by the system of proportional representation by means of single transferable vote. The electoral college consists of elected members of both Houses of Parliament and elected members of Legislative Assemblies of States and Union Territories. This ensures uniformity in representation.",
                "explanation_mr": "भारताच्या राष्ट्रपतीची निवड एकल हस्तांतरणीय मताच्या माध्यमातून प्रमाणबद्ध प्रतिनिधित्व प्रणालीद्वारे केली जाते. निवडणूक मंडळात संसदेच्या दोन्ही सभागृहांचे निवडून आलेले सदस्य आणि राज्ये आणि केंद्रशासित प्रदेशांच्या विधानसभांचे निवडून आलेले सदस्य असतात. हे प्रतिनिधित्वात एकसमानता सुनिश्चित करते.",
                "difficulty": "medium",
                "is_bilingual": True
            },
            {
                "question": "Which article empowers the President to promulgate ordinances?",
                "question_mr": "कोणते कलम राष्ट्रपतींना अध्यादेश जारी करण्याचा अधिकार देते?",
                "options": ["Article 121", "Article 123", "Article 143", "Article 213"],
                "options_mr": ["कलम 121", "कलम 123", "कलम 143", "कलम 213"],
                "correct_answer": 1,
                "explanation": "Article 123 empowers the President to promulgate ordinances when Parliament is not in session. These ordinances have the same force as an Act of Parliament but must be approved by Parliament within six weeks of reassembly. This provision allows the government to take immediate legislative action in emergencies.",
                "explanation_mr": "कलम 123 राष्ट्रपतींना संसद अधिवेशनात नसताना अध्यादेश जारी करण्याचा अधिकार देते. या अध्यादेशांना संसदेच्या कायद्याइतकीच शक्ती असते परंतु पुन्हा एकत्र येण्याच्या सहा आठवड्यांच्या आत संसदेने मंजूर केले पाहिजे. ही तरतूद सरकारला आपत्कालीन परिस्थितीत त्वरित विधायी कारवाई करण्यास अनुमती देते.",
                "difficulty": "medium",
                "is_bilingual": True
            }
        ]
        
        added_count = 0
        duplicate_count = 0
        
        for q_data in polity_questions:
            # Check for duplicates
            existing = db.query(Question).filter(
                Question.question == q_data["question"],
                Question.subject_id == polity_subject.id
            ).first()
            
            if existing:
                duplicate_count += 1
                print(f"⚠ Skipping duplicate: {q_data['question'][:50]}...")
                continue
            
            question = Question(
                subject_id=polity_subject.id,
                **q_data
            )
            db.add(question)
            added_count += 1
        
        db.commit()
        print(f"\n✓ Successfully added {added_count} polity questions")
        if duplicate_count > 0:
            print(f"⚠ Skipped {duplicate_count} duplicate questions")
        
        # Show total count
        total = db.query(Question).filter(
            Question.subject_id == polity_subject.id,
            Question.is_active == True
        ).count()
        print(f"✓ Total polity questions in database: {total}")
        
    except Exception as e:
        print(f"✗ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("=" * 60)
    print("Adding Quality Polity Questions (Bilingual)")
    print("=" * 60)
    add_polity_questions()
    print("\n✓ Process complete!")
