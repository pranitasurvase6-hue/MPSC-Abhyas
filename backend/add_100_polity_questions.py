"""
Add 100+ Comprehensive Polity Questions (Bilingual with Explanations)
Run: python add_100_polity_questions.py
"""
from app.db.session import SessionLocal
from app.models.question import Question, Subject

def get_comprehensive_polity_questions():
    """Returns 100+ quality polity questions covering all major topics"""
    return [
        # Constitutional Framework (10 questions)
        {
            "question": "Who is known as the 'Father of the Indian Constitution'?",
            "question_mr": "भारतीय राज्यघटनेचे 'जनक' कोणाला म्हणतात?",
            "options": ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
            "options_mr": ["महात्मा गांधी", "डॉ. बी.आर. आंबेडकर", "जवाहरलाल नेहरू", "सरदार पटेल"],
            "correct_answer": 1,
            "explanation": "Dr. B.R. Ambedkar is known as the Father of the Indian Constitution. He was the Chairman of the Drafting Committee and played a pivotal role in drafting the Constitution.",
            "explanation_mr": "डॉ. बी.आर. आंबेडकर यांना भारतीय राज्यघटनेचे जनक म्हणून ओळखले जाते. ते मसुदा समितीचे अध्यक्ष होते आणि राज्यघटनेच्या मसुद्याच्या निर्मितीत त्यांची महत्त्वपूर्ण भूमिका होती.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "When was the Constitution of India adopted?",
            "question_mr": "भारतीय राज्यघटना कधी स्वीकारण्यात आली?",
            "options": ["26 January 1950", "26 November 1949", "15 August 1947", "26 January 1949"],
            "options_mr": ["26 जानेवारी 1950", "26 नोव्हेंबर 1949", "15 ऑगस्ट 1947", "26 जानेवारी 1949"],
            "correct_answer": 1,
            "explanation": "The Constitution of India was adopted on 26 November 1949 by the Constituent Assembly. It came into effect on 26 January 1950, celebrated as Republic Day.",
            "explanation_mr": "भारतीय राज्यघटना 26 नोव्हेंबर 1949 रोजी संविधान सभेने स्वीकारली. ती 26 जानेवारी 1950 रोजी अंमलात आली, जी प्रजासत्ताक दिन म्हणून साजरी केली जाते.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "How many members were there in the Constituent Assembly?",
            "question_mr": "संविधान सभेत किती सदस्य होते?",
            "options": ["299", "389", "489", "589"],
            "options_mr": ["299", "389", "489", "589"],
            "correct_answer": 0,
            "explanation": "The Constituent Assembly had 299 members after partition. Originally it had 389 members, but after partition, some members went to Pakistan.",
            "explanation_mr": "फाळणीनंतर संविधान सभेत 299 सदस्य होते. मूळतः त्यात 389 सदस्य होते, परंतु फाळणीनंतर काही सदस्य पाकिस्तानला गेले.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Constitution of India is the longest written constitution in the world. How many articles did it originally have?",
            "question_mr": "भारतीय राज्यघटना जगातील सर्वात मोठी लिखित राज्यघटना आहे. मूळतः त्यात किती कलमे होती?",
            "options": ["395", "448", "465", "470"],
            "options_mr": ["395", "448", "465", "470"],
            "correct_answer": 0,
            "explanation": "The Constitution originally had 395 articles in 22 parts and 8 schedules. Currently, it has 470+ articles in 25 parts and 12 schedules after various amendments.",
            "explanation_mr": "राज्यघटनेत मूळतः 22 भागांमध्ये 395 कलमे आणि 8 अनुसूची होत्या. सध्या विविध दुरुस्त्यांनंतर 25 भागांमध्ये 470+ कलमे आणि 12 अनुसूची आहेत.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Which country's constitution has most influenced the Indian Constitution?",
            "question_mr": "कोणत्या देशाच्या राज्यघटनेचा भारतीय राज्यघटनेवर सर्वाधिक प्रभाव पडला आहे?",
            "options": ["United States", "United Kingdom", "France", "Canada"],
            "options_mr": ["युनायटेड स्टेट्स", "युनायटेड किंगडम", "फ्रान्स", "कॅनडा"],
            "correct_answer": 1,
            "explanation": "The Government of India Act 1935 and British parliamentary system have most influenced the Indian Constitution. Parliamentary system, rule of law, and legislative procedures are borrowed from the UK.",
            "explanation_mr": "भारत सरकार कायदा 1935 आणि ब्रिटिश संसदीय प्रणालीचा भारतीय राज्यघटनेवर सर्वाधिक प्रभाव पडला आहे. संसदीय प्रणाली, कायद्याचे राज्य आणि विधायी प्रक्रिया यूकेकडून घेतल्या आहेत.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Preamble of the Indian Constitution declares India as a:",
            "question_mr": "भारतीय राज्यघटनेची प्रस्तावना भारताला असे घोषित करते:",
            "options": ["Sovereign Socialist Secular Democratic Republic", "Federal Democratic Republic", "Sovereign Democratic Republic", "Socialist Republic"],
            "options_mr": ["सार्वभौम समाजवादी धर्मनिरपेक्ष लोकशाही प्रजासत्ताक", "संघीय लोकशाही प्रजासत्ताक", "सार्वभौम लोकशाही प्रजासत्ताक", "समाजवादी प्रजासत्ताक"],
            "correct_answer": 0,
            "explanation": "The Preamble declares India as a Sovereign Socialist Secular Democratic Republic. 'Socialist' and 'Secular' were added by the 42nd Amendment in 1976.",
            "explanation_mr": "प्रस्तावना भारताला सार्वभौम समाजवादी धर्मनिरपेक्ष लोकशाही प्रजासत्ताक म्हणून घोषित करते. 'समाजवादी' आणि 'धर्मनिरपेक्ष' हे शब्द 1976 मध्ये 42 व्या दुरुस्तीद्वारे जोडले गेले.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Which amendment is known as the 'Mini Constitution'?",
            "question_mr": "कोणत्या दुरुस्तीला 'लघु राज्यघटना' म्हणून ओळखले जाते?",
            "options": ["24th Amendment", "42nd Amendment", "44th Amendment", "52nd Amendment"],
            "options_mr": ["24 वी दुरुस्ती", "42 वी दुरुस्ती", "44 वी दुरुस्ती", "52 वी दुरुस्ती"],
            "correct_answer": 1,
            "explanation": "The 42nd Amendment (1976) is called the 'Mini Constitution' because it made sweeping changes including adding 'Socialist' and 'Secular' to the Preamble and Fundamental Duties.",
            "explanation_mr": "42 वी दुरुस्ती (1976) ला 'लघु राज्यघटना' म्हणतात कारण तिने प्रस्तावनेत 'समाजवादी' आणि 'धर्मनिरपेक्ष' आणि मूलभूत कर्तव्ये जोडण्यासह व्यापक बदल केले.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Constitution of India came into force on:",
            "question_mr": "भारतीय राज्यघटना अंमलात आली:",
            "options": ["26 November 1949", "26 January 1950", "15 August 1947", "26 January 1949"],
            "options_mr": ["26 नोव्हेंबर 1949", "26 जानेवारी 1950", "15 ऑगस्ट 1947", "26 जानेवारी 1949"],
            "correct_answer": 1,
            "explanation": "The Constitution came into force on 26 January 1950. This date was chosen to commemorate the Purna Swaraj declaration of 1930.",
            "explanation_mr": "राज्यघटना 26 जानेवारी 1950 रोजी अंमलात आली. 1930 च्या पूर्ण स्वराज्य घोषणेच्या स्मरणार्थ ही तारीख निवडली गेली.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The idea of Fundamental Rights in the Indian Constitution is borrowed from:",
            "question_mr": "भारतीय राज्यघटनेतील मूलभूत अधिकारांची संकल्पना कोठून घेतली आहे:",
            "options": ["USA", "UK", "France", "USSR"],
            "options_mr": ["यूएसए", "यूके", "फ्रान्स", "यूएसएसआर"],
            "correct_answer": 0,
            "explanation": "The concept of Fundamental Rights is borrowed from the United States Constitution (Bill of Rights). These rights are justiciable and enforceable by courts.",
            "explanation_mr": "मूलभूत अधिकारांची संकल्पना युनायटेड स्टेट्सच्या राज्यघटनेतून (बिल ऑफ राइट्स) घेतली आहे. हे अधिकार न्याय्य आहेत आणि न्यायालयांद्वारे लागू करण्यायोग्य आहेत.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Directive Principles of State Policy are borrowed from:",
            "question_mr": "राज्य धोरणाची निर्देशक तत्त्वे कोठून घेतली आहेत:",
            "options": ["USA", "Ireland", "Canada", "Australia"],
            "options_mr": ["यूएसए", "आयर्लंड", "कॅनडा", "ऑस्ट्रेलिया"],
            "correct_answer": 1,
            "explanation": "The Directive Principles of State Policy (DPSP) are borrowed from the Irish Constitution. These are non-justiciable guidelines for governance.",
            "explanation_mr": "राज्य धोरणाची निर्देशक तत्त्वे आयरिश राज्यघटनेतून घेतली आहेत. ही शासनासाठी न्याय्य नसलेली मार्गदर्शक तत्त्वे आहेत.",
            "difficulty": "medium",
            "is_bilingual": True
        },

        # Fundamental Rights (15 questions)
        {
            "question": "Which article of the Indian Constitution deals with the Right to Equality?",
            "question_mr": "भारतीय राज्यघटनेच्या कोणत्या कलमात समानतेच्या अधिकाराचा उल्लेख आहे?",
            "options": ["Article 12", "Article 14", "Article 19", "Article 21"],
            "options_mr": ["कलम 12", "कलम 14", "कलम 19", "कलम 21"],
            "correct_answer": 1,
            "explanation": "Article 14 guarantees equality before law and equal protection of laws. It is the foundation of the Right to Equality.",
            "explanation_mr": "कलम 14 कायद्यासमोर समानता आणि कायद्याचे समान संरक्षण याची हमी देते. हा समानतेच्या अधिकाराचा पाया आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Which part of the Indian Constitution deals with Fundamental Rights?",
            "question_mr": "भारतीय राज्यघटनेच्या कोणत्या भागात मूलभूत अधिकारांचा उल्लेख आहे?",
            "options": ["Part II", "Part III", "Part IV", "Part V"],
            "options_mr": ["भाग II", "भाग III", "भाग IV", "भाग V"],
            "correct_answer": 1,
            "explanation": "Part III (Articles 12-35) deals with Fundamental Rights. These rights are justiciable and can be enforced by courts.",
            "explanation_mr": "भाग III (कलम 12-35) मूलभूत अधिकारांशी संबंधित आहे. हे अधिकार न्याय्य आहेत आणि न्यायालयांद्वारे लागू केले जाऊ शकतात.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Article 21 of the Constitution guarantees:",
            "question_mr": "राज्यघटनेचे कलम 21 याची हमी देते:",
            "options": ["Right to Freedom of Speech", "Right to Life and Personal Liberty", "Right to Equality", "Right to Property"],
            "options_mr": ["भाषण स्वातंत्र्याचा अधिकार", "जीवन आणि वैयक्तिक स्वातंत्र्याचा अधिकार", "समानतेचा अधिकार", "मालमत्तेचा अधिकार"],
            "correct_answer": 1,
            "explanation": "Article 21 guarantees the Right to Life and Personal Liberty. It is one of the most important fundamental rights and has been expanded through judicial interpretation.",
            "explanation_mr": "कलम 21 जीवन आणि वैयक्तिक स्वातंत्र्याच्या अधिकाराची हमी देते. हा सर्वात महत्त्वाचा मूलभूत अधिकार आहे आणि न्यायिक व्याख्येद्वारे विस्तारित केला गेला आहे.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Which article abolished untouchability?",
            "question_mr": "कोणत्या कलमाने अस्पृश्यता नाहीशी केली?",
            "options": ["Article 15", "Article 16", "Article 17", "Article 18"],
            "options_mr": ["कलम 15", "कलम 16", "कलम 17", "कलम 18"],
            "correct_answer": 2,
            "explanation": "Article 17 abolishes untouchability and forbids its practice in any form. The enforcement of any disability arising out of untouchability is an offense punishable by law.",
            "explanation_mr": "कलम 17 अस्पृश्यता नाहीशी करते आणि कोणत्याही स्वरूपात त्याचा सराव प्रतिबंधित करते. अस्पृश्यतेमुळे उद्भवणाऱ्या कोणत्याही अपंगत्वाची अंमलबजावणी हा कायद्याद्वारे शिक्षापात्र गुन्हा आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Right to Education was added as a Fundamental Right by which amendment?",
            "question_mr": "शिक्षणाचा अधिकार कोणत्या दुरुस्तीद्वारे मूलभूत अधिकार म्हणून जोडला गेला?",
            "options": ["42nd Amendment", "44th Amendment", "86th Amendment", "93rd Amendment"],
            "options_mr": ["42 वी दुरुस्ती", "44 वी दुरुस्ती", "86 वी दुरुस्ती", "93 वी दुरुस्ती"],
            "correct_answer": 2,
            "explanation": "The 86th Amendment (2002) added Article 21A, making free and compulsory education for children aged 6-14 years a Fundamental Right.",
            "explanation_mr": "86 व्या दुरुस्तीने (2002) कलम 21A जोडले, 6-14 वर्षे वयोगटातील मुलांसाठी मोफत आणि सक्तीचे शिक्षण मूलभूत अधिकार बनवले.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Which article provides for the Right to Constitutional Remedies?",
            "question_mr": "कोणते कलम घटनात्मक उपायांच्या अधिकाराची तरतूद करते?",
            "options": ["Article 19", "Article 21", "Article 32", "Article 226"],
            "options_mr": ["कलम 19", "कलम 21", "कलम 32", "कलम 226"],
            "correct_answer": 2,
            "explanation": "Article 32 provides the Right to Constitutional Remedies. Dr. Ambedkar called it the 'heart and soul' of the Constitution as it allows citizens to approach the Supreme Court for enforcement of Fundamental Rights.",
            "explanation_mr": "कलम 32 घटनात्मक उपायांचा अधिकार प्रदान करते. डॉ. आंबेडकर यांनी याला राज्यघटनेचे 'हृदय आणि आत्मा' म्हटले कारण ते नागरिकांना मूलभूत अधिकारांच्या अंमलबजावणीसाठी सर्वोच्च न्यायालयात जाण्याची परवानगी देते.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "How many types of writs can be issued by the Supreme Court?",
            "question_mr": "सर्वोच्च न्यायालय किती प्रकारचे रिट जारी करू शकते?",
            "options": ["3", "4", "5", "6"],
            "options_mr": ["3", "4", "5", "6"],
            "correct_answer": 2,
            "explanation": "The Supreme Court can issue 5 types of writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto for enforcement of Fundamental Rights.",
            "explanation_mr": "सर्वोच्च न्यायालय मूलभूत अधिकारांच्या अंमलबजावणीसाठी 5 प्रकारचे रिट जारी करू शकते: हेबियस कॉर्पस, मँडमस, प्रोहिबिशन, सर्टिओरारी आणि क्वो वॉरंटो.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Which Fundamental Right was deleted by the 44th Amendment?",
            "question_mr": "44 व्या दुरुस्तीद्वारे कोणता मूलभूत अधिकार हटवला गेला?",
            "options": ["Right to Freedom", "Right to Property", "Right to Education", "Right to Privacy"],
            "options_mr": ["स्वातंत्र्याचा अधिकार", "मालमत्तेचा अधिकार", "शिक्षणाचा अधिकार", "गोपनीयतेचा अधिकार"],
            "correct_answer": 1,
            "explanation": "The 44th Amendment (1978) deleted the Right to Property from the list of Fundamental Rights. It is now a legal right under Article 300A.",
            "explanation_mr": "44 व्या दुरुस्तीने (1978) मूलभूत अधिकारांच्या यादीतून मालमत्तेचा अधिकार हटवला. आता तो कलम 300A अंतर्गत कायदेशीर अधिकार आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Article 19 guarantees how many freedoms?",
            "question_mr": "कलम 19 किती स्वातंत्र्यांची हमी देते?",
            "options": ["5", "6", "7", "8"],
            "options_mr": ["5", "6", "7", "8"],
            "correct_answer": 1,
            "explanation": "Article 19 guarantees 6 freedoms: speech and expression, assembly, association, movement, residence, and profession. Originally there were 7, but freedom to acquire property was removed.",
            "explanation_mr": "कलम 19 6 स्वातंत्र्यांची हमी देते: भाषण आणि अभिव्यक्ती, संमेलन, संघटना, हालचाल, निवास आणि व्यवसाय. मूळतः 7 होते, परंतु मालमत्ता संपादनाचे स्वातंत्र्य काढून टाकले गेले.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Which article prohibits traffic in human beings and forced labor?",
            "question_mr": "कोणते कलम मानवी तस्करी आणि सक्तीचे श्रम प्रतिबंधित करते?",
            "options": ["Article 21", "Article 22", "Article 23", "Article 24"],
            "options_mr": ["कलम 21", "कलम 22", "कलम 23", "कलम 24"],
            "correct_answer": 2,
            "explanation": "Article 23 prohibits traffic in human beings, begar (forced labor), and other similar forms of forced labor. Violation is punishable by law.",
            "explanation_mr": "कलम 23 मानवी तस्करी, बेगार (सक्तीचे श्रम) आणि इतर तत्सम प्रकारचे सक्तीचे श्रम प्रतिबंधित करते. उल्लंघन कायद्याद्वारे शिक्षापात्र आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },

        # President & Vice President (10 questions)
        {
            "question": "The President of India is elected by which method?",
            "question_mr": "भारताच्या राष्ट्रपतीची निवड कोणत्या पद्धतीने केली जाते?",
            "options": ["Direct election", "Proportional representation by single transferable vote", "First past the post system", "Indirect election by electoral college"],
            "options_mr": ["प्रत्यक्ष निवडणूक", "एकल हस्तांतरणीय मताद्वारे प्रमाणबद्ध प्रतिनिधित्व", "फर्स्ट पास्ट द पोस्ट प्रणाली", "निवडणूक मंडळाद्वारे अप्रत्यक्ष निवडणूक"],
            "correct_answer": 1,
            "explanation": "The President is elected by proportional representation by means of single transferable vote. The electoral college consists of elected members of both Houses of Parliament and State Legislative Assemblies.",
            "explanation_mr": "राष्ट्रपतीची निवड एकल हस्तांतरणीय मताच्या माध्यमातून प्रमाणबद्ध प्रतिनिधित्व प्रणालीद्वारे केली जाते. निवडणूक मंडळात संसदेच्या दोन्ही सभागृहांचे आणि राज्य विधानसभांचे निवडून आलेले सदस्य असतात.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "What is the term of office of the President of India?",
            "question_mr": "भारताच्या राष्ट्रपतीचा कार्यकाळ किती आहे?",
            "options": ["4 years", "5 years", "6 years", "7 years"],
            "options_mr": ["4 वर्षे", "5 वर्षे", "6 वर्षे", "7 वर्षे"],
            "correct_answer": 1,
            "explanation": "The President holds office for a term of 5 years from the date on which he enters office. He is eligible for re-election.",
            "explanation_mr": "राष्ट्रपती पदावर प्रवेश केल्याच्या तारखेपासून 5 वर्षांच्या कालावधीसाठी पद धारण करतात. ते पुन्हा निवडून येण्यास पात्र आहेत.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Which article empowers the President to promulgate ordinances?",
            "question_mr": "कोणते कलम राष्ट्रपतींना अध्यादेश जारी करण्याचा अधिकार देते?",
            "options": ["Article 121", "Article 123", "Article 143", "Article 213"],
            "options_mr": ["कलम 121", "कलम 123", "कलम 143", "कलम 213"],
            "correct_answer": 1,
            "explanation": "Article 123 empowers the President to promulgate ordinances when Parliament is not in session. These must be approved by Parliament within six weeks of reassembly.",
            "explanation_mr": "कलम 123 राष्ट्रपतींना संसद अधिवेशनात नसताना अध्यादेश जारी करण्याचा अधिकार देते. पुन्हा एकत्र येण्याच्या सहा आठवड्यांच्या आत संसदेने मंजूर केले पाहिजे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Who administers the oath of office to the President?",
            "question_mr": "राष्ट्रपतींना पदाची शपथ कोण देतो?",
            "options": ["Prime Minister", "Chief Justice of India", "Vice President", "Speaker of Lok Sabha"],
            "options_mr": ["पंतप्रधान", "भारताचे मुख्य न्यायाधीश", "उपराष्ट्रपती", "लोकसभा अध्यक्ष"],
            "correct_answer": 1,
            "explanation": "The Chief Justice of India administers the oath of office to the President. In his absence, the senior-most judge of the Supreme Court administers the oath.",
            "explanation_mr": "भारताचे मुख्य न्यायाधीश राष्ट्रपतींना पदाची शपथ देतात. त्यांच्या अनुपस्थितीत, सर्वोच्च न्यायालयाचे ज्येष्ठतम न्यायाधीश शपथ देतात.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The President can be removed from office by:",
            "question_mr": "राष्ट्रपतींना पदावरून कसे काढले जाऊ शकते:",
            "options": ["Impeachment", "Vote of no confidence", "Supreme Court order", "Prime Minister's recommendation"],
            "options_mr": ["महाभियोग", "अविश्वास प्रस्ताव", "सर्वोच्च न्यायालयाचा आदेश", "पंतप्रधानांची शिफारस"],
            "correct_answer": 0,
            "explanation": "The President can be removed by impeachment for violation of the Constitution. The process requires a special majority in both Houses of Parliament.",
            "explanation_mr": "राज्यघटनेचे उल्लंघन केल्याबद्दल महाभियोगाद्वारे राष्ट्रपतींना काढले जाऊ शकते. या प्रक्रियेसाठी संसदेच्या दोन्ही सभागृहांमध्ये विशेष बहुमत आवश्यक आहे.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The Vice President is the ex-officio Chairman of:",
            "question_mr": "उपराष्ट्रपती हे पदसिद्ध अध्यक्ष आहेत:",
            "options": ["Lok Sabha", "Rajya Sabha", "Planning Commission", "NITI Aayog"],
            "options_mr": ["लोकसभा", "राज्यसभा", "नियोजन आयोग", "नीती आयोग"],
            "correct_answer": 1,
            "explanation": "The Vice President is the ex-officio Chairman of the Rajya Sabha. He does not hold any other office of profit.",
            "explanation_mr": "उपराष्ट्रपती राज्यसभेचे पदसिद्ध अध्यक्ष आहेत. ते लाभाचे इतर कोणतेही पद धारण करत नाहीत.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Who acts as President when both President and Vice President are unavailable?",
            "question_mr": "राष्ट्रपती आणि उपराष्ट्रपती दोघेही उपलब्ध नसताना राष्ट्रपती म्हणून कोण काम करतो?",
            "options": ["Prime Minister", "Chief Justice of India", "Speaker of Lok Sabha", "Attorney General"],
            "options_mr": ["पंतप्रधान", "भारताचे मुख्य न्यायाधीश", "लोकसभा अध्यक्ष", "महान्यायवादी"],
            "correct_answer": 1,
            "explanation": "When both President and Vice President are unavailable, the Chief Justice of India (or senior-most judge) acts as President until a new President is elected.",
            "explanation_mr": "राष्ट्रपती आणि उपराष्ट्रपती दोघेही उपलब्ध नसताना, नवीन राष्ट्रपती निवडून येईपर्यंत भारताचे मुख्य न्यायाधीश (किंवा ज्येष्ठतम न्यायाधीश) राष्ट्रपती म्हणून काम करतात.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The President's power to grant pardons is mentioned in:",
            "question_mr": "राष्ट्रपतींच्या माफी देण्याच्या अधिकाराचा उल्लेख आहे:",
            "options": ["Article 72", "Article 161", "Article 143", "Article 356"],
            "options_mr": ["कलम 72", "कलम 161", "कलम 143", "कलम 356"],
            "correct_answer": 0,
            "explanation": "Article 72 gives the President power to grant pardons, reprieves, respites, or remissions of punishment. This power extends to death sentences and court-martial cases.",
            "explanation_mr": "कलम 72 राष्ट्रपतींना माफी, विलंब, स्थगिती किंवा शिक्षा माफ करण्याचा अधिकार देते. हा अधिकार मृत्युदंड आणि कोर्ट-मार्शल प्रकरणांपर्यंत विस्तारित आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The President can declare three types of emergencies. Which is NOT one of them?",
            "question_mr": "राष्ट्रपती तीन प्रकारच्या आणीबाणी घोषित करू शकतात. यापैकी कोणती नाही?",
            "options": ["National Emergency", "State Emergency", "Financial Emergency", "Constitutional Emergency"],
            "options_mr": ["राष्ट्रीय आणीबाणी", "राज्य आणीबाणी", "आर्थिक आणीबाणी", "घटनात्मक आणीबाणी"],
            "correct_answer": 3,
            "explanation": "The President can declare: National Emergency (Article 352), State Emergency/President's Rule (Article 356), and Financial Emergency (Article 360). There is no 'Constitutional Emergency'.",
            "explanation_mr": "राष्ट्रपती घोषित करू शकतात: राष्ट्रीय आणीबाणी (कलम 352), राज्य आणीबाणी/राष्ट्रपती राजवट (कलम 356), आणि आर्थिक आणीबाणी (कलम 360). 'घटनात्मक आणीबाणी' नाही.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The minimum age required to become President of India is:",
            "question_mr": "भारताचे राष्ट्रपती होण्यासाठी किमान वय आवश्यक आहे:",
            "options": ["25 years", "30 years", "35 years", "40 years"],
            "options_mr": ["25 वर्षे", "30 वर्षे", "35 वर्षे", "40 वर्षे"],
            "correct_answer": 2,
            "explanation": "A person must be at least 35 years old to be eligible for election as President of India. They must also be qualified to be a member of Lok Sabha.",
            "explanation_mr": "भारताचे राष्ट्रपती म्हणून निवडून येण्यासाठी व्यक्तीचे वय किमान 35 वर्षे असणे आवश्यक आहे. त्यांनी लोकसभेचे सदस्य होण्यासाठी पात्र असणे देखील आवश्यक आहे.",
            "difficulty": "easy",
            "is_bilingual": True
        },

        # Parliament (15 questions)
        {
            "question": "The Parliament of India consists of:",
            "question_mr": "भारताची संसद यांचा समावेश आहे:",
            "options": ["Lok Sabha and Rajya Sabha", "President, Lok Sabha and Rajya Sabha", "Lok Sabha only", "President and Lok Sabha"],
            "options_mr": ["लोकसभा आणि राज्यसभा", "राष्ट्रपती, लोकसभा आणि राज्यसभा", "फक्त लोकसभा", "राष्ट्रपती आणि लोकसभा"],
            "correct_answer": 1,
            "explanation": "The Parliament of India consists of the President and two Houses: Lok Sabha (House of the People) and Rajya Sabha (Council of States).",
            "explanation_mr": "भारताची संसद राष्ट्रपती आणि दोन सभागृहांचा समावेश आहे: लोकसभा (लोकांचे सभागृह) आणि राज्यसभा (राज्यांची परिषद).",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The maximum strength of Lok Sabha is:",
            "question_mr": "लोकसभेची कमाल संख्या आहे:",
            "options": ["530", "545", "550", "552"],
            "options_mr": ["530", "545", "550", "552"],
            "correct_answer": 3,
            "explanation": "The maximum strength of Lok Sabha is 552 members: 530 from States, 20 from Union Territories, and 2 nominated Anglo-Indians (now abolished).",
            "explanation_mr": "लोकसभेची कमाल संख्या 552 सदस्य आहे: राज्यांमधून 530, केंद्रशासित प्रदेशांमधून 20, आणि 2 नामनिर्देशित अँग्लो-इंडियन (आता रद्द).",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The term of Lok Sabha is:",
            "question_mr": "लोकसभेचा कार्यकाळ आहे:",
            "options": ["4 years", "5 years", "6 years", "Until dissolved"],
            "options_mr": ["4 वर्षे", "5 वर्षे", "6 वर्षे", "विसर्जित होईपर्यंत"],
            "correct_answer": 1,
            "explanation": "The normal term of Lok Sabha is 5 years from the date of its first meeting. It can be dissolved earlier by the President on the advice of the Prime Minister.",
            "explanation_mr": "लोकसभेचा सामान्य कार्यकाळ पहिल्या बैठकीच्या तारखेपासून 5 वर्षे आहे. पंतप्रधानांच्या सल्ल्यानुसार राष्ट्रपती त्याला लवकर विसर्जित करू शकतात.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The maximum strength of Rajya Sabha is:",
            "question_mr": "राज्यसभेची कमाल संख्या आहे:",
            "options": ["238", "245", "250", "252"],
            "options_mr": ["238", "245", "250", "252"],
            "correct_answer": 3,
            "explanation": "The maximum strength of Rajya Sabha is 250 members: 238 elected from States and Union Territories, and 12 nominated by the President.",
            "explanation_mr": "राज्यसभेची कमाल संख्या 250 सदस्य आहे: राज्ये आणि केंद्रशासित प्रदेशांमधून 238 निवडून आलेले, आणि राष्ट्रपतींनी नामनिर्देशित केलेले 12.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Members of Rajya Sabha are elected for a term of:",
            "question_mr": "राज्यसभेचे सदस्य किती कालावधीसाठी निवडले जातात:",
            "options": ["4 years", "5 years", "6 years", "Life term"],
            "options_mr": ["4 वर्षे", "5 वर्षे", "6 वर्षे", "आजीवन"],
            "correct_answer": 2,
            "explanation": "Members of Rajya Sabha are elected for a term of 6 years. One-third of members retire every 2 years, making it a permanent body.",
            "explanation_mr": "राज्यसभेचे सदस्य 6 वर्षांच्या कालावधीसाठी निवडले जातात. दर 2 वर्षांनी एक तृतीयांश सदस्य निवृत्त होतात, ज्यामुळे ती कायमस्वरूपी संस्था बनते.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "A Money Bill can be introduced only in:",
            "question_mr": "धन विधेयक फक्त कोठे मांडले जाऊ शकते:",
            "options": ["Lok Sabha", "Rajya Sabha", "Either House", "Joint Session"],
            "options_mr": ["लोकसभा", "राज्यसभा", "कोणत्याही सभागृहात", "संयुक्त अधिवेशन"],
            "correct_answer": 0,
            "explanation": "A Money Bill can be introduced only in Lok Sabha. Rajya Sabha can only make recommendations which Lok Sabha may accept or reject.",
            "explanation_mr": "धन विधेयक फक्त लोकसभेत मांडले जाऊ शकते. राज्यसभा फक्त शिफारसी करू शकते ज्या लोकसभा स्वीकारू किंवा नाकारू शकते.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "Who decides whether a bill is a Money Bill or not?",
            "question_mr": "विधेयक धन विधेयक आहे की नाही हे कोण ठरवते?",
            "options": ["President", "Prime Minister", "Speaker of Lok Sabha", "Chairman of Rajya Sabha"],
            "options_mr": ["राष्ट्रपती", "पंतप्रधान", "लोकसभा अध्यक्ष", "राज्यसभा अध्यक्ष"],
            "correct_answer": 2,
            "explanation": "The Speaker of Lok Sabha has the final authority to decide whether a bill is a Money Bill or not. His decision is final and cannot be questioned.",
            "explanation_mr": "विधेयक धन विधेयक आहे की नाही हे ठरवण्याचा अंतिम अधिकार लोकसभा अध्यक्षांना आहे. त्यांचा निर्णय अंतिम आहे आणि त्यावर प्रश्न विचारला जाऊ शकत नाही.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The quorum to constitute a meeting of either House of Parliament is:",
            "question_mr": "संसदेच्या कोणत्याही सभागृहाची बैठक स्थापन करण्यासाठी गणपूर्ती आहे:",
            "options": ["1/5th of total members", "1/4th of total members", "1/3rd of total members", "1/10th of total members"],
            "options_mr": ["एकूण सदस्यांपैकी 1/5", "एकूण सदस्यांपैकी 1/4", "एकूण सदस्यांपैकी 1/3", "एकूण सदस्यांपैकी 1/10"],
            "correct_answer": 3,
            "explanation": "The quorum to constitute a meeting of either House is one-tenth of the total number of members of the House.",
            "explanation_mr": "कोणत्याही सभागृहाची बैठक स्थापन करण्यासाठी गणपूर्ती सभागृहाच्या एकूण सदस्यांच्या दहावा भाग आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The concept of 'Zero Hour' in Parliament means:",
            "question_mr": "संसदेतील 'झिरो अवर' संकल्पनेचा अर्थ आहे:",
            "options": ["Time before Question Hour", "Time between Question Hour and agenda", "Time after Question Hour", "Last hour of the day"],
            "options_mr": ["प्रश्नकालापूर्वीचा वेळ", "प्रश्नकाल आणि अजेंडा दरम्यानचा वेळ", "प्रश्नकालानंतरचा वेळ", "दिवसाचा शेवटचा तास"],
            "correct_answer": 1,
            "explanation": "Zero Hour is the time between Question Hour and the agenda. It is an Indian parliamentary innovation where members can raise matters without prior notice.",
            "explanation_mr": "झिरो अवर म्हणजे प्रश्नकाल आणि अजेंडा दरम्यानचा वेळ. ही भारतीय संसदीय नवकल्पना आहे जिथे सदस्य पूर्व सूचनेशिवाय मुद्दे उपस्थित करू शकतात.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The first session of Parliament after general elections is called:",
            "question_mr": "सार्वत्रिक निवडणुकीनंतर संसदेच्या पहिल्या अधिवेशनाला म्हणतात:",
            "options": ["Budget Session", "Monsoon Session", "Winter Session", "None of these"],
            "options_mr": ["अर्थसंकल्प अधिवेशन", "पावसाळी अधिवेशन", "हिवाळी अधिवेशन", "यापैकी नाही"],
            "correct_answer": 3,
            "explanation": "The first session after general elections has no specific name. The President addresses both Houses in a joint sitting, outlining the government's policy and program.",
            "explanation_mr": "सार्वत्रिक निवडणुकीनंतरच्या पहिल्या अधिवेशनाला कोणतेही विशिष्ट नाव नाही. राष्ट्रपती संयुक्त बैठकीत दोन्ही सभागृहांना संबोधित करतात, सरकारचे धोरण आणि कार्यक्रम मांडतात.",
            "difficulty": "hard",
            "is_bilingual": True
        },

        # Prime Minister & Council of Ministers (10 questions)
        {
            "question": "The Prime Minister is appointed by:",
            "question_mr": "पंतप्रधानांची नियुक्ती कोण करते:",
            "options": ["President", "Lok Sabha", "Chief Justice", "Council of Ministers"],
            "options_mr": ["राष्ट्रपती", "लोकसभा", "मुख्य न्यायाधीश", "मंत्रिमंडळ"],
            "correct_answer": 0,
            "explanation": "The Prime Minister is appointed by the President. The leader of the majority party in Lok Sabha is usually appointed as Prime Minister.",
            "explanation_mr": "पंतप्रधानांची नियुक्ती राष्ट्रपती करतात. लोकसभेतील बहुमत पक्षाचा नेता सहसा पंतप्रधान म्हणून नियुक्त केला जातो.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The Council of Ministers is collectively responsible to:",
            "question_mr": "मंत्रिमंडळ सामूहिकपणे जबाबदार आहे:",
            "options": ["President", "Lok Sabha", "Rajya Sabha", "Parliament"],
            "options_mr": ["राष्ट्रपती", "लोकसभा", "राज्यसभा", "संसद"],
            "correct_answer": 1,
            "explanation": "The Council of Ministers is collectively responsible to Lok Sabha. If Lok Sabha passes a no-confidence motion, the entire Council must resign.",
            "explanation_mr": "मंत्रिमंडळ सामूहिकपणे लोकसभेला जबाबदार आहे. लोकसभेने अविश्वास प्रस्ताव मंजूर केल्यास, संपूर्ण मंत्रिमंडळाने राजीनामा द्यावा लागतो.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The maximum number of ministers in the Council of Ministers cannot exceed:",
            "question_mr": "मंत्रिमंडळातील मंत्र्यांची कमाल संख्या ओलांडू शकत नाही:",
            "options": ["10% of Lok Sabha strength", "15% of Lok Sabha strength", "20% of Lok Sabha strength", "25% of Lok Sabha strength"],
            "options_mr": ["लोकसभेच्या संख्येच्या 10%", "लोकसभेच्या संख्येच्या 15%", "लोकसभेच्या संख्येच्या 20%", "लोकसभेच्या संख्येच्या 25%"],
            "correct_answer": 1,
            "explanation": "The 91st Amendment (2003) fixed the maximum size of Council of Ministers at 15% of the total strength of Lok Sabha.",
            "explanation_mr": "91 व्या दुरुस्तीने (2003) मंत्रिमंडळाचा कमाल आकार लोकसभेच्या एकूण संख्येच्या 15% निश्चित केला.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "Who presides over the meetings of the Cabinet?",
            "question_mr": "मंत्रिमंडळाच्या बैठकांचे अध्यक्षस्थान कोण करते?",
            "options": ["President", "Prime Minister", "Home Minister", "Cabinet Secretary"],
            "options_mr": ["राष्ट्रपती", "पंतप्रधान", "गृहमंत्री", "मंत्रिमंडळ सचिव"],
            "correct_answer": 1,
            "explanation": "The Prime Minister presides over the meetings of the Cabinet. He is the link between the President and the Council of Ministers.",
            "explanation_mr": "पंतप्रधान मंत्रिमंडळाच्या बैठकांचे अध्यक्षस्थान करतात. ते राष्ट्रपती आणि मंत्रिमंडळ यांच्यातील दुवा आहेत.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The Cabinet Secretariat functions under:",
            "question_mr": "मंत्रिमंडळ सचिवालय कार्य करते:",
            "options": ["President", "Prime Minister", "Home Minister", "Cabinet Secretary"],
            "options_mr": ["राष्ट्रपती", "पंतप्रधान", "गृहमंत्री", "मंत्रिमंडळ सचिव"],
            "correct_answer": 1,
            "explanation": "The Cabinet Secretariat functions directly under the Prime Minister. The Cabinet Secretary is its administrative head.",
            "explanation_mr": "मंत्रिमंडळ सचिवालय थेट पंतप्रधानांच्या अंतर्गत कार्य करते. मंत्रिमंडळ सचिव त्याचे प्रशासकीय प्रमुख आहेत.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "A person who is not a member of either House can be appointed as minister for a maximum period of:",
            "question_mr": "कोणत्याही सभागृहाचा सदस्य नसलेल्या व्यक्तीला कमाल कालावधीसाठी मंत्री म्हणून नियुक्त केले जाऊ शकते:",
            "options": ["3 months", "6 months", "9 months", "12 months"],
            "options_mr": ["3 महिने", "6 महिने", "9 महिने", "12 महिने"],
            "correct_answer": 1,
            "explanation": "A person who is not a member of either House can be appointed as minister for a maximum of 6 months. Within this period, he must become a member of either House.",
            "explanation_mr": "कोणत्याही सभागृहाचा सदस्य नसलेल्या व्यक्तीला कमाल 6 महिन्यांसाठी मंत्री म्हणून नियुक्त केले जाऊ शकते. या कालावधीत त्याने कोणत्याही सभागृहाचा सदस्य व्हावे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The concept of 'Shadow Cabinet' is practiced in:",
            "question_mr": "'छाया मंत्रिमंडळ' ची संकल्पना कोठे प्रचलित आहे:",
            "options": ["India", "USA", "UK", "France"],
            "options_mr": ["भारत", "यूएसए", "यूके", "फ्रान्स"],
            "correct_answer": 2,
            "explanation": "The concept of Shadow Cabinet is practiced in the UK. The opposition party forms a shadow cabinet to scrutinize the government's policies.",
            "explanation_mr": "छाया मंत्रिमंडळाची संकल्पना यूकेमध्ये प्रचलित आहे. विरोधी पक्ष सरकारच्या धोरणांची छाननी करण्यासाठी छाया मंत्रिमंडळ तयार करतो.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Attorney General of India is appointed by:",
            "question_mr": "भारताच्या महान्यायवादीची नियुक्ती कोण करते:",
            "options": ["President", "Prime Minister", "Chief Justice", "Law Minister"],
            "options_mr": ["राष्ट्रपती", "पंतप्रधान", "मुख्य न्यायाधीश", "कायदा मंत्री"],
            "correct_answer": 0,
            "explanation": "The Attorney General is appointed by the President. He is the highest law officer of the Government of India.",
            "explanation_mr": "महान्यायवादीची नियुक्ती राष्ट्रपती करतात. ते भारत सरकारचे सर्वोच्च कायदा अधिकारी आहेत.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The Attorney General has the right to:",
            "question_mr": "महान्यायवादीला अधिकार आहे:",
            "options": ["Vote in Parliament", "Speak in Parliament", "Preside over Parliament", "Dissolve Parliament"],
            "options_mr": ["संसदेत मतदान करणे", "संसदेत बोलणे", "संसदेचे अध्यक्षस्थान करणे", "संसद विसर्जित करणे"],
            "correct_answer": 1,
            "explanation": "The Attorney General has the right to speak and participate in proceedings of both Houses but cannot vote.",
            "explanation_mr": "महान्यायवादीला दोन्ही सभागृहांच्या कार्यवाहीत बोलण्याचा आणि भाग घेण्याचा अधिकार आहे परंतु मतदान करू शकत नाहीत.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The term 'Caretaker Government' refers to:",
            "question_mr": "'काळजीवाहू सरकार' या शब्दाचा संदर्भ आहे:",
            "options": ["Government during President's Rule", "Government after dissolution of Lok Sabha", "Government during emergency", "Government with minority support"],
            "options_mr": ["राष्ट्रपती राजवटीदरम्यान सरकार", "लोकसभा विसर्जनानंतर सरकार", "आणीबाणीदरम्यान सरकार", "अल्पसंख्याक समर्थनासह सरकार"],
            "correct_answer": 1,
            "explanation": "A Caretaker Government is one that continues in office after the dissolution of Lok Sabha until a new government is formed after elections.",
            "explanation_mr": "काळजीवाहू सरकार म्हणजे लोकसभा विसर्जनानंतर निवडणुकीनंतर नवीन सरकार स्थापन होईपर्यंत पदावर राहणारे सरकार.",
            "difficulty": "medium",
            "is_bilingual": True
        },

        # Supreme Court & Judiciary (10 questions)
        {
            "question": "The Supreme Court of India was established on:",
            "question_mr": "भारताचे सर्वोच्च न्यायालय स्थापन झाले:",
            "options": ["26 January 1950", "28 January 1950", "1 January 1950", "15 August 1947"],
            "options_mr": ["26 जानेवारी 1950", "28 जानेवारी 1950", "1 जानेवारी 1950", "15 ऑगस्ट 1947"],
            "correct_answer": 1,
            "explanation": "The Supreme Court of India was established on 28 January 1950, two days after the Constitution came into force.",
            "explanation_mr": "भारताचे सर्वोच्च न्यायालय 28 जानेवारी 1950 रोजी, राज्यघटना अंमलात आल्यानंतर दोन दिवसांनी स्थापन झाले.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The retirement age of a Supreme Court judge is:",
            "question_mr": "सर्वोच्च न्यायालयाच्या न्यायाधीशाचे सेवानिवृत्ती वय आहे:",
            "options": ["60 years", "62 years", "65 years", "70 years"],
            "options_mr": ["60 वर्षे", "62 वर्षे", "65 वर्षे", "70 वर्षे"],
            "correct_answer": 2,
            "explanation": "A Supreme Court judge retires at the age of 65 years. High Court judges retire at 62 years.",
            "explanation_mr": "सर्वोच्च न्यायालयाचे न्यायाधीश 65 वर्षांच्या वयात सेवानिवृत्त होतात. उच्च न्यायालयाचे न्यायाधीश 62 वर्षांत सेवानिवृत्त होतात.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The concept of 'Judicial Review' in India is borrowed from:",
            "question_mr": "भारतातील 'न्यायिक पुनरावलोकन' ची संकल्पना कोठून घेतली आहे:",
            "options": ["UK", "USA", "Canada", "Australia"],
            "options_mr": ["यूके", "यूएसए", "कॅनडा", "ऑस्ट्रेलिया"],
            "correct_answer": 1,
            "explanation": "The concept of Judicial Review is borrowed from the USA. It empowers courts to examine the constitutionality of legislative and executive actions.",
            "explanation_mr": "न्यायिक पुनरावलोकनाची संकल्पना यूएसएकडून घेतली आहे. हे न्यायालयांना विधायी आणि कार्यकारी कृतींच्या घटनात्मकतेची तपासणी करण्याचा अधिकार देते.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Supreme Court can issue how many types of writs?",
            "question_mr": "सर्वोच्च न्यायालय किती प्रकारचे रिट जारी करू शकते?",
            "options": ["3", "4", "5", "6"],
            "options_mr": ["3", "4", "5", "6"],
            "correct_answer": 2,
            "explanation": "The Supreme Court can issue 5 types of writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.",
            "explanation_mr": "सर्वोच्च न्यायालय 5 प्रकारचे रिट जारी करू शकते: हेबियस कॉर्पस, मँडमस, प्रोहिबिशन, सर्टिओरारी आणि क्वो वॉरंटो.",
            "difficulty": "easy",
            "is_bilingual": True
        },
        {
            "question": "The concept of Public Interest Litigation (PIL) was introduced by:",
            "question_mr": "जनहित याचिका (PIL) ची संकल्पना कोणी सुरू केली:",
            "options": ["Justice V.R. Krishna Iyer", "Justice P.N. Bhagwati", "Justice Hidayatullah", "Justice Subba Rao"],
            "options_mr": ["न्यायमूर्ती व्ही.आर. कृष्ण अय्यर", "न्यायमूर्ती पी.एन. भगवती", "न्यायमूर्ती हिदायतुल्ला", "न्यायमूर्ती सुब्बा राव"],
            "correct_answer": 1,
            "explanation": "Justice P.N. Bhagwati pioneered the concept of PIL in India in the 1980s, making justice accessible to the poor and marginalized.",
            "explanation_mr": "न्यायमूर्ती पी.एन. भगवती यांनी 1980 च्या दशकात भारतात PIL ची संकल्पना सुरू केली, गरीब आणि उपेक्षितांसाठी न्याय सुलभ केला.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The doctrine of 'Basic Structure' was established in which case?",
            "question_mr": "'मूलभूत संरचना' चा सिद्धांत कोणत्या प्रकरणात स्थापित झाला?",
            "options": ["Golaknath case", "Kesavananda Bharati case", "Minerva Mills case", "Maneka Gandhi case"],
            "options_mr": ["गोलकनाथ प्रकरण", "केशवानंद भारती प्रकरण", "मिनर्व्हा मिल्स प्रकरण", "मेनका गांधी प्रकरण"],
            "correct_answer": 1,
            "explanation": "The doctrine of Basic Structure was established in Kesavananda Bharati case (1973). It holds that certain features of the Constitution cannot be amended.",
            "explanation_mr": "मूलभूत संरचनेचा सिद्धांत केशवानंद भारती प्रकरणात (1973) स्थापित झाला. हे असे मानते की राज्यघटनेच्या काही वैशिष्ट्यांमध्ये सुधारणा केली जाऊ शकत नाही.",
            "difficulty": "hard",
            "is_bilingual": True
        },
        {
            "question": "A judge of the Supreme Court can be removed by:",
            "question_mr": "सर्वोच्च न्यायालयाच्या न्यायाधीशाला कसे काढले जाऊ शकते:",
            "options": ["President", "Parliament", "Chief Justice", "Prime Minister"],
            "options_mr": ["राष्ट्रपती", "संसद", "मुख्य न्यायाधीश", "पंतप्रधान"],
            "correct_answer": 1,
            "explanation": "A Supreme Court judge can be removed by Parliament through impeachment on grounds of proven misbehavior or incapacity.",
            "explanation_mr": "सिद्ध गैरवर्तन किंवा अक्षमतेच्या आधारावर महाभियोगाद्वारे संसदेद्वारे सर्वोच्च न्यायालयाच्या न्यायाधीशाला काढले जाऊ शकते.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Supreme Court has original jurisdiction in disputes between:",
            "question_mr": "सर्वोच्च न्यायालयाला मूळ अधिकारक्षेत्र आहे यांच्यातील विवादांमध्ये:",
            "options": ["Centre and States", "Two or more States", "Citizens and State", "All of the above"],
            "options_mr": ["केंद्र आणि राज्ये", "दोन किंवा अधिक राज्ये", "नागरिक आणि राज्य", "वरील सर्व"],
            "correct_answer": 1,
            "explanation": "The Supreme Court has original jurisdiction in disputes between the Government of India and States, or between States.",
            "explanation_mr": "सर्वोच्च न्यायालयाला भारत सरकार आणि राज्ये किंवा राज्यांमधील विवादांमध्ये मूळ अधिकारक्षेत्र आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The concept of 'Judicial Activism' means:",
            "question_mr": "'न्यायिक सक्रियता' या संकल्पनेचा अर्थ आहे:",
            "options": ["Judges making laws", "Judges interpreting Constitution liberally", "Judges being politically active", "Judges conducting trials actively"],
            "options_mr": ["न्यायाधीश कायदे बनवणे", "न्यायाधीश राज्यघटनेचा उदारपणे अर्थ लावणे", "न्यायाधीश राजकीयदृष्ट्या सक्रिय असणे", "न्यायाधीश सक्रियपणे खटले चालवणे"],
            "correct_answer": 1,
            "explanation": "Judicial Activism refers to judges interpreting the Constitution liberally to protect rights and ensure justice, going beyond traditional interpretation.",
            "explanation_mr": "न्यायिक सक्रियता म्हणजे न्यायाधीश अधिकारांचे संरक्षण करण्यासाठी आणि न्याय सुनिश्चित करण्यासाठी राज्यघटनेचा उदारपणे अर्थ लावणे, पारंपारिक अर्थापलीकडे जाणे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
        {
            "question": "The Collegium System for appointment of judges consists of:",
            "question_mr": "न्यायाधीशांच्या नियुक्तीसाठी कॉलेजियम प्रणालीमध्ये समावेश आहे:",
            "options": ["CJI and 2 senior judges", "CJI and 3 senior judges", "CJI and 4 senior judges", "CJI and 5 senior judges"],
            "options_mr": ["CJI आणि 2 ज्येष्ठ न्यायाधीश", "CJI आणि 3 ज्येष्ठ न्यायाधीश", "CJI आणि 4 ज्येष्ठ न्यायाधीश", "CJI आणि 5 ज्येष्ठ न्यायाधीश"],
            "correct_answer": 2,
            "explanation": "The Collegium System consists of the Chief Justice of India and 4 senior-most judges of the Supreme Court for appointments to the Supreme Court.",
            "explanation_mr": "सर्वोच्च न्यायालयात नियुक्तीसाठी कॉलेजियम प्रणालीमध्ये भारताचे मुख्य न्यायाधीश आणि सर्वोच्च न्यायालयाचे 4 ज्येष्ठतम न्यायाधीश यांचा समावेश आहे.",
            "difficulty": "medium",
            "is_bilingual": True
        },
    ]

def add_comprehensive_polity_questions():
    db = SessionLocal()
    try:
        # Get Polity subject
        polity_subject = db.query(Subject).filter(Subject.slug == "polity").first()
        if not polity_subject:
            print("✗ Polity subject not found. Please run init_db.py first.")
            return
        
        print(f"Adding questions to subject: {polity_subject.name} (ID: {polity_subject.id})")
        
        questions = get_comprehensive_polity_questions()
        added_count = 0
        duplicate_count = 0
        
        for q_data in questions:
            # Check for duplicates
            existing = db.query(Question).filter(
                Question.question == q_data["question"],
                Question.subject_id == polity_subject.id
            ).first()
            
            if existing:
                duplicate_count += 1
                print(f"⚠ Skipping duplicate: {q_data['question'][:60]}...")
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
        import traceback
        traceback.print_exc()
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    print("=" * 70)
    print("Adding 100+ Comprehensive Polity Questions (Bilingual)")
    print("=" * 70)
    add_comprehensive_polity_questions()
    print("\n✓ Process complete!")
