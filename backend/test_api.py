import requests

# Test the API endpoint
API_URL = "http://localhost:8000/api/v1"

try:
    # Get subjects
    print("Fetching subjects...")
    subjects_res = requests.get(f"{API_URL}/questions/subjects")
    subjects = subjects_res.json()
    
    economy = next((s for s in subjects if s['name'] == 'Economy'), None)
    
    if economy:
        print(f"\nEconomy Subject ID: {economy['id']}")
        print(f"Economy Subject Name: {economy['name']}")
        print("="*60)
        
        # Test with different limits
        for limit in [100, 500, 1000, 10000]:
            print(f"\nTesting with limit={limit}:")
            questions_res = requests.get(
                f"{API_URL}/questions/questions",
                params={'subject_id': economy['id'], 'limit': limit}
            )
            data = questions_res.json()
            print(f"  Total in response: {data.get('total', 0)}")
            print(f"  Questions returned: {len(data.get('questions', []))}")
            
            # Check bilingual
            bilingual_count = sum(1 for q in data.get('questions', []) 
                                if q.get('is_bilingual') or q.get('question_mr'))
            print(f"  Bilingual questions: {bilingual_count}")
    else:
        print("Economy subject not found!")
        
except Exception as e:
    print(f"Error: {e}")
    print("\nMake sure the backend server is running on http://localhost:8000")
