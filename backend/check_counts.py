from app.db.session import SessionLocal
from app.models.question import DescriptiveQuestion, Subject

db = SessionLocal()
subjects = ['Modern History', 'Ancient History', 'Medieval History', 'Geography', 'Polity', 'Economy', 'Science', 'Environment', 'Current Affairs', 'CSAT']
print("\n📊 Descriptive Questions Count:\n")
total = 0
for s_name in subjects:
    s = db.query(Subject).filter(Subject.name == s_name).first()
    if s:
        count = db.query(DescriptiveQuestion).filter(DescriptiveQuestion.subject_id == s.id).count()
        print(f'✅ {s_name}: {count} questions')
        total += count
print(f"\n🎉 Grand Total: {total} descriptive questions\n")
db.close()
