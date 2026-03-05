// MPSC Group-C Combined Preliminary Exam 2025
// महाराष्ट्र लोकसेवा आयोग - गट-क सेवा संयुक्त पूर्व परीक्षा- २०२५
// Exam Date: 11 January 2025 (परीक्षा दि.११ जानेवारी, २०२५)
// Booklet: P21 | Booklet No: 174117
// Total Questions: 100 | Total Marks: 100 | Duration: 1 Hour

export const mpscPrelims2025 = {
  examInfo: {
    titleMr: "महाराष्ट्र लोकसेवा आयोग - गट-क सेवा संयुक्त पूर्व परीक्षा- २०२५",
    titleEn: "Maharashtra Public Service Commission - Group-C Combined Preliminary Exam 2025",
    examDate: "11 January 2025",
    examDateMr: "११ जानेवारी, २०२५",
    bookletNumber: "P21",
    bookletCode: "174117",
    totalQuestions: 100,
    totalMarks: 100,
    durationMr: "1 (एक) तास",
    durationEn: "1 (One) Hour",
    subjectMr: "सामान्य क्षमता चाचणी",
    subjectEn: "General Aptitude Test",
    negativeMarking: "25% or 1/4 mark deduction for wrong answers",
    examType: "Objective Multiple Choice (वस्तुनिष्ठ बहुपर्यायी)"
  },

  instructions: {
    marathi: [
      "सदर प्रश्नपुस्तिकेत 100 अनिवार्य प्रश्न आहेत. उमेदवारांनी प्रश्नांची उत्तरे लिहिण्यास सुरुवात करण्यापूर्वी या प्रश्नपुस्तिकेत सर्व प्रश्न आहेत किंवा नाहीत याची खात्री करून घ्यावी.",
      "या प्रश्नपुस्तिकेतील प्रत्येक प्रश्नाला 4 पर्यायी उत्तरे सुचविली असून त्यांना 1, 2, 3 आणि 4 असे क्रमांक दिलेले आहेत.",
      "सर्व प्रश्नांना समान गुण आहेत. यास्तव सर्व प्रश्नांची उत्तरे द्यावीत.",
      "प्रत्येक चुकीच्या उत्तरांसाठी 25% किंवा 1/4 गुण वजा /कमी करण्यात येतील.",
      "उत्तरपत्रिकेत एकदा नमूद केलेले उत्तर खोडता येणार नाही. नमूद केलेले उत्तर खोडून नव्याने उत्तर दिल्यास ते तपासले जाणार नाही.",
      "फक्त काळ्या शाईचे बॉलपेन वापरावे, पेन्सिल वा शाईचे पेन वापरू नये.",
      "आयोगाने ज्या विषयासाठी मराठी बरोबर इंग्रजी माध्यम विहित केलेले आहे. त्या विषयाचा प्रत्येक प्रश्न मराठी बरोबर इंग्रजी भाषेत देखील छापण्यात आला आहे."
    ],
    english: [
      "This question booklet contains 100 compulsory questions. Candidates should ensure all questions are present before starting to answer.",
      "Each question in this booklet has 4 alternative answers numbered 1, 2, 3 and 4.",
      "All questions carry equal marks. Therefore, all questions should be answered.",
      "25% or 1/4 marks will be deducted for each wrong answer.",
      "Once marked, answers cannot be erased on the answer sheet. If an answer is erased and changed, it will not be evaluated.",
      "Use only black ballpoint pen, do not use pencil or ink pen.",
      "For subjects where both Marathi and English medium is prescribed by the Commission, each question is printed in both Marathi and English."
    ]
  },

  questions: [
    // Q1-10: History (इतिहास)
    {
      id: 1,
      questionMr: "सन 1915 मध्ये म. गांधीजी भारतात आल्यानंतर पुढीलपैकी कोणते प्रश्न त्यांनी यशस्वीपणे हाताळले ?\nअ. बिहार मधील चंपारण्यातील निळीचा प्रश्न.\nब. खेडा येथील शेतकऱ्यांचा शेतसारा प्रश्न.\nक. अहमदाबाद शहरातील मील मजूर आणि मालक यांच्यातील संघर्ष.\nड. मुस्लीमासाठी स्वतंत्र मतदार संघाची निर्मिती करणे.",
      questionEn: "After M. Gandhiji came to India in 1915, which of the following problems did he handle successfully?\na. The indigo problem of Champaran in Bihar.\nb. The land revenue problem of the farmers of Kheda.\nc. The conflict between the mill workers and the owners in Ahmedabad city.\nd. Creating a separate electorate for Muslims.",
      options: [
        { id: 1, textMr: "'अ', 'ब' आणि 'क'", textEn: "'a', 'b' and 'c'" },
        { id: 2, textMr: "'अ', 'क' आणि 'ड'", textEn: "'a', 'c' and 'd'" },
        { id: 3, textMr: "'ब', 'ड' आणि 'अ'", textEn: "'b', 'd' and 'a'" },
        { id: 4, textMr: "'अ', 'ब', 'क' आणि 'ड'", textEn: "'a', 'b', 'c' and 'd'" }
      ],
      correctAnswer: 1,
      subject: "History",
      difficulty: "Medium"
    },
    {
      id: 2,
      questionMr: "3 सप्टेंबर 1942 रोजी तासगाव मामलेदार कचेरीवरील मोर्चाचे खालीलपैकी कोणत्या कार्यकर्त्यांनी नेतृत्व केले होते ?\nअ. कृष्णा रामा कुऱ्हाडे\nब. वि. स. पागे\nक. गोविंद खोत\nड. डॉ. य.कृ. सोवनी",
      questionEn: "Which of the following activists led the March to the Mamledar Court of Tasgaon on 3rd September 1942?\na. Krishna Rama Kurhade\nb. V. S. Page\nc. Govind Khot\nd. Dr. Y. K. Sovani",
      options: [
        { id: 1, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 2, textMr: "फक्त ब आणि क", textEn: "Only b and c" },
        { id: 3, textMr: "फक्त ब, क आणि ड", textEn: "Only b, c and d" },
        { id: 4, textMr: "वरील सर्व बरोबर", textEn: "All of the above are correct" }
      ],
      correctAnswer: 4,
      subject: "History",
      difficulty: "Hard"
    },
    {
      id: 3,
      questionMr: "खालील वर्णनावरून समाज सुधारकाला ओळखा.\nअ. त्यांनी 'ज्ञान प्रकाश' हे मराठी वृत्तपत्र काढले.\nब. सरकारने त्यांचा 'जस्टिस ऑफ पीस व राव बहादूर' या पदव्या देऊन गौरव केला.\nक. त्यांना संगीत विषयाची आवड होती.",
      questionEn: "Identify the social reformer from the following description.\na. He started the Marathi newspaper 'Dnyan Prakash'.\nb. The government honored him with the titles 'Justice of Peace and Rao Bahadur'.\nc. He had a deep interest in music.",
      options: [
        { id: 1, textMr: "बाबा पद्मनजी", textEn: "Baba Padmanji" },
        { id: 2, textMr: "गोपाळ हरी देशमुख", textEn: "Gopal Hari Deshmukh" },
        { id: 3, textMr: "विष्णुशास्त्री पंडित", textEn: "Vishnushastri Pandit" },
        { id: 4, textMr: "वरीलपैकी कोणतेही नाही", textEn: "None of the above" }
      ],
      correctAnswer: 2,
      subject: "History",
      difficulty: "Medium"
    },
    {
      id: 4,
      questionMr: "खालील विधाने वाचून कोणत्या स्त्री सुधारकाच्या कार्याची ओळख होते ?\nअ. 'शारदासदन' आणि 'आर्य महिला समाज' या संस्थेच्या स्त्री उद्धाराच्या कार्यात त्या सक्रिय होत्या.\nब. इ. स. 1913 मध्ये समाजसेवेच्या कार्यासाठी त्यांचा सरकारने 'कैसर-ए-हिंद' या पदवीने सन्मान केला.\nक. इ. स. 1894 साली त्यांनी 'हिंदु लेडिज सोशल क्लब' ची स्थापना केली.\nड. ठाकरसी, टाटा या कुटुंबियांनी त्यांच्या स्त्री उद्धाराच्या कार्याला आर्थिक पाठबळ दिले.",
      questionEn: "Which women reformer's work do you identify by reading the following statements?\nA. She was active in the women's emancipation work of the organization 'Shardasadan' and 'Arya Mahila Samaj'.\nB. The Government honored her with the title of 'Kaisar-i-Hind' for her social work in 1913.\nC. She founded the 'Hindu Ladies Social Club' in 1894.\nD. Her work for the emancipation of women was supported by Thakarsy and Tata families by providing financial assistance.",
      options: [
        { id: 1, textMr: "हिंदु लेडी डॉ. रखमाबाई", textEn: "Hindu lady Dr. Rakhamabai" },
        { id: 2, textMr: "पंडिता रमाबाई", textEn: "Pandita Ramabai" },
        { id: 3, textMr: "रमाबाई रानडे", textEn: "Ramabai Ranade" },
        { id: 4, textMr: "डॉ.आनंदीबाई जोशी", textEn: "Dr. Anandibai Joshi" }
      ],
      correctAnswer: 3,
      subject: "History",
      difficulty: "Medium"
    },
    {
      id: 5,
      questionMr: "महाराष्ट्रातील 1857 च्या उठावा संदर्भातील खालीलपैकी कोणती विधाने बरोबर आहेत ?\nअ. सातारचे छत्रपती प्रतापसिंह यांचे गेलेले राज्य परत मिळविण्यासाठी रंगराव पागे यांनी अविरत प्रयत्न केले.\nब. कोल्हापूरात 31 जुलै 1857 रोजी 21 व्या व 28 व्या तुकडीतील शिपायांनी बंड केले.\nक. नरगुंदच्या भावे या संस्थानिकांचा दत्तकपुत्र अमान्य झाल्याने मे 1858 मध्ये त्यांनी बंड केले.\nड. 11 एप्रिल 1858 रोजी आंबा पाणीचे लढाईत भिल्लांचा पराभव झाला.",
      questionEn: "Which of the following statements are correct regarding the uprising of 1857 in Maharashtra?\na. Rangrao Page made relentless efforts to regain the lost kingdom of Chhatrapati Pratapsingh of Satara.\nb. Soldiers of the 21st and 28th regiments mutinied in Kolhapur on 31st July 1857.\nc. In Princely State of Nargunda, Bhave's adopted son was disowned and he rebelled in May 1858.\nd. The Bhillas were defeated in the battle of Amba Pani on 11th April 1858.",
      options: [
        { id: 1, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 2, textMr: "फक्त क आणि ड", textEn: "Only c and d" },
        { id: 3, textMr: "फक्त अ, ब आणि क", textEn: "Only a, b and c" },
        { id: 4, textMr: "फक्त ब, क आणि ड", textEn: "Only b, c and d" }
      ],
      correctAnswer: 4,
      subject: "History",
      difficulty: "Hard"
    },
    {
      id: 6,
      questionMr: "जोड्या लावा : राष्ट्रीय काँग्रेसची अधिवेशने व ठिकाण\nअ. काँग्रेसचे दुसरे अधिवेशन 1886 - कलकत्ता\nब. काँग्रेसचे तिसरे अधिवेशन 1887 - मद्रास\nक. काँग्रेसचे चौथे अधिवेशन 1888 - अलाहाबाद\nड. काँग्रेसचे पाचवे अधिवेशन 1889 - मुंबई\n\nअध्यक्ष:\nI. बद्रुद्दिन तय्यबजी\nII. विल्यम वेडरबर्न\nIII. दादाभाई नौरोजी\nIV. जॉर्ज युल",
      questionEn: "Match the pairs: National Congress Sessions and Venue\na. Second Session of Congress 1886 - Calcutta\nb. Third Session of Congress 1887 - Madras\nc. Fourth Session of Congress 1888 - Alahabad\nd. Fifth Session of Congress 1889 - Mumbai\n\nChairman:\nI. Badruddin Tyabji\nII. William Wedderburn\nIII. Dadabhai Naoroji\nIV. George Yule",
      options: [
        { id: 1, textMr: "अ-III, ब-IV, क-II, ड-I", textEn: "a-III, b-IV, c-II, d-I" },
        { id: 2, textMr: "अ-II, ब-III, क-IV, ड-I", textEn: "a-II, b-III, c-IV, d-I" },
        { id: 3, textMr: "अ-IV, ब-I, क-III, ड-II", textEn: "a-IV, b-I, c-III, d-II" },
        { id: 4, textMr: "अ-I, ब-IV, क-II, ड-III", textEn: "a-I, b-IV, c-II, d-III" }
      ],
      correctAnswer: 1,
      subject: "History",
      difficulty: "Hard"
    },
    {
      id: 7,
      questionMr: "कायमधारा महसूल पद्धतीत कोणत्या वर्गाला अधिक फायदा झाला ?\nअ. शेतकरी\nब. जमीनदार\nक. कारखानदार\nड. कारागीर",
      questionEn: "In the permanent settlement system, which class benefitted the most?\na. Farmers\nb. Zamindars (Landlords)\nc. Industrialists\nd. Artisans",
      options: [
        { id: 1, textMr: "फक्त 'अ' आणि 'ब'", textEn: "Only 'a' and 'b'" },
        { id: 2, textMr: "फक्त 'क' आणि 'ड'", textEn: "Only 'c' and 'd'" },
        { id: 3, textMr: "फक्त 'अ'", textEn: "Only 'a'" },
        { id: 4, textMr: "फक्त 'ब'", textEn: "Only 'b'" }
      ],
      correctAnswer: 4,
      subject: "History",
      difficulty: "Easy"
    },
    {
      id: 8,
      questionMr: "खालीलपैकी कोणत्या वृत्तपत्र आणि साहित्याशी लाला लजपतराय यांचा संबंध नाही ?\nअ. त्यांनी 'पंजाबी' हे वृत्तपत्र प्रकाशित केले.\nब. त्यांनी 'यंग इंडिया' या ग्रंथाचे लेखन केले.\nक. 'वंदे मातरम' या वृत्तपत्रातून त्यांनी 'पेंसिव्ह रेझिस्टन्स थेअरी' चा सिद्धांत मांडला.\nड. 'पॉलिटिकल फ्यूचर ऑफ इंडिया' या ग्रंथाचे त्यांनी लेखन केले.",
      questionEn: "Which of the following Newspaper and Literature is not associated with Lala Lajpat Rai?\nA. He published the Newspaper 'Punjabi'.\nB. He wrote the book 'Young India'.\nC. He formulated the 'Theory of Passive Resistance' in Newspaper 'Vande Mataram'.\nD. He wrote the book 'Political Future of India'.",
      options: [
        { id: 1, textMr: "केवळ 'अ' आणि 'ब'", textEn: "Only 'A' and 'B'" },
        { id: 2, textMr: "केवळ 'क'", textEn: "Only 'C'" },
        { id: 3, textMr: "केवळ 'क' आणि 'ड'", textEn: "Only 'C' and 'D'" },
        { id: 4, textMr: "केवळ 'ब'", textEn: "Only 'B'" }
      ],
      correctAnswer: 2,
      subject: "History",
      difficulty: "Medium"
    },
    {
      id: 9,
      questionMr: "1919 च्या कायद्यातील त्रुटींची चौकशी करण्यासाठी कोणती कमिटी नियुक्त केली होती ?\nअ. मुडीमन कमिटी\nब. सायमन कमिटी\nक. लॉर्ड मेकॉले कमिटी\nड. हंटर कमिटी",
      questionEn: "Which Committee was appointed for inquiry into the defects of the Act of 1919?\na. Mudiman Committee\nb. Simon Committee\nc. Lord Macaulay Committee\nd. Hunter Committee",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only a" },
        { id: 2, textMr: "फक्त ब", textEn: "Only b" },
        { id: 3, textMr: "फक्त ब आणि क", textEn: "Only b and c" },
        { id: 4, textMr: "फक्त क आणि ड", textEn: "Only c and d" }
      ],
      correctAnswer: 1,
      subject: "History",
      difficulty: "Medium"
    },
    {
      id: 10,
      questionMr: "लॉर्ड हार्डिंग (1844 - 48) यांच्या काळात कोणते पहिले युद्ध झाले ?",
      questionEn: "Which was the first war fought during the time of Lord Hardinge (1844-48)?",
      options: [
        { id: 1, textMr: "इंग्रज - मराठा युद्ध", textEn: "Anglo - Maratha War" },
        { id: 2, textMr: "इंग्रज - शिख युद्ध", textEn: "Anglo - Sikh War" },
        { id: 3, textMr: "इंग्रज - अफगाण युद्ध", textEn: "Anglo - Afghan War" },
        { id: 4, textMr: "इंग्रज - मुघल युद्ध", textEn: "Anglo - Mughal War" }
      ],
      correctAnswer: 2,
      subject: "History",
      difficulty: "Easy"
    },

    // Q11-12: Current Affairs & Science
    {
      id: 11,
      questionMr: "भारतामध्ये प्रथम क्लोन (कृतक) पद्धतीने जन्मलेले गिर गाईच्या वासराचे नाव होते.",
      questionEn: "India's first cloned cow calf of the Gir breed was named as",
      options: [
        { id: 1, textMr: "कपीला", textEn: "Kapila" },
        { id: 2, textMr: "सरस्वती", textEn: "Saraswati" },
        { id: 3, textMr: "लूनी", textEn: "Luni" },
        { id: 4, textMr: "गंगा", textEn: "Ganga" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 12,
      questionMr: "संयुक्त राष्ट्रसंघाच्या जागतिक कार्यसूची आराखडा 2015 नुसार शाश्वत विकासाची किती उद्दिष्टे निश्चित केली आहेत ?",
      questionEn: "As per UN World Agenda 2015, how many sustainable development goals are identified?",
      options: [
        { id: 1, textMr: "17", textEn: "17" },
        { id: 2, textMr: "15", textEn: "15" },
        { id: 3, textMr: "20", textEn: "20" },
        { id: 4, textMr: "10", textEn: "10" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },

    // Q13-20: Geography & Current Affairs
    {
      id: 13,
      questionMr: "योग्य जोड्या जुळवा.\nखनिजे - उत्खनन क्षेत्र\nअ. मँगनिज - i. सुरजागड\nब. लोहखनिज - ii. जानोली\nक. बॉक्साईट - iii. चिखला\nड. क्रोमाईट - iv. उगिरी",
      questionEn: "Match the following.\nMinerals - Mining Area\na. Manganese - i. Surjagad\nb. Iron ore - ii. Janoli\nc. Bauxite - iii. Chikhala\nd. Chromite - iv. Udgiri",
      options: [
        { id: 1, textMr: "अ-iii, ब-iv, क-i, ड-ii", textEn: "a-iii, b-iv, c-i, d-ii" },
        { id: 2, textMr: "अ-ii, ब-iv, क-iii, ड-i", textEn: "a-ii, b-iv, c-iii, d-i" },
        { id: 3, textMr: "अ-iii, ब-i, क-iv, ड-ii", textEn: "a-iii, b-i, c-iv, d-ii" },
        { id: 4, textMr: "अ-i, ब-ii, क-iii, ड-iv", textEn: "a-i, b-ii, c-iii, d-iv" }
      ],
      correctAnswer: 2,
      subject: "Geography",
      difficulty: "Medium"
    },
    {
      id: 14,
      questionMr: "खालीलपैकी कोणते प्रधानमंत्री मत्स्य संपदा योजना, 2025 चे उद्दिष्ट नाही ?\nअ. मासेमाराची सामाजिक, भौतिक व आर्थिक सुरक्षा.\nब. मासेमाराचे उत्पन्न चारपटीने वाढवणे.\nक. शाश्वत पद्धतीने मत्स्य व्यवसायाच्या क्षमतेचा वापर.\nड. मासे उत्पादन आणि उत्पादकता वाढवणे.",
      questionEn: "Which of the following is not an objective of Pradhan Mantri Matsya Sampada Yojana, 2025?\nA. Social, Physical and Economic Security of Fisherman.\nB. Fourfold increase in the Fisherman's income.\nC. Harnessing of fisheries potential in sustainable manner.\nD. Enhancing fish production and productivity.",
      options: [
        { id: 1, textMr: "सर्वच प्रमुख उद्दिष्टे आहेत", textEn: "All are the major objectives" },
        { id: 2, textMr: "फक्त अ, क आणि ड उद्दिष्ट आहेत, ब उद्दिष्ट नाही", textEn: "Only A, C and D are the objectives, B is not in objectives" },
        { id: 3, textMr: "फक्त अ आणि ब उद्दिष्टांत नाहीत", textEn: "Only A and B are not in objectives" },
        { id: 4, textMr: "फक्त क आणि ड उद्दिष्टांत नाहीत", textEn: "Only C and D are not in objectives" }
      ],
      correctAnswer: 2,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 15,
      questionMr: "यमुना नदीच्या उपनदयांना पूर्व ते पश्चिम अशा क्रमात मांडा.\nनद्या - सिंध, चंबळ, बेटवा, केन",
      questionEn: "Arrange these tributaries of Yamuna river from East to West direction.\nRivers - Sindh, Chambal, Betwa, Ken",
      options: [
        { id: 1, textMr: "सिंध, चंबळ, केन, बेटवा", textEn: "Sindh, Chambal, Ken, Betwa" },
        { id: 2, textMr: "केन, बेटवा, सिंध, चंबळ", textEn: "Ken, Betwa, Sindh, Chambal" },
        { id: 3, textMr: "केन, सिंध, बेटवा, चंबळ", textEn: "Ken, Sindh, Betwa, Chambal" },
        { id: 4, textMr: "केन, चंबळ, बेटवा, सिंध", textEn: "Ken, Chambal, Betwa, Sindh" }
      ],
      correctAnswer: 2,
      subject: "Geography",
      difficulty: "Hard"
    },
    {
      id: 16,
      questionMr: "महाराष्ट्र इलेक्ट्रीक वाहन धोरण-2025 नुसार महाराष्ट्रातील महामार्गांवर किती अंतरावर इलेक्ट्रीक वाहनांसाठी चार्जिंग स्टेशन्स बसवले जातील ?",
      questionEn: "At what distance along highways in Maharashtra will charging stations for electric vehicles be installed as per Maharashtra Electric Vehicle Policy-2025?",
      options: [
        { id: 1, textMr: "25 कि.मी.", textEn: "25 km" },
        { id: 2, textMr: "40 कि.मी.", textEn: "40 km" },
        { id: 3, textMr: "50 कि.मी.", textEn: "50 km" },
        { id: 4, textMr: "100 कि.मी.", textEn: "100 km" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 17,
      questionMr: "कोपेन यांनी केलेल्या हवामान वर्गीकरण विभागानुसार भारताच्या पश्चिम किनारी प्रदेशात कोणत्या प्रकारचे हवामान आढळते ? (मुंबईच्या दक्षिणेकडे)",
      questionEn: "According to Koppen's classification of the climatic regions, which type of climate is found in the western coastal region of India? (South of Mumbai).",
      options: [
        { id: 1, textMr: "Aw (उष्णकटिबंधीय सव्हाना प्रकार)", textEn: "Aw (Tropical Savanah type)" },
        { id: 2, textMr: "As (कोरड्या उन्हाळ्यासह मान्सूनचा प्रकार)", textEn: "As (Monsoon type with dry summer)" },
        { id: 3, textMr: "Amw (कमी कोरड्या हिवाळ्यासह मान्सून प्रकार)", textEn: "Amw (Monsoon type with short dry winter)" },
        { id: 4, textMr: "BShw (अर्ध-शुष्क स्टेपी प्रकार)", textEn: "BShw (Semi-arid Steppe type)" }
      ],
      correctAnswer: 3,
      subject: "Geography",
      difficulty: "Medium"
    },
    {
      id: 18,
      questionMr: "खालील विधानापैकी चुकीचे विधान कोणते आहे ?\nअ. उत्तराखंड, उत्तर प्रदेश, बिहार, पश्चिम बंगाल आणि मणिपुर ही भारतातील राज्ये नेपाळी सीमेला लागून आहेत.\nब. नेपाळ हा एक भूपरिवेष्टित देश आहे, जो चीन आणि भारत या दोन महाकाय देशामध्ये वसलेला आहे.\nक. भूतान हा देश नेपाळ या देशाचा शेजारी आहे.",
      questionEn: "Which of the following statement/s is/are incorrect?\na. Uttarakhand, Uttar Pradesh, Bihar, West Bengal and Manipur States of India shares a border with Nepal.\nb. Nepal is a landlocked country which is situated between two giant countries i.e. China and India.\nc. Bhutan is a neighboring country of Nepal.",
      options: [
        { id: 1, textMr: "अ आणि ब", textEn: "a and b" },
        { id: 2, textMr: "ब आणि क", textEn: "b and c" },
        { id: 3, textMr: "क आणि अ", textEn: "c and a" },
        { id: 4, textMr: "फक्त क", textEn: "Only c" }
      ],
      correctAnswer: 3,
      subject: "Geography",
      difficulty: "Medium"
    },
    {
      id: 19,
      questionMr: "थंड हवेचे ठिकाण आणि जिल्हा या संदर्भात खालीलपैकी चुकीचे विधान कोणते ?",
      questionEn: "Which of the following is a wrong statement regarding the hill station and district?",
      options: [
        { id: 1, textMr: "पाल-जळगाव", textEn: "Pal-Jalgaon" },
        { id: 2, textMr: "तोरणमाळ-धुळे", textEn: "Toranmal-Dhule" },
        { id: 3, textMr: "महाबळेश्वर-सातारा", textEn: "Mahabaleshwar-Satara" },
        { id: 4, textMr: "लोणावळा-पुणे", textEn: "Lonavala-Pune" }
      ],
      correctAnswer: 1,
      subject: "Geography",
      difficulty: "Easy"
    },
    {
      id: 20,
      questionMr: "खालील विधानांमधून चुकीचे विधान ओळखा.\n(1) वर्धा व वैनगंगा या नद्यांचा संगम चंद्रपूर च्या नैऋत्येस आहे.\n(2) कान्हा, पेंच, बाग या वैनगंगा नदीच्या उपनद्या आहेत.\n(3) वैनगंगा नदीच्या डाव्या तीरावर पूस, आरणा, वाघाडी आणि खुळी या उपनद्या येऊन मिळतात.\n(4) तावरजा, तोरणा, मन्याड, गिरणा इत्यादी मांजरा नदीच्या उपनद्या गोदावरीस येऊन मिळतात.",
      questionEn: "Identify the incorrect statement from the following statements.\n(1) The confluence of the rivers Wardha and Wainganga occurs southwest of Chandrapur.\n(2) Kanha, Pench, Bag are tributaries of the Wainganga river.\n(3) Tributaries like Poos, Arana, Waghadi and Khuli joins on the left bank of the Wainganga river.\n(4) The tributaries of Manjara river i.e. Tavarja, Torna, Manyad, Girna etc. joins the Godavari.",
      options: [
        { id: 1, textMr: "(1)", textEn: "(1)" },
        { id: 2, textMr: "(2)", textEn: "(2)" },
        { id: 3, textMr: "(3)", textEn: "(3)" },
        { id: 4, textMr: "(4)", textEn: "(4)" }
      ],
      correctAnswer: 4,
      subject: "Geography",
      difficulty: "Hard"
    },

    // Q21-32: Economics & Current Affairs
    {
      id: 21,
      questionMr: "नीती आयोग स्थापना या दिवशी झाली.",
      questionEn: "NITI Aayog was established on",
      options: [
        { id: 1, textMr: "1 जानेवारी 2015", textEn: "1st January 2015" },
        { id: 2, textMr: "15 ऑगस्ट 2014", textEn: "15th August 2014" },
        { id: 3, textMr: "26 जानेवारी 2015", textEn: "26th January 2015" },
        { id: 4, textMr: "1 एप्रिल 2014", textEn: "1st April 2014" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 22,
      questionMr: "दारिद्रय रेषेच्या व्याख्यांचे स्पष्टीकरण कोणत्या समितीने केले ?\nअ. तेंडूलकर समिती\nब. रंगराजन समिती\nक. विजय केळकर समिती\nड. आर. एन. मल्होत्रा समिती",
      questionEn: "Which Committee/s explained the definition of poverty line ?\na. Tendulkar Committee\nb. Rangarajan Committee\nc. Vijay Kelkar Committee\nd. R. N. Malhotra Committee",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only a" },
        { id: 2, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 3, textMr: "फक्त क", textEn: "Only c" },
        { id: 4, textMr: "फक्त ड", textEn: "Only d" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 23,
      questionMr: "भारताच्या औद्योगिक धोरणाबाबत पुढीलपैकी चुकीचे विधान कोणते ?\nअ. 1948 च्या औद्योगिक धोरणाने भारतासाठी मिश्र अर्थव्यवस्थेच्या स्थापनेचे उद्दिष्ट स्पष्ट केले.\nब. 1948 च्या औद्योगिक धोरणापेक्षा 1956 च्या औद्योगिक धोरणाने सार्वजनिक क्षेत्रातील उद्योगांना व त्यांच्या विकासाला अधिक महत्व दिल्याचे दिसून येते.\nक. 1991 च्या धोरणानुसार सार्वजनिक क्षेत्रासाठी फक्त 17 उद्योग राखून ठेवले.",
      questionEn: "Which of the following statement regarding India's Industrial Policy is incorrect?\nA. The Industrial Policy of 1948 set out the objective of establishing a mixed economy for India.\nB. It is seen that the 1956 Industrial Policy gave more importance to public sector industries and its development than the 1948 Industrial Policy.\nC. According to the 1991 policy, only 17 industries were reserved for the public sector.",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only A" },
        { id: 2, textMr: "अ आणि ब", textEn: "A and B" },
        { id: 3, textMr: "फक्त क", textEn: "Only C" },
        { id: 4, textMr: "वरील सर्व", textEn: "All of the above" }
      ],
      correctAnswer: 3,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 24,
      questionMr: "राष्ट्रीय कृषी आणि ग्रामीण विकास बँकेची (नाबार्ड) स्थापना कधी झाली ?",
      questionEn: "When was the National Bank for Agriculture and Rural Development (NABARD) established?",
      options: [
        { id: 1, textMr: "1 एप्रिल 1935", textEn: "1 April 1935" },
        { id: 2, textMr: "12 जुलै 1982", textEn: "12 July 1982" },
        { id: 3, textMr: "2 ऑक्टोबर 1982", textEn: "2 October 1982" },
        { id: 4, textMr: "1 मे 1960", textEn: "1 May 1960" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Easy"
    },
    {
      id: 25,
      questionMr: "आर. बी. आय. च्या कोणत्या कायद्यानुसार शेड्युल्ड बँक आणि नॉन शेड्युल्ड बँक असे वर्गीकरण केले जाते ?",
      questionEn: "Which RBI Act classifies the Scheduled Bank and Non Scheduled Bank ?",
      options: [
        { id: 1, textMr: "आर. बी. आय. अॅक्ट 1930", textEn: "RBI Act 1930" },
        { id: 2, textMr: "आर. बी. आय. अॅक्ट 1934", textEn: "RBI Act 1934" },
        { id: 3, textMr: "आर. बी. आय. अॅक्ट 1956", textEn: "RBI Act 1956" },
        { id: 4, textMr: "बँकींग नियमन कायदा 1949", textEn: "Banking Regulation Act 1949" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 26,
      questionMr: "लोकसंख्या संक्रमण सिद्धांतातील तिसरा टप्पा कोणता ?\nअ. जन्मदर आणि मृत्यूदर दोन्ही जास्त\nब. लोकसंख्येची जलदवाढ\nक. मृत्यूदरात लक्षणीय वाढ\nड. जन्मदरात लक्षणीय घट",
      questionEn: "Which is the third stage in the theory of demographic transition?\na. Both birth rate and death rate remain high\nb. Rapid growth of population\nc. Death rate increases significantly\nd. Birth rate declines significantly",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only a" },
        { id: 2, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 3, textMr: "फक्त क", textEn: "Only c" },
        { id: 4, textMr: "फक्त ड", textEn: "Only d" }
      ],
      correctAnswer: 4,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 27,
      questionMr: "खालीलपैकी कोणता पर्याय दिनांक 14-08-2018 पासूनच्या विस्तारित प्रधानमंत्री जनधन योजनेतील तीन प्रमुख सुधारणा योग्यरीत्या दर्शवतो ?",
      questionEn: "Which of the following combinations correctly reflects the three key enhancements under the extended Pradhan Mantri JanDhan Yojana (PMJDY) from 14-08-2018.",
      options: [
        { id: 1, textMr: "ओव्हरड्राफ्ट (OD) मर्यादा वाढवली, विमा संरक्षण कमी केले, वयोमर्यादा अपरिवर्तित ठेवली", textEn: "Overdraft (OD) limit raised, insurance cover reduced, age limit unchanged" },
        { id: 2, textMr: "ओव्हरड्राफ्ट (OD) मर्यादा कमी केली, विमा संरक्षण वाढवले, अटी जोडल्या", textEn: "Overdraft (OD) limit lowered, insurance cover raised, conditions added" },
        { id: 3, textMr: "ओव्हरड्राफ्ट (OD) मर्यादा वाढवली, विमा संरक्षण वाढवले, वयोमर्यादा वाढवली", textEn: "Overdraft (OD) limit raised, insurance cover raised, age limit raised" },
        { id: 4, textMr: "ओव्हरड्राफ्ट (OD) मर्यादा वाढवली, विमा संरक्षण अपरिवर्तित ठेवले, अटी जोडल्या", textEn: "Overdraft (OD) limit raised, insurance cover unchanged, conditions added" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 28,
      questionMr: "1991 मध्ये स्थापन झालेली एम. नरसिम्हम् समिती खालीलपैकी कशाशी संबंधित आहे ?",
      questionEn: "M. Narasimham Committee formed in 1991 is associated with which of the following?",
      options: [
        { id: 1, textMr: "वस्तु बाजारातील सुधारणा", textEn: "Reforms in commodity market" },
        { id: 2, textMr: "रुपयाची परिवर्तनीयता", textEn: "Convertibility of rupee" },
        { id: 3, textMr: "औद्योगिक आजारपण", textEn: "Industrial sickness" },
        { id: 4, textMr: "वित्त विषयक सुधारणा", textEn: "Financial sector reforms" }
      ],
      correctAnswer: 4,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 29,
      questionMr: "सरकारने मे 2016 मध्ये राजकोषीय जबाबदारी आणि अर्थसंकल्प व्यवस्थापन (FRBM) कायद्याचा आढावा घेण्यासाठी यांच्या अध्यक्षतेखाली पाच सदस्यांची समिती नियुक्त केली.",
      questionEn: "The Government appointed a five member Committee headed by _____ in May 2016 to review the Fiscal Responsibility and Budget Management (FRBM) Act.",
      options: [
        { id: 1, textMr: "एल. के. झा", textEn: "L. K. Jha" },
        { id: 2, textMr: "एन.के. सिंग", textEn: "N. K. Singh" },
        { id: 3, textMr: "राजा चेलया", textEn: "Raja Chelliah" },
        { id: 4, textMr: "एम. नरसिम्हम्", textEn: "M. Narasimham" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 30,
      questionMr: "राष्ट्रीय अन्न सुरक्षा अभियान (NPSM) _____ पंचवार्षिक योजनेत तयार करण्यात आले.",
      questionEn: "National Food Security Mission (NPSM) formulated in the _____ five year plan.",
      options: [
        { id: 1, textMr: "नवव्या", textEn: "Ninth" },
        { id: 2, textMr: "दहाव्या", textEn: "Tenth" },
        { id: 3, textMr: "अकराव्या", textEn: "Eleventh" },
        { id: 4, textMr: "बाराव्या", textEn: "Twelfth" }
      ],
      correctAnswer: 3,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 31,
      questionMr: "पुढीलपैकी योग्य विधान ओळखा.\nअ. राष्ट्रीय उत्पन्न, उत्पादन आणि रोजगार पातळी यावरील प्रतिकूल परिणाम टाळण्यासाठी सरकार ज्या धोरणानुसार आपल्या खर्चविषयक आणि महसूल विषयक कार्यक्रमाची आखणी व अंमलबजावणी करते त्या धोरणास चलन विषयक धोरण म्हणतात.\nब. अर्थव्यवस्थेचे कार्य सुरळीतपणे चालण्याच्या दृष्टीने राजकोषीय धोरणाला 1929-33 च्या महामंदी नंतरच्या काळात अधिक महत्व प्राप्त झाले. त्यामध्ये जे. एम. केन्स यांचे योगदान मोठे आहे.",
      questionEn: "Identify the correct statement/s from the following.\nA. The policy according to which the government plans and implements its expenditure and revenue programs to avoid adverse effects on national income, production and employment levels is called monetary policy.\nB. Fiscal policy gained more importance in the post Great Depression period of 1929-33 in terms of smooth functioning of the economy. J. M. Keynes contribution in this regard is significant.",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only A" },
        { id: 2, textMr: "फक्त ब", textEn: "Only B" },
        { id: 3, textMr: "दोन्ही योग्य", textEn: "Both are correct" },
        { id: 4, textMr: "दोन्ही अयोग्य", textEn: "Both are incorrect" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Hard"
    },
    {
      id: 32,
      questionMr: "पुढीलपैकी बरोबर जोडी कोणती ते शोधा ?\n(1) चौदावा वित्त आयोग - वाय. व्ही. रेड्डी\n(2) दहावी पंचवार्षिक योजना - 2003-2008\n(3) सीमा शुल्कातील घट - वित्तीय क्षेत्रातील सुधारणा\n(4) 2022-23 मधील केंद्र सरकारची वित्तीय तूट - स्थूल देशांतर्गत उत्पादनाच्या 5.8%",
      questionEn: "Find out a correct match from the following :\n(1) Fourteenth finance commission - Y.V. Reddy\n(2) Tenth five year plan - 2003-2008\n(3) Lowering of customs duties - Financial sector reforms\n(4) Fiscal deficit of Central Government for 2022-23 - 5.8% of GDP",
      options: [
        { id: 1, textMr: "(1)", textEn: "(1)" },
        { id: 2, textMr: "(2)", textEn: "(2)" },
        { id: 3, textMr: "(3)", textEn: "(3)" },
        { id: 4, textMr: "(4)", textEn: "(4)" }
      ],
      correctAnswer: 4,
      subject: "Economics",
      difficulty: "Hard"
    },

    // Q33-46: Economics & Current Affairs
    {
      id: 33,
      questionMr: "राष्ट्रीय लोकसंख्या धोरण 2000 च्या उद्दिष्टात समाविष्ट आहे\nअ. स्थूल प्रजनन दर घटविणे\nब. 2045 पर्यंत लोकसंख्या स्थिर करणे\nक. स्त्री-पुरुष (लिंगभाव) समानता आणणे\nड. 2045 पर्यंत 100% नागरीकरण साध्य करणे",
      questionEn: "The objectives of National Population Policy 2000 includes\na. To reduce total fertility rate\nb. To stabilize population by 2045\nc. To bring gender equality\nd. To attain 100% urbanization by 2045",
      options: [
        { id: 1, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 2, textMr: "फक्त ब आणि ड", textEn: "Only b and d" },
        { id: 3, textMr: "फक्त अ आणि क", textEn: "Only a and c" },
        { id: 4, textMr: "वरीलपैकी सर्व", textEn: "All of the above" }
      ],
      correctAnswer: 3,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 34,
      questionMr: "सार्वजनिक कर्जाच्या स्थिरतेसाठी सामान्यतः स्वीकृत निकष हे आहेत.\nअ. विशिष्ट कालावधीत कर्ज शून्य असावे.\nब. भविष्यातील कर्ज - GDP गुणोत्तर आजच्या कर्ज : GDP गुणोत्तराच्या विशिष्ट भागापर्यंत कमी केले पाहिजे.\nक. भविष्यासाठी कर्ज - GDP गुणोत्तर आजच्या गुणोत्तरावर निश्चित केले जाऊ शकते.",
      questionEn: "The generally accepted criteria for public debt sustainability are\na. Debt should be nil during specified period.\nb. Future debt-GDP ratio should be reduced to a certain fraction of today's debt-GDP ratio.\nc. The debt-GDP ratio for the future can be fixed at today's ratio.",
      options: [
        { id: 1, textMr: "अ आणि ब", textEn: "a and b" },
        { id: 2, textMr: "ब आणि क", textEn: "b and c" },
        { id: 3, textMr: "अ आणि क", textEn: "a and c" },
        { id: 4, textMr: "अ, ब आणि क", textEn: "a, b and c" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Hard"
    },
    {
      id: 35,
      questionMr: "अन्नधान्याचे बफर स्टॉक करिता असतात.\nअ. किंमतीतील चढ-उतार मर्यादीत करण्यासाठी\nब. अन्नधान्य निर्यात\nक. बियाणे पुरवठा\nड. खुल्या बाजारात विकण्यासाठी",
      questionEn: "The buffer stock of foodgrains are for\na. Moderating price fluctuations\nb. Export of foodgrains\nc. Seed supply\nd. Sale in open market",
      options: [
        { id: 1, textMr: "अ", textEn: "a" },
        { id: 2, textMr: "अ आणि ड", textEn: "a and d" },
        { id: 3, textMr: "ब", textEn: "b" },
        { id: 4, textMr: "क", textEn: "c" }
      ],
      correctAnswer: 2,
      subject: "Economics",
      difficulty: "Medium"
    },
    {
      id: 36,
      questionMr: "कोणत्या शहरात 11 वी एसिआन संरक्षण मंत्र्यांची बैठक प्लस पार पडली ?",
      questionEn: "In which city the 11th ASEAN Defence Minister's Meeting-Plus was held?",
      options: [
        { id: 1, textMr: "बँकॉक", textEn: "Bangkok" },
        { id: 2, textMr: "बर्मा", textEn: "Burma" },
        { id: 3, textMr: "सिंगापूर", textEn: "Singapore" },
        { id: 4, textMr: "व्हिएनतियान", textEn: "Vientiane" }
      ],
      correctAnswer: 4,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 37,
      questionMr: "अजिंठा-वेरूळ चित्रपट महोत्सवात पद्मपाणी जीवन गौरव पुरस्काराने खालीलपैकी कोणाला सन्मानित करण्यात आले ?",
      questionEn: "Who among the following was honoured with Padmapani Lifetime Achievement Award at Ajanta-Ellora Film Festival?",
      options: [
        { id: 1, textMr: "महेश कोठारे", textEn: "Mahesh Kothare" },
        { id: 2, textMr: "अशोक सराफ", textEn: "Ashok Saraf" },
        { id: 3, textMr: "सई परांजपे", textEn: "Sai Paranjape" },
        { id: 4, textMr: "सचिन पिळगांवकर", textEn: "Sachin Pilgaonkar" }
      ],
      correctAnswer: 2,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 38,
      questionMr: "1985 मध्ये विद्यापिठाच्या स्थापनेपासून इंदिरा गांधी राष्ट्रीय मुक्त विद्यापिठाच्या पहिल्या महिला कुलगुरु म्हणून कोणाची नियुक्ती करण्यात आली आहे ?",
      questionEn: "Who has been appointed as the first woman Vice Chancellor of Indira Gandhi National Open University since the university's founding in 1985?",
      options: [
        { id: 1, textMr: "प्रा. उमा कांजीलाल", textEn: "Prof. Uma Kanjilal" },
        { id: 2, textMr: "प्रा. उज्ज्वला चक्रदेव", textEn: "Prof. Ujwala Chakradeo" },
        { id: 3, textMr: "डॉ. सुजाता शाही", textEn: "Dr. Sujata Shahi" },
        { id: 4, textMr: "प्रा. संगिता शुक्ला", textEn: "Prof. Sangeeta Shukla" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 39,
      questionMr: "मुख्यमंत्री माझी लाडकी बहीण योजनेत लाभार्थीसाठी वार्षिक उत्पन्न मर्यादा किती निर्धारित केली आहे ?",
      questionEn: "What is the annual income limit set for the beneficiary of the Chief Minister's Majhi-Ladki Bahin Yojana?",
      options: [
        { id: 1, textMr: "2.50 लाख पेक्षा कमी", textEn: "Less than 2.50 lakhs" },
        { id: 2, textMr: "4.50 लाख पेक्षा कमी", textEn: "Less than 4.50 lakhs" },
        { id: 3, textMr: "1.50 लाख पेक्षा कमी", textEn: "Less than 1.50 lakhs" },
        { id: 4, textMr: "8.50 लाख पेक्षा कमी", textEn: "Less than 8.50 lakhs" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 40,
      questionMr: "सर्वोच्च न्यायालयाने 12 सप्टेंबर 2025 मध्ये घर खरेदी करणाऱ्यांच्या हिताचे रक्षण करण्याच्या उद्देशाने महत्त्वपूर्ण निर्णय देताना 'आवासाचा अधिकाराला' संविधानाच्या कुठल्या अनुच्छेदानुसार मुलभूत अधिकार म्हणून घोषित केले आहे ?",
      questionEn: "The Supreme Court, while giving a landmark decision on September 12, 2025, aimed at protecting the interests of home buyers, declared the 'Right to Housing' a fundamental right under which Article of the Constitution?",
      options: [
        { id: 1, textMr: "अनुच्छेद 19", textEn: "Article 19" },
        { id: 2, textMr: "अनुच्छेद 21", textEn: "Article 21" },
        { id: 3, textMr: "अनुच्छेद 20", textEn: "Article 20" },
        { id: 4, textMr: "अनुच्छेद 32", textEn: "Article 32" }
      ],
      correctAnswer: 2,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 41,
      questionMr: "राष्ट्रीय ई-गव्हर्नन्स 2025 साठी महाराष्ट्रातील कुठल्या ग्राम पंचायतीला सुवर्ण पुरस्कार देण्यात आला ?",
      questionEn: "Which Gram Panchayat in Maharashtra was awarded the Gold Award for National E-Governance 2025 ?",
      options: [
        { id: 1, textMr: "ग्राम पंचायत रोहिणी", textEn: "Gram Panchayat Rohini" },
        { id: 2, textMr: "ग्राम पंचायत कवठे महापिर", textEn: "Gram Panchayat Kavathe Mahapir" },
        { id: 3, textMr: "ग्राम पंचायत हिवरे बाजार", textEn: "Gram Panchayat Hiware Bazar" },
        { id: 4, textMr: "ग्राम पंचायत रायगड सिद्धी", textEn: "Gram Panchayat Raigad Siddhi" }
      ],
      correctAnswer: 2,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 42,
      questionMr: "निवडणूक प्रक्रिया सुलभ करण्यासाठी भारतीय निवडणूक आयोगाद्वारे खालीलपैकी कोणते एक एकीकृत डिजीटल प्लॅटफॉर्म आहे ?",
      questionEn: "Which of the following is a unified digital platform by the Election Commission of India to simplify the electoral processes?",
      options: [
        { id: 1, textMr: "इलेक्ट अॅप", textEn: "ELECT APP" },
        { id: 2, textMr: "ई.सी.आय. नेट", textEn: "ECI NET" },
        { id: 3, textMr: "डी.आय.जी.ई.एल.सी.", textEn: "DIGELC" },
        { id: 4, textMr: "ई.सी.आय. ईझी", textEn: "ECI EASY" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 43,
      questionMr: "राष्ट्रीय प्रगतीतील महत्त्वपूर्ण योगदानासाठी 43 व्या लोकमान्य टिळक राष्ट्रीय पुरस्काराने कोणाला सन्मानित करण्यात आले ?",
      questionEn: "Who was honoured with the 43rd Lokmanya Tilak National Award for significant contribution to National Progress?",
      options: [
        { id: 1, textMr: "श्री. देवेंद्र फडणवीस", textEn: "Shri. Devendra Fadnavis" },
        { id: 2, textMr: "श्री. एकनाथ शिंदे", textEn: "Shri. Eknath Shinde" },
        { id: 3, textMr: "श्री. नितीन गडकरी", textEn: "Shri. Nitin Gadkari" },
        { id: 4, textMr: "श्री. अजित पवार", textEn: "Shri. Ajit Pawar" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 44,
      questionMr: "2025 च्या ड्युरँड कपमध्ये कोणता संघ उपविजेता ठरला ?",
      questionEn: "Which team was the runner-up of the Durand Cup 2025?",
      options: [
        { id: 1, textMr: "नॉर्थ ईस्ट युनायटेड फुटबॉल क्लब", textEn: "North East United Football Club" },
        { id: 2, textMr: "डायमंड हार्बर फुटबॉल क्लब", textEn: "Diamond Harbour Football Club" },
        { id: 3, textMr: "मोहन बागान फुटबॉल क्लब", textEn: "Mohan Bagan Football Club" },
        { id: 4, textMr: "केरला ब्लास्टर्स फुटबॉल क्लब", textEn: "Kerala Blasters Football Club" }
      ],
      correctAnswer: 3,
      subject: "Sports",
      difficulty: "Easy"
    },
    {
      id: 45,
      questionMr: "पीएम धन-धान्य कृषी योजना (PMDDKY) बाबत खालीलपैकी योग्य कथन/ने ओळखा.\nअ. केंद्रीय मंत्रिमंडळाने 16 जुलै 2025 रोजी PMDDKY योजनेला मंजुरी दिली.\nब. ही योजना 200 कृषी जिल्ह्यांमध्ये विकासाला चालना देण्यासाठी डिझाईन केलेली आहे.",
      questionEn: "Identify the correct statement/s from the following about - PM Dhan-Dhanya Krishi Yojana (PMDDKY).\nA. On 16th July 2025, the Union Cabinet approved the PMDDKY.\nB. This scheme is designed to catalyse growth in 200 agri-districts.",
      options: [
        { id: 1, textMr: "अ आणि ब दोन्हीही", textEn: "Both A and B" },
        { id: 2, textMr: "फक्त ब", textEn: "Only B" },
        { id: 3, textMr: "फक्त अ", textEn: "Only A" },
        { id: 4, textMr: "वरीलपैकी नाही", textEn: "None of the above" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 46,
      questionMr: "सामाजिक विकासासाठी दुसरी जागतिक शिखर परिषद 2025 ही 4 ते 6 नोव्हेंबर 2025 दरम्यान _____ येथे झाली.",
      questionEn: "The Second World Summit for Social Development 2025 was held in _____ from 4 to 6 November, 2025.",
      options: [
        { id: 1, textMr: "दोहा, कतार", textEn: "Doha, Qatar" },
        { id: 2, textMr: "जिनेव्हा, स्वित्झरलँड", textEn: "Geneva, Switzerland" },
        { id: 3, textMr: "दिल्ली, भारत", textEn: "Delhi, India" },
        { id: 4, textMr: "कराची, पाकिस्तान", textEn: "Karachi, Pakistan" }
      ],
      correctAnswer: 1,
      subject: "Current Affairs",
      difficulty: "Easy"
    },

    // Q47-61: Current Affairs & Polity
    {
      id: 47,
      questionMr: "खालीलपैकी कोणत्या क्रीडापटूंना 2025 मध्ये पद्मश्री पुरस्काराने सन्मानित करण्यात आले ?\nअ. रवि अश्विन\nब. हरविंदर सिंह\nक. आय. एम. विजयन\nड. पी. आर. श्रीजेश",
      questionEn: "Which of the following sportsmen were honoured with Padma Shri Award in 2025?\nA. Ravi Ashwin\nB. Harvinder Singh\nC. I. M. Vijayan\nD. P. R. Sreejesh",
      options: [
        { id: 1, textMr: "फक्त अ, ब, क", textEn: "Only A, B, C" },
        { id: 2, textMr: "फक्त ब, क, ड", textEn: "Only B, C, D" },
        { id: 3, textMr: "फक्त अ, ब, ड", textEn: "Only A, B, D" },
        { id: 4, textMr: "वरीलपैकी सर्व", textEn: "All of the above" }
      ],
      correctAnswer: 4,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 48,
      questionMr: "देशातील पहिली कृत्रिम बुद्धिमत्ता (ए. आय.) तंत्रज्ञानावर आधारित अंगणवाडी शासनाने नागपूर जिल्ह्यातील _____ गावात सुरू केली आहे.",
      questionEn: "First Artificial Intelligence (AI) technology based Anganwadi of the country has been launched by the Government in _____ village, Nagpur district.",
      options: [
        { id: 1, textMr: "हिंगणा", textEn: "Hingna" },
        { id: 2, textMr: "कळमेश्वर", textEn: "Kalmeshwar" },
        { id: 3, textMr: "वद्धमना", textEn: "Vaddhamana" },
        { id: 4, textMr: "बेलतरोडी", textEn: "Beltarodi" }
      ],
      correctAnswer: 4,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 49,
      questionMr: "हैद्राबाद येथे झालेल्या 72 व्या मिस वर्ल्ड 2025 स्पर्धेतील मिस वर्ल्डचा किताब जिंकणारी ओपल सूचता चुआंगसी कोणत्या देशाची आहे ?",
      questionEn: "Opal Suchata Chuangsri, who won the Miss World Title at the 72nd Miss World 2025 Competition held in Hyderabad, belongs to which country?",
      options: [
        { id: 1, textMr: "मलेशिया", textEn: "Malaysia" },
        { id: 2, textMr: "इंडोनेशिया", textEn: "Indonesia" },
        { id: 3, textMr: "थायलंड", textEn: "Thailand" },
        { id: 4, textMr: "फिलीपीन्स", textEn: "Philippines" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Easy"
    },
    {
      id: 50,
      questionMr: "खालीलपैकी योग्य कथन/ने ओळखा.\nअ. निसार (नासा इस्रो सिंथेटिक एपर्चर रडार) मिशन हा इस्रो आणि नासा यांचा संयुक्त प्रकल्प आहे.\nब. निसार मिशनचे प्राथमिक उद्दिष्ट हे भूमी आणि बर्फाचे विकृतीकरण, भूमी परिसंस्था, महासागरीय प्रदेशांचे अध्ययन करणे हे आहे.",
      questionEn: "Select the correct statement/s from the following.\nA. NISAR (NASA-ISRO Synthetic Aperture Radar) Mission is joint project between ISRO and NASA.\nB. NISAR Mission's primary objectives are to study land and ice deformation, land ecosystems and oceanic regions.",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only A" },
        { id: 2, textMr: "फक्त ब", textEn: "Only B" },
        { id: 3, textMr: "अ व ब दोन्हीही", textEn: "Both A and B" },
        { id: 4, textMr: "वरीलपैकी एकही नाही", textEn: "None of the above" }
      ],
      correctAnswer: 3,
      subject: "Current Affairs",
      difficulty: "Medium"
    },
    {
      id: 51,
      questionMr: "लहान शहराच्या प्रशासनासाठी नगर क्षेत्र समिती स्थापन केली जाते. ती _____ असू शकते.\nअ. पूर्णपणे निवडलेली.\nब. राज्य सरकार द्वारे पूर्णपणे नामनिर्देशित.\nक. अंशतः निवडलेली आणि अंशतः नामनिर्देशित.",
      questionEn: "Town Area Committee is set up for the administration of a small town. It may be _____\nA. Wholly elected.\nB. Wholly nominated by State Government.\nC. Partly elected and partly nominated.",
      options: [
        { id: 1, textMr: "फक्त अ, ब", textEn: "Only A, B" },
        { id: 2, textMr: "फक्त ब, क", textEn: "Only B, C" },
        { id: 3, textMr: "फक्त अ, क", textEn: "Only A, C" },
        { id: 4, textMr: "वरीलपैकी सर्व", textEn: "All of the above" }
      ],
      correctAnswer: 4,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 52,
      questionMr: "सार्वजनिक निवडणुकीनंतरच्या पहिल्या ग्रामसभेचा अध्यक्ष तद्वतच वित्तीय वर्षातील पहिल्या ग्रामसभेचा अध्यक्ष _____ हाच असतो.",
      questionEn: "_____ is the President of the first Gram Sabha after the general election as well as the President of the first Gram Sabha of the financial year.",
      options: [
        { id: 1, textMr: "आमदार", textEn: "MLA" },
        { id: 2, textMr: "खासदार", textEn: "MP" },
        { id: 3, textMr: "सरपंच", textEn: "Sarpanch" },
        { id: 4, textMr: "उपसरपंच", textEn: "Sub-Sarpanch" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Easy"
    },
    {
      id: 53,
      questionMr: "राज्यपालाकडे भारतीय राज्य घटनेतील अनुच्छेद _____ नुसार राज्याची कार्यकारी सत्ता सोपविण्यात आली आहे.",
      questionEn: "The executive power of the State shall be vested in the Governor under Article _____ of the Indian Constitution.",
      options: [
        { id: 1, textMr: "अनुच्छेद 154", textEn: "Article 154" },
        { id: 2, textMr: "अनुच्छेद 152", textEn: "Article 152" },
        { id: 3, textMr: "अनुच्छेद 153", textEn: "Article 153" },
        { id: 4, textMr: "अनुच्छेद 155", textEn: "Article 155" }
      ],
      correctAnswer: 1,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 54,
      questionMr: "खालीलपैकी कोणती जोडी बरोबर जुळत नाही ?\n(1) समानतेचा अधिकार - अनुच्छेद 14 ते 18\n(2) शोषणाविरुद्धचा अधिकार - अनुच्छेद 20 ते 22\n(3) धार्मिक स्वातंत्र्याचा अधिकार - अनुच्छेद 25 ते 28\n(4) सांस्कृतिक आणि शैक्षणिक अधिकार - अनुच्छेद 29 ते 30",
      questionEn: "Which of the following pair is not correctly matched?\n(1) Right to Equality - Article 14 to 18\n(2) Right against Exploitation - Article 20 to 22\n(3) Right to Religious Freedom - Article 25 to 28\n(4) Cultural and Education Rights - Article 29 to 30",
      options: [
        { id: 1, textMr: "(1)", textEn: "(1)" },
        { id: 2, textMr: "(2)", textEn: "(2)" },
        { id: 3, textMr: "(3)", textEn: "(3)" },
        { id: 4, textMr: "(4)", textEn: "(4)" }
      ],
      correctAnswer: 2,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 55,
      questionMr: "पोलिस पाटलांची नेमणूक करण्याचे अधिकार कोणास आहे ?",
      questionEn: "Who has the authority to appoint Police Patil?",
      options: [
        { id: 1, textMr: "तहसीलदार", textEn: "Tahsildar" },
        { id: 2, textMr: "पालकमंत्री", textEn: "Guardian Minister" },
        { id: 3, textMr: "जिल्हाधिकारी", textEn: "Collector" },
        { id: 4, textMr: "उपजिल्हाधिकारी", textEn: "Deputy Collector" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Easy"
    },
    {
      id: 56,
      questionMr: "खालीलपैकी कोणत्या उच्च न्यायालयात सर्वाधिक खंडपीठे आहेत ?",
      questionEn: "Which of the following High Court has the largest number of Benches?",
      options: [
        { id: 1, textMr: "बॉम्बे उच्च न्यायालय", textEn: "Bombay High Court" },
        { id: 2, textMr: "अलाहाबाद उच्च न्यायालय", textEn: "Alahabad High Court" },
        { id: 3, textMr: "राजस्थान उच्च न्यायालय", textEn: "Rajasthan High Court" },
        { id: 4, textMr: "मध्यप्रदेश उच्च न्यायालय", textEn: "Madhya Pradesh High Court" }
      ],
      correctAnswer: 2,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 57,
      questionMr: "कोणत्या परिशिष्टामध्ये भारताच्या अधिकृत भाषांची यादी आहे ?",
      questionEn: "Which Schedule includes the list of the official languages of India?",
      options: [
        { id: 1, textMr: "पाचव्या परिशिष्टामध्ये", textEn: "Fifth Schedule" },
        { id: 2, textMr: "दहाव्या परिशिष्टामध्ये", textEn: "Tenth Schedule" },
        { id: 3, textMr: "आठव्या परिशिष्टामध्ये", textEn: "Eighth Schedule" },
        { id: 4, textMr: "नवव्या परिशिष्टामध्ये", textEn: "Ninth Schedule" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Easy"
    },
    {
      id: 58,
      questionMr: "केंद्र सरकारने 44 व्या घटनादुरुस्तीद्वारा _____ संविधानाच्या तिसऱ्या भागातून म्हणजेच मूलभूत हक्काच्या यादीतून वगळला.",
      questionEn: "The Central Government taken out the _____ from Part III of Constitution i.e. the list of fundamental rights by the 44th Constitutional Amendment.",
      options: [
        { id: 1, textMr: "समतेचा हक्क", textEn: "Right to Equality" },
        { id: 2, textMr: "स्वातंत्र्याचा हक्क", textEn: "Right to Liberty" },
        { id: 3, textMr: "संपत्तीचा हक्क", textEn: "Right to Property" },
        { id: 4, textMr: "धार्मिक स्वातंत्र्याचा हक्क", textEn: "Right to Freedom of Religion" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 59,
      questionMr: "केंद्र व राज्यांच्या समवर्ती सूचीला 'संधिप्रकाश क्षेत्र (Twilight Zone)' असे कोण संबोधतात ?",
      questionEn: "Who described the Concurrent list of the Central and the States as a 'Twilight Zone' ?",
      options: [
        { id: 1, textMr: "लास्की", textEn: "Laski" },
        { id: 2, textMr: "पायली", textEn: "Pyle" },
        { id: 3, textMr: "जेनिंग्ज", textEn: "Jennings" },
        { id: 4, textMr: "ऑस्टिन", textEn: "Austin" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Hard"
    },
    {
      id: 60,
      questionMr: "खालीलपैकी अयोग्य कथन/ने ओळखा.\nअ. एच.व्ही. आर. अय्यंगार हे संविधान सभेचे मुख्य आरेखक होते.\nब. एस.एन. मुखर्जी हे संविधान सभेचे सचिव होते.\nक. प्रेम बिहारी नारायण रायझादा हे भारतीय संविधानाचे सुलेखनकार होते.",
      questionEn: "Select the incorrect statement/s from the following.\nA. H.V.R. Iyengar was the Chief Draftsman of the Constituent Assembly.\nB. S.N. Mukherjee was the Secretary to the Constituent Assembly.\nC. Prem Bihari Narayan Raizada was the Calligrapher of the Indian Constitution.",
      options: [
        { id: 1, textMr: "फक्त अ, ब", textEn: "Only A, B" },
        { id: 2, textMr: "फक्त ब, क", textEn: "Only B, C" },
        { id: 3, textMr: "फक्त अ, क", textEn: "Only A, C" },
        { id: 4, textMr: "वरीलपैकी एकही नाही", textEn: "None of the above" }
      ],
      correctAnswer: 1,
      subject: "Polity",
      difficulty: "Hard"
    },
    {
      id: 61,
      questionMr: "खालीलपैकी योग्य कथन/ने ओळखा (राज्य विधिमंडळ).\nअ. सामान्य विधेयक हे मंत्र्याद्वारे किंवा खाजगी सदस्यांद्वारे मांडले जावू शकते.\nब. धन विधेयक हे मंत्र्याद्वारे किंवा खाजगी सदस्यांद्वारे मांडले जावू शकते.",
      questionEn: "Select the correct statement/s from the following (State Legislature).\nA. Ordinary Bills can be introduced by a minister or by private member.\nB. Money Bills can be introduced by a minister or by private member.",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only A" },
        { id: 2, textMr: "फक्त ब", textEn: "Only B" },
        { id: 3, textMr: "अ व ब दोन्ही", textEn: "Both A and B" },
        { id: 4, textMr: "वरीलपैकी एकही नाही", textEn: "None of the above" }
      ],
      correctAnswer: 1,
      subject: "Polity",
      difficulty: "Medium"
    },

    // Q62-77: Polity & Science
    {
      id: 62,
      questionMr: "बलवंतराय मेहता समितीच्या योग्य शिफारसी ओळखा.\nअ. ग्राम पंचायत प्रत्यक्ष निवडून आलेल्या प्रतिनिधींसह स्थापन करावी.\nब. पंचायत समिती आणि जिल्हा परिषद प्रत्यक्ष निवडून आलेल्या प्रतिनिधींसह स्थापन करावी.\nक. जिल्हाधिकारी जिल्हा परिषदेचे अध्यक्ष असावेत.",
      questionEn: "Select the correct recommendations of the Balwantrai Mehta Committee.\nA. The Village Panchayat should be constituted with directly elected representatives.\nB. Panchayat Samiti and Zilla Parishad should be constituted with directly elected representatives.\nC. The District Collector should be the Chairman of the Zilla Parishad.",
      options: [
        { id: 1, textMr: "फक्त अ, ब", textEn: "Only A, B" },
        { id: 2, textMr: "फक्त ब, क", textEn: "Only B, C" },
        { id: 3, textMr: "फक्त अ, क", textEn: "Only A, C" },
        { id: 4, textMr: "वरीलपैकी सर्व", textEn: "All of the above" }
      ],
      correctAnswer: 1,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 63,
      questionMr: "खालीलपैकी कोणत्या सूचीमध्ये प्रतिबंधात्मक स्थानबद्धतेची तरतुद करण्यात आली आहे ?",
      questionEn: "The provision of preventive detention is found in which of the following lists?",
      options: [
        { id: 1, textMr: "फक्त समवर्ती सूची", textEn: "Concurrent list only" },
        { id: 2, textMr: "फक्त राज्य सूची", textEn: "State list only" },
        { id: 3, textMr: "केंद्र सूची आणि समवर्ती सूची", textEn: "Union list and Concurrent list" },
        { id: 4, textMr: "राज्य सूची आणि समवर्ती सूची", textEn: "State list and Concurrent list" }
      ],
      correctAnswer: 3,
      subject: "Polity",
      difficulty: "Hard"
    },
    {
      id: 64,
      questionMr: "लक्षद्वीप कोणत्या उच्च न्यायालयाच्या कार्यक्षेत्रात येते ?",
      questionEn: "Which High Court has Jurisdiction over Lakshadweep?",
      options: [
        { id: 1, textMr: "कर्नाटक", textEn: "Karnataka" },
        { id: 2, textMr: "मद्रास", textEn: "Madras" },
        { id: 3, textMr: "ओडीसा", textEn: "Odisha" },
        { id: 4, textMr: "केरळ", textEn: "Kerala" }
      ],
      correctAnswer: 4,
      subject: "Polity",
      difficulty: "Easy"
    },
    {
      id: 65,
      questionMr: "खालीलपैकी कोणते विधान सत्य नाही ?\n(1) भारतीय राज्यघटनेच्या अंमलबजावणीची तारीख 26, नोव्हेंबर 1949 आहे.\n(2) 42 व्या घटनादुरुस्तीने 'धर्मनिरपेक्ष' शब्द जोडला गेला.\n(3) 42 वी घटनादुरुस्ती 1976 मध्ये करण्यात आली.\n(4) सामाजिक, आर्थिक आणि राजकीय न्याय या संकल्पना भारतीय राज्यघटनेत सोव्हियेट रशियाची घटनेतून घेण्यात आल्या आहेत.",
      questionEn: "Which of the following statement is not true?\n(1) The date of implementation of the Indian Constitution is November 26, 1949.\n(2) The 'Secular' word was substituted by the 42nd Constitutional Amendment.\n(3) The 42nd Constitutional Amendment was done in 1976.\n(4) Social, Economic and Political Justice has been taken from the Constitution of USSR in the Indian Constitution.",
      options: [
        { id: 1, textMr: "(1)", textEn: "(1)" },
        { id: 2, textMr: "(2)", textEn: "(2)" },
        { id: 3, textMr: "(3)", textEn: "(3)" },
        { id: 4, textMr: "(4)", textEn: "(4)" }
      ],
      correctAnswer: 1,
      subject: "Polity",
      difficulty: "Medium"
    },
    {
      id: 66,
      questionMr: "खालीलपैकी कोणता पर्याय जलविद्युत केंद्राचा संभावित दुष्परिणाम नाही ?",
      questionEn: "Which of the following is not the adverse effect of hydroelectric power plant?",
      options: [
        { id: 1, textMr: "वायू प्रदूषण", textEn: "Air pollution" },
        { id: 2, textMr: "जमिनीची धूप", textEn: "Soil erosion" },
        { id: 3, textMr: "नैसर्गिक प्रवाह बाधित होणे", textEn: "Disruption of natural flow" },
        { id: 4, textMr: "पाण्यातील जलचरांच्या नैसर्गिक जीवनामध्ये बाधा येणे", textEn: "Disruption of natural habitat of aquatic animals" }
      ],
      correctAnswer: 1,
      subject: "Science",
      difficulty: "Easy"
    },
    {
      id: 67,
      questionMr: "एका घरामध्ये एक 100 W क्षमतेचा पंखा दररोज 10 तास चालवला जातो, दोन 50 W क्षमतेचे बल्ब दररोज पाच तास चालवले जातात. जर विजेचा दर प्रति युनिट (KWh) 5 रूपये असेल तर 30 दिवसासाठी महिन्याचे वीजबील किती रूपये येईल ?",
      questionEn: "A house uses 1 fan of 100 W for 10 hours/day, 2 bulbs of 50 W each 5 hours/day. If electricity costs ₹5 per unit (kWh), calculate the monthly electricity bill for 30 days.",
      options: [
        { id: 1, textMr: "150 रूपये", textEn: "₹ 150" },
        { id: 2, textMr: "225 रूपये", textEn: "₹ 225" },
        { id: 3, textMr: "300 रूपये", textEn: "₹ 300" },
        { id: 4, textMr: "375 रूपये", textEn: "₹ 375" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 68,
      questionMr: "खालीलपैकी कोणते किरण चुंबकाच्या सान्निध्यात दिशा बदलत नाहीत ?",
      questionEn: "Which of the following rays will not change direction in presence of magnetic field?",
      options: [
        { id: 1, textMr: "अल्फा किरण", textEn: "Alpha rays" },
        { id: 2, textMr: "बीटा किरण", textEn: "Beta rays" },
        { id: 3, textMr: "गॅमा किरण", textEn: "Gamma rays" },
        { id: 4, textMr: "कॅथोडिक किरण", textEn: "Cathodic rays" }
      ],
      correctAnswer: 3,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 69,
      questionMr: "पितळ हा _____ मिश्रधातू आहे.",
      questionEn: "Brass is an alloy of",
      options: [
        { id: 1, textMr: "तांबे आणि कथील", textEn: "Copper and tin" },
        { id: 2, textMr: "लोह आणि कार्बन", textEn: "Iron and carbon" },
        { id: 3, textMr: "लोह आणि क्रोमियम", textEn: "Iron and chromium" },
        { id: 4, textMr: "तांबे आणि जस्त", textEn: "Copper and zinc" }
      ],
      correctAnswer: 4,
      subject: "Science",
      difficulty: "Easy"
    },
    {
      id: 70,
      questionMr: "मॅलाकाईट हे _____ धातूचे मूळ (ore) आहे.",
      questionEn: "Malachite is ore of",
      options: [
        { id: 1, textMr: "तांबे", textEn: "Copper" },
        { id: 2, textMr: "लोह", textEn: "Iron" },
        { id: 3, textMr: "अॅल्युमिनियम", textEn: "Aluminium" },
        { id: 4, textMr: "गंधक", textEn: "Sulphur" }
      ],
      correctAnswer: 1,
      subject: "Science",
      difficulty: "Easy"
    },
    {
      id: 71,
      questionMr: "कॅल्शियम आणि क्लोरीन _____ बंधाने एकत्र येऊन कॅल्शियम क्लोराईड तयार होते.",
      questionEn: "Calcium and chlorine combine to form calcium chloride by",
      options: [
        { id: 1, textMr: "सहसंयुज बंध", textEn: "Covalent bonding" },
        { id: 2, textMr: "आयनिक बंध", textEn: "Ionic bonding" },
        { id: 3, textMr: "धातू बंध", textEn: "Metallic bonding" },
        { id: 4, textMr: "हायड्रोजन बंध", textEn: "Hydrogen bonding" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 72,
      questionMr: "खालीलपैकी कोणत्या झूईड निडारियामध्ये संरक्षक आच्छादन असते ?",
      questionEn: "Which one of the following zooids in Cnidarians have protective cover?",
      options: [
        { id: 1, textMr: "डॅक्टिलोझॉइड", textEn: "Dactylozooid" },
        { id: 2, textMr: "टेंटाक्युलोझॉइड", textEn: "Tentaculozooid" },
        { id: 3, textMr: "ट्रोफोझॉइड", textEn: "Trophozooid" },
        { id: 4, textMr: "फायलोझॉइड", textEn: "Phyllozooid" }
      ],
      correctAnswer: 4,
      subject: "Science",
      difficulty: "Hard"
    },
    {
      id: 73,
      questionMr: "कांगारु हा पिशवी असलेला सस्तन प्राणी आहे,\nअ. ऑस्ट्रेलीया आणि टास्मानिया च्या गवताळ मैदानात आढळतो.\nब. ते स्थलीय आणि शाकाहारी प्राणी आहेत.\nक. पुढील पाय खूप लांब व शक्तीशाली असतात तर मागील पाय लहान व कमकुवत असतात.\nड. मादीला भ्रुणपिशवी असते तीला मार्सुपिअम म्हणतात.\nवरीलपैकी कोणते विधान/विधाने बरोबर आहे/आहेत ?",
      questionEn: "Kangaroo is a pouched mammal,\na. Found in Australia and Tasmania on grassy plains.\nb. It is terrestrial and herbivorous.\nc. Fore limbs are very long and powerful while hind limbs are very short and weak.\nd. Females have a brood pouch known as Marsupium.\nWhich of the statement/s given above is/are correct ?",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only a" },
        { id: 2, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 3, textMr: "अ, ब आणि क", textEn: "a, b and c" },
        { id: 4, textMr: "अ, ब आणि ड", textEn: "a, b and d" }
      ],
      correctAnswer: 4,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 74,
      questionMr: "घातक सबटर्शियन मलेरिया _____ होतो.",
      questionEn: "Malignant subtertian malaria is caused by",
      options: [
        { id: 1, textMr: "प्लाझमोडियम व्हायवॅक्स", textEn: "Plasmodium vivax" },
        { id: 2, textMr: "प्लाझमोडियम फाल्सीपेरम", textEn: "Plasmodium falciparum" },
        { id: 3, textMr: "प्लाझमोडियम ओव्हेल", textEn: "Plasmodium ovale" },
        { id: 4, textMr: "प्लाझमोडियम मलेरिई", textEn: "Plasmodium malariae" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 75,
      questionMr: "शेंगवर्गीय पिके हवेतील नत्राचा उपयोग खालीलपैकी कोणत्या सूक्ष्म जीवाणूंच्या मदतीने करू शकतात ?\nअ. रायझोबियम\nब. विषाणू\nक. बुरशी\nड. प्रोटोझोआ",
      questionEn: "With the help of which micro-organism leguminous plants absorb nitrogen from air?\na. Rhizobium\nb. Virus\nc. Fungus\nd. Protozoa",
      options: [
        { id: 1, textMr: "फक्त अ", textEn: "Only a" },
        { id: 2, textMr: "फक्त अ आणि ब", textEn: "Only a and b" },
        { id: 3, textMr: "फक्त क", textEn: "Only c" },
        { id: 4, textMr: "फक्त क आणि ड", textEn: "Only c and d" }
      ],
      correctAnswer: 1,
      subject: "Science",
      difficulty: "Easy"
    },
    {
      id: 76,
      questionMr: "भुईमुगावर टिक्का रोग कोणत्या कारक जीवामुळे होतो ?",
      questionEn: "Which is the causal organism of Tikka disease of Groundnut?",
      options: [
        { id: 1, textMr: "पक्सीनिया प्रजाती", textEn: "Puccinia species" },
        { id: 2, textMr: "सरकोस्पोरा परसोनेटा", textEn: "Cercospora personata" },
        { id: 3, textMr: "एस्परजिलस प्रजाती", textEn: "Aspergillus species" },
        { id: 4, textMr: "युस्टीलागो प्रजाती", textEn: "Ustilago species" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Hard"
    },
    {
      id: 77,
      questionMr: "मिराबिलीस जलापा (फोर ओ'क्लॉक) ही वनस्पती _____ कुळातील आहे.",
      questionEn: "Mirabilis jalapa (four o'clock) plant belongs to _____ family.",
      options: [
        { id: 1, textMr: "अकॅन्थेसी", textEn: "Acanthaceae" },
        { id: 2, textMr: "अमारेंथेसी", textEn: "Amaranthaceae" },
        { id: 3, textMr: "सोलानेसी", textEn: "Solanaceae" },
        { id: 4, textMr: "निक्टाजिनेसी", textEn: "Nyctaginaceae" }
      ],
      correctAnswer: 4,
      subject: "Science",
      difficulty: "Hard"
    },

    // Q78-100: Science & Reasoning
    {
      id: 78,
      questionMr: "खालीलपैकी रक्त गोठण्यास प्रतिबंध करणारे नैसर्गिक औषध कोणते ?",
      questionEn: "Which of the following is natural blood anticoagulant medicine ?",
      options: [
        { id: 1, textMr: "हिपॅरीन", textEn: "Heparin" },
        { id: 2, textMr: "सोडियम सायट्रेट", textEn: "Sodium citrate" },
        { id: 3, textMr: "सोडियम नायट्रेट", textEn: "Sodium nitrate" },
        { id: 4, textMr: "डिंक", textEn: "Gum" }
      ],
      correctAnswer: 1,
      subject: "Science",
      difficulty: "Medium"
    },
    {
      id: 79,
      questionMr: "विषाणूजन्य रोग व कारणीभूत विषाणू यांच्या जोड्या लावा.\nरोग - विषाणू\na. एड्स - I. डेंग्यू विषाणू\nb. कांजिण्या - II. हिपॅटाईटीस बी विषाणू\nc. लिव्हर डॅमेज व सिरोसिस - III. व्हेरिसेला झोस्टर विषाणू\nd. रक्तस्त्रावी ताप - IV. मानवी इम्यूनोडेफीसीयन्सी विषाणू",
      questionEn: "Match the viral diseases and causative viruses.\nDisease - Virus\na. AIDS - I. Dengue virus\nb. Chickenpox - II. Hepatitis B virus\nc. Liver damage and cirrhosis - III. Varicella-zoster virus\nd. Hemorrhagic fever - IV. Human Immunodeficiency virus",
      options: [
        { id: 1, textMr: "a-III, b-IV, c-II, d-I", textEn: "a-III, b-IV, c-II, d-I" },
        { id: 2, textMr: "a-IV, b-III, c-II, d-I", textEn: "a-IV, b-III, c-II, d-I" },
        { id: 3, textMr: "a-IV, b-II, c-III, d-I", textEn: "a-IV, b-II, c-III, d-I" },
        { id: 4, textMr: "a-III, b-IV, c-I, d-II", textEn: "a-III, b-IV, c-I, d-II" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Hard"
    },
    {
      id: 80,
      questionMr: "मानवी रक्तामध्ये 'प्लाझ्मा' किती टक्के असतो ?",
      questionEn: "How much % of 'plasma' is present in human blood?",
      options: [
        { id: 1, textMr: "45", textEn: "45" },
        { id: 2, textMr: "55", textEn: "55" },
        { id: 3, textMr: "60", textEn: "60" },
        { id: 4, textMr: "20", textEn: "20" }
      ],
      correctAnswer: 2,
      subject: "Science",
      difficulty: "Easy"
    },
    {
      id: 81,
      questionMr: "एका संख्येची चार-पंचमांश ही त्या संख्येच्या 60% पेक्षा 10 ने जास्त असल्यास ती संख्या कोणती ?",
      questionEn: "If four-fifth of a number is greater than 60% of that number by 10, then what is that number ?",
      options: [
        { id: 1, textMr: "10", textEn: "10" },
        { id: 2, textMr: "40", textEn: "40" },
        { id: 3, textMr: "50", textEn: "50" },
        { id: 4, textMr: "60", textEn: "60" }
      ],
      correctAnswer: 3,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 82,
      questionMr: "मिश्रधातू A आणि B मध्ये तांबे आणि जस्त यांचे प्रमाण अनुक्रमे 4:3 आणि 9:5 आहे. हे दोन्ही मिश्रधातू समान प्रमाणात मिसळून C मिश्रधातू तयार केल्यास, त्या C मिश्रधातूमधील तांबे व जस्त यांचे प्रमाण किती होईल ?",
      questionEn: "In alloys A and B, copper and zinc are present in the ratio 4:3 and 9:5 respectively. If equal parts of both alloys are mixed to form a new alloy C, what will be the ratio of copper to zinc in alloy C?",
      options: [
        { id: 1, textMr: "11:14", textEn: "11:14" },
        { id: 2, textMr: "17:11", textEn: "17:11" },
        { id: 3, textMr: "14:11", textEn: "14:11" },
        { id: 4, textMr: "17:14", textEn: "17:14" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Hard"
    },
    {
      id: 83,
      questionMr: "सरळ व्याजाने 5,000 रुपयांची रक्कम तीन वर्षात 5,600 रुपये होते. जर व्याजदरात 3% वाढ केली, तर याच मूळ रकमेचे तीन वर्षानंतर किती रुपये होतील ?",
      questionEn: "A sum of Rs. 5,000 amounts to Rs. 5,600 in three years at simple interest. If the rate of interest is increased by 3%, what will be the amount of the same sum in three years?",
      options: [
        { id: 1, textMr: "5950 रुपये", textEn: "Rs. 5950" },
        { id: 2, textMr: "5800 रुपये", textEn: "Rs. 5800" },
        { id: 3, textMr: "6000 रुपये", textEn: "Rs. 6000" },
        { id: 4, textMr: "6050 रुपये", textEn: "Rs. 6050" }
      ],
      correctAnswer: 1,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 84,
      questionMr: "10 स्त्रिया एक काम 7 दिवसात पूर्ण करतात. 10 मुले तेच काम 14 दिवसात पूर्ण करतात. तर 5 स्त्रिया आणि 10 मुले तेच काम किती दिवसात पूर्ण करतील ?",
      questionEn: "10 women can complete a work in 7 days. 10 children take 14 days to complete the same work. How many days 5 women and 10 children will take to complete the same work ?",
      options: [
        { id: 1, textMr: "8 दिवस", textEn: "8 days" },
        { id: 2, textMr: "7 दिवस", textEn: "7 days" },
        { id: 3, textMr: "9 दिवस", textEn: "9 days" },
        { id: 4, textMr: "10 दिवस", textEn: "10 days" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 85,
      questionMr: "दोन क्रमागत विषम संख्याच्या वर्गातील फरक 112 आहे. तर त्यापैकी लहान संख्येचा वर्ग किती ?",
      questionEn: "The difference between the squares of two consecutive odd numbers is 112. What is the square of the smaller number?",
      options: [
        { id: 1, textMr: "625", textEn: "625" },
        { id: 2, textMr: "729", textEn: "729" },
        { id: 3, textMr: "900", textEn: "900" },
        { id: 4, textMr: "784", textEn: "784" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Hard"
    },
    {
      id: 86,
      questionMr: "खालील किंमत काढा,\n(0.11)² - (0.01)² / 1.2",
      questionEn: "Find the value of following,\n(0.11)² - (0.01)² / 1.2",
      options: [
        { id: 1, textMr: "0.01", textEn: "0.01" },
        { id: 2, textMr: "0.09", textEn: "0.09" },
        { id: 3, textMr: "0.10", textEn: "0.10" },
        { id: 4, textMr: "0.12", textEn: "0.12" }
      ],
      correctAnswer: 1,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 87,
      questionMr: "खालील स्तंभालेखावरून, वर्ष 1976 ते 1980 पर्यंत उत्पादन किती टक्क्यांनी कमी झाले ?",
      questionEn: "From the following Histogram, what percent of decrease in production occurs from year 1976 to 1980 ?",
      options: [
        { id: 1, textMr: "75%", textEn: "75%" },
        { id: 2, textMr: "83.33%", textEn: "83.33%" },
        { id: 3, textMr: "80%", textEn: "80%" },
        { id: 4, textMr: "60.66%", textEn: "60.66%" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 88,
      questionMr: "जर चौरसाची बाजु 25% ने वाढवली तर त्या चौरसाचे क्षेत्रफळ किती टक्क्यांनी वाढेल ?",
      questionEn: "If the side of square is increased by 25%, then its area will be increased by what percentage?",
      options: [
        { id: 1, textMr: "25", textEn: "25" },
        { id: 2, textMr: "50", textEn: "50" },
        { id: 3, textMr: "56.25", textEn: "56.25" },
        { id: 4, textMr: "37.50", textEn: "37.50" }
      ],
      correctAnswer: 3,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 89,
      questionMr: "मुंबई आणि गोवा या स्थानकांतील अंतर 540 किमी आहे. दोन रेल्वे गाड्या सकाळी 7.30 वाजता एकाच वेळी या दोन्ही स्थानकांवरून परस्पर विरुद्ध दिशेने निघतात. त्यांचे वेग अनुक्रमे 60 किमी/तास आणि 75 किमी/तास आहेत. तर त्या दोन्ही गाड्या एकमेकांना किती वाजता भेटतील ?",
      questionEn: "The distance between Mumbai and Goa is 540 km. Two trains start running at the same time in the morning at 7.30 a.m. in opposite directions from these two stations with speed of 60 km/hr and 75 km/hr respectively. At what time will they cross each other ?",
      options: [
        { id: 1, textMr: "12.30 pm", textEn: "12.30 pm" },
        { id: 2, textMr: "12.00 noon", textEn: "12.00 noon" },
        { id: 3, textMr: "1.30 pm", textEn: "1.30 pm" },
        { id: 4, textMr: "11.30 am", textEn: "11.30 am" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 90,
      questionMr: "एक दुकानदार एका कपाटाच्या छापील किमतीवर 25% सूट देतो. तरीही त्यास 15% नफा होतो. कपाटाची छापील किंमत ₹ 23,000 असेल तर कपाटाची खरेदी किंमत किती ?",
      questionEn: "A shopkeeper offers 25% discount on the printed price of a cupboard, yet he make 15% profit. If printed price of the cupboard is ₹23,000 then, what is the purchase price of it?",
      options: [
        { id: 1, textMr: "₹ 16,000", textEn: "₹ 16,000" },
        { id: 2, textMr: "₹ 20,000", textEn: "₹ 20,000" },
        { id: 3, textMr: "₹ 15,000", textEn: "₹ 15,000" },
        { id: 4, textMr: "₹ 18,000", textEn: "₹ 18,000" }
      ],
      correctAnswer: 3,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 91,
      questionMr: "आदित घरापासून उत्तरेकडे चालत जातो. काही वेळानंतर, तो उजवीकडे वळतो आणि थोडे पुढे जाऊन डावीकडे वळतो. शेवटी, एक किलोमीटर चालल्यानंतर, तो पुन्हा डावीकडे वळतो. आता तो कोणत्या दिशेने चालत आहे ?",
      questionEn: "Aadit walks northwards from his house. After a while, he turns to his right and a little further to his left. Finally, after walking a distance of one kilometer, he turns to his left again. In which direction, he is moving now?",
      options: [
        { id: 1, textMr: "उत्तर", textEn: "North" },
        { id: 2, textMr: "दक्षिण", textEn: "South" },
        { id: 3, textMr: "पूर्व", textEn: "East" },
        { id: 4, textMr: "पश्चिम", textEn: "West" }
      ],
      correctAnswer: 4,
      subject: "Reasoning",
      difficulty: "Easy"
    },
    {
      id: 92,
      questionMr: "राम, शाम व जॉन यांच्या 5 वर्षापूर्वीच्या वयाची सरासरी 16 वर्षे होती. तर 5 वर्षानंतर त्यांच्या वयाची सरासरी किती होईल ?",
      questionEn: "The average age of Ram, Sham and John 5 years ago was 16 years. What will be their average age after 5 years?",
      options: [
        { id: 1, textMr: "21 वर्षे", textEn: "21 years" },
        { id: 2, textMr: "22 वर्षे", textEn: "22 years" },
        { id: 3, textMr: "26 वर्षे", textEn: "26 years" },
        { id: 4, textMr: "30 वर्षे", textEn: "30 years" }
      ],
      correctAnswer: 3,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 93,
      questionMr: "खालीलपैकी कोणता पर्याय दिलेली अक्षरमालिका पूर्ण करेल ?\naa_ aaa_ aaaa_ aaaa_b",
      questionEn: "Which of the following alternative will complete the letter series?\naa_ aaa_ aaaa_ aaaa_b",
      options: [
        { id: 1, textMr: "baaa", textEn: "baaa" },
        { id: 2, textMr: "bbaa", textEn: "bbaa" },
        { id: 3, textMr: "bbbb", textEn: "bbbb" },
        { id: 4, textMr: "bbba", textEn: "bbba" }
      ],
      correctAnswer: 4,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 94,
      questionMr: "खालील अंकमालिका पूर्ण करा.\n3.75, 5.00, 6.25, 7.50, 8.75, ?",
      questionEn: "Complete the following number series.\n3.75, 5.00, 6.25, 7.50, 8.75, ?",
      options: [
        { id: 1, textMr: "9.50", textEn: "9.50" },
        { id: 2, textMr: "9.00", textEn: "9.00" },
        { id: 3, textMr: "10.75", textEn: "10.75" },
        { id: 4, textMr: "10.00", textEn: "10.00" }
      ],
      correctAnswer: 4,
      subject: "Reasoning",
      difficulty: "Easy"
    },
    {
      id: 95,
      questionMr: "विद्यार्थी जुनी माहिती गोळा करतो, नव्या माहितीशी तुलना करतो, चुका शोधतो आणि नवीन निष्कर्ष सुचवतो, हा कोणता मानसिक प्रक्रिया प्रकार आहे ?",
      questionEn: "A student collects old data, compare it with new findings, identifies errors and proposes new conclusion. Which mental process does this represent ?",
      options: [
        { id: 1, textMr: "निरीक्षण", textEn: "Observation" },
        { id: 2, textMr: "मूल्यांकन / चिकित्सक विचार", textEn: "Evaluation / Critical Thinking" },
        { id: 3, textMr: "अनुकरण", textEn: "Imitation" },
        { id: 4, textMr: "पाठांतर", textEn: "Memorization" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Easy"
    },
    {
      id: 96,
      questionMr: "खालील संख्यामालिकेत प्रश्नचिन्हाच्या जागी कोणती संख्या येईल ?\n170, 197, 226, 257, ?",
      questionEn: "Which number will come at the place of question mark in the following number series?\n170, 197, 226, 257, ?",
      options: [
        { id: 1, textMr: "289", textEn: "289" },
        { id: 2, textMr: "290", textEn: "290" },
        { id: 3, textMr: "291", textEn: "291" },
        { id: 4, textMr: "292", textEn: "292" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 97,
      questionMr: "खालील आकृतीत किती त्रिकोण आहेत ?",
      questionEn: "How many triangles are in the following figure ?",
      options: [
        { id: 1, textMr: "10", textEn: "10" },
        { id: 2, textMr: "15", textEn: "15" },
        { id: 3, textMr: "20", textEn: "20" },
        { id: 4, textMr: "12", textEn: "12" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 98,
      questionMr: "स्पंदनने 120 पानांच्या एका पुस्तकाचा 2/3 वा भाग वाचला असेल, तर त्याने त्या पुस्तकाची किती पाने वाचलेली नाहीत ?",
      questionEn: "If Spandan has read 2/3 part of a book of 120 pages, then how many pages of that book he did not read?",
      options: [
        { id: 1, textMr: "40", textEn: "40" },
        { id: 2, textMr: "60", textEn: "60" },
        { id: 3, textMr: "80", textEn: "80" },
        { id: 4, textMr: "20", textEn: "20" }
      ],
      correctAnswer: 1,
      subject: "Reasoning",
      difficulty: "Easy"
    },
    {
      id: 99,
      questionMr: "एका सांकेतिक भाषेत 'THANKS' ला 'SKNTHA' असे लिहिले, तर त्याच सांकेतिक भाषेत 'STUPID' ला कसे लिहाल ?",
      questionEn: "In a certain code language, 'THANKS' is written as 'SKNTHA'. How will you write, 'STUPID' in that code language ?",
      options: [
        { id: 1, textMr: "DIPUTS", textEn: "DIPUTS" },
        { id: 2, textMr: "DIPSTU", textEn: "DIPSTU" },
        { id: 3, textMr: "DISPUT", textEn: "DISPUT" },
        { id: 4, textMr: "DIPUST", textEn: "DIPUST" }
      ],
      correctAnswer: 1,
      subject: "Reasoning",
      difficulty: "Medium"
    },
    {
      id: 100,
      questionMr: "रानी आणि सुरेश एक जोडपे असून त्यांना मेधा आणि दिप्ती अशा दोन मुली आहेत. दिप्तीचे लग्न अनुराग सोबत झाले आहे, जो गरिमा आणि तुषार यांचा मुलगा आहे. निधी ही अनुरागची मुलगी आहे. कोमल ही अनुरागची बहिण आहे, जिचे लग्न हर्षित सोबत झाले आहे आणि त्यांना अमन आणि प्रेम अशी दोन मुले आहेत. प्रेम हा गरिमा आणि तुषार यांचा नातू आहे, तर दिप्ती आणि कोमल यांचे नाते काय ?",
      questionEn: "Rani and Suresh are a married couple have two daughters Medha and Deepti. Deepti is married to Anurag who is the son of Gareema and Tushar. Nidhi is the daughter of Anurag. Komal who is Anurag's sister is married with Harshit and has two sons, Aman and Prem. Prem is the grandson of Garima and Tushar, what is relation between Deepti and Komal?",
      options: [
        { id: 1, textMr: "आत्या-भाची", textEn: "Aunt (Paternal) and Brother's daughter" },
        { id: 2, textMr: "नणंद-भावजय", textEn: "Sister-in-law and Brother's wife" },
        { id: 3, textMr: "बहिणी-बहिणी", textEn: "Sister - Sister" },
        { id: 4, textMr: "मुलगी-आई", textEn: "Daughter - Mother" }
      ],
      correctAnswer: 2,
      subject: "Reasoning",
      difficulty: "Hard"
    }
  ]
};

export default mpscPrelims2025;
