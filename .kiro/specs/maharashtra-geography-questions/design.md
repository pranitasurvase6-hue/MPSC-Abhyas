# Design Document — Maharashtra Geography Questions (500 Descriptive)

## Overview

This feature delivers a standalone Python seed script (`seed_maharashtra_geography_descriptive_500.py`) that inserts 500 high-quality, bilingual descriptive questions on Maharashtra Geography into the existing `descriptive_questions` database table. The questions target MPSC, UPSC, and other government competitive exams. The script is idempotent (safe to run multiple times), uses the correct `DescriptiveQuestion` ORM model, and covers all major geography topics of Maharashtra.

The existing `seed_maharashtra_geography_descriptive.py` only contains ~8 questions and incorrectly uses the `Question` model instead of `DescriptiveQuestion`. This new script replaces and supersedes it.

---

## Architecture

```
backend/
├── seed_maharashtra_geography_descriptive_500.py   ← new seed script
├── app/
│   ├── db/session.py          ← SessionLocal (used by seed)
│   ├── models/question.py     ← DescriptiveQuestion, Subject models
│   └── core/config.py         ← DATABASE_URL
```

The script is a standalone module. It imports from the `app` package, queries the `subjects` table for the `maharashtra-geography` slug, then bulk-inserts `DescriptiveQuestion` records. No API endpoints or frontend changes are required.

---

## Components and Interfaces

### 1. QUESTIONS Data List
A Python list of dicts, each representing one descriptive question with the following keys:

| Key | Type | Description |
|---|---|---|
| `question` | str | Question text in English |
| `question_mr` | str | Question text in Marathi |
| `key_points_en` | list[str] | ≥5 answer key points in English |
| `key_points_mr` | list[str] | ≥5 answer key points in Marathi |
| `topic` | str | Topic label in English |
| `topic_mr` | str | Topic label in Marathi |
| `difficulty` | str | `"easy"`, `"medium"`, or `"hard"` |
| `marks` | int | Default 15 |
| `word_limit` | int | Default 250 |
| `time_limit` | int | Default 15 (minutes) |
| `sample_answer` | str | Optional full sample answer in English |
| `sample_answer_mr` | str | Optional full sample answer in Marathi |

### 2. `seed()` Function
- Opens a `SessionLocal` DB session
- Queries `Subject` by `slug == "maharashtra-geography"`
- Iterates over `QUESTIONS`, skipping duplicates (matched by `question` text + `subject_id`)
- Inserts `DescriptiveQuestion` records with `key_points={"en": [...], "mr": [...]}`
- Commits, prints summary, closes session
- On exception: rollback, print error, close session

### 3. Topic Coverage
Questions are distributed across these 12+ topics:

1. Physiography & Physical Divisions
2. Climate & Monsoon
3. Rivers & Water Bodies
4. Soils
5. Minerals & Mining
6. Agriculture & Irrigation
7. Population & Urbanization
8. Industries & Economic Geography
9. Transport & Communication
10. Forests & Wildlife
11. Coastal Geography (Konkan)
12. Regional Geography (Vidarbha, Marathwada, Western Maharashtra, North Maharashtra)

---

## Data Models

The script uses the existing `DescriptiveQuestion` model:

```python
class DescriptiveQuestion(Base):
    __tablename__ = "descriptive_questions"
    id, subject_id, question, question_mr,
    key_points,          # JSON: {"en": [...], "mr": [...]}
    marks, word_limit, time_limit,
    topic, topic_mr,
    sample_answer, sample_answer_mr,
    difficulty, is_active, created_at, updated_at
```

Each inserted record maps as:
```python
DescriptiveQuestion(
    subject_id  = subject.id,
    question    = q["question"],
    question_mr = q["question_mr"],
    key_points  = {"en": q["key_points_en"], "mr": q["key_points_mr"]},
    topic       = q["topic"],
    topic_mr    = q["topic_mr"],
    marks       = q.get("marks", 15),
    word_limit  = q.get("word_limit", 250),
    time_limit  = q.get("time_limit", 15),
    sample_answer    = q.get("sample_answer"),
    sample_answer_mr = q.get("sample_answer_mr"),
    difficulty  = q["difficulty"],
    is_active   = True,
)
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property Reflection

Before listing properties, redundant ones are eliminated:
- 2.1 (bilingual fields non-empty) and 2.3 (topic fields non-empty) can be combined into one "all required string fields are non-empty" property.
- 2.4 (default marks/word_limit/time_limit) is distinct and kept separate.
- 1.1 (count >= 500) and 3.1 (topic coverage) are distinct structural properties.
- 1.2 (idempotency) is a round-trip/idempotence property, kept separate.
- 3.2 (difficulty distribution) is a metamorphic/invariant property, kept separate.

---

**Property 1: Minimum question count**
*For all* questions in the QUESTIONS data list, the total count SHALL be at least 500.
**Validates: Requirements 1.1**

---

**Property 2: Idempotency of seeding**
*For any* database state after one successful seed run, running the seed script a second time SHALL result in the same number of `DescriptiveQuestion` records (no duplicates added).
**Validates: Requirements 1.2**

---

**Property 3: All questions are bilingual with non-empty required fields**
*For every* question dict in QUESTIONS, the fields `question`, `question_mr`, `topic`, and `topic_mr` SHALL each be non-empty strings.
**Validates: Requirements 2.1, 2.3**

---

**Property 4: Key points minimum length**
*For every* question dict in QUESTIONS, `key_points_en` and `key_points_mr` SHALL each be lists of at least 5 non-empty strings.
**Validates: Requirements 2.2**

---

**Property 5: Default field values**
*For every* question dict in QUESTIONS that does not explicitly override defaults, `marks` SHALL equal 15, `word_limit` SHALL equal 250, and `time_limit` SHALL equal 15.
**Validates: Requirements 2.4**

---

**Property 6: Topic coverage completeness**
*For the* full QUESTIONS list, the set of unique `topic` values SHALL contain all 12 required topics: Physiography, Climate, Rivers and Water Bodies, Soils, Minerals, Agriculture, Population and Urbanization, Industries, Transport and Communication, Forests and Wildlife, Coastal Geography, and Regional Geography.
**Validates: Requirements 3.1**

---

**Property 7: Balanced difficulty distribution**
*For the* full QUESTIONS list, no single difficulty level (`easy`, `medium`, or `hard`) SHALL account for more than 60% of all questions.
**Validates: Requirements 3.2**

---

## Error Handling

| Scenario | Behavior |
|---|---|
| Subject `maharashtra-geography` not found | Print error, return without inserting |
| Duplicate question detected | Skip silently, increment `skipped` counter |
| DB error during commit | Rollback transaction, print exception, close session |
| Script run from wrong directory | `sys.path.append` ensures `app` package is importable |

---

## Testing Strategy

### Property-Based Testing
Library: **Hypothesis** (Python) — `pip install hypothesis`

Each property above is implemented as a single Hypothesis-based test. Tests run a minimum of 100 examples each.

Tag format for each test:
`# Feature: maharashtra-geography-questions, Property {N}: {property_text}`

Tests are located in `backend/app/tests/test_geography_seed.py`.

Since the QUESTIONS list is static data (not randomly generated), property tests validate structural invariants over the list itself — no DB required for most properties. Properties 1 and 2 that require DB interaction use an in-memory SQLite session.

### Unit Tests
- Verify `seed()` prints correct summary output (stdout capture)
- Verify `seed()` exits gracefully when subject is missing
- Verify inserted records appear in `descriptive_questions` table (not `questions` table)
- Verify script is importable and `seed` function is callable

### Dual Testing Approach
Unit tests catch concrete bugs in specific scenarios. Property tests verify structural invariants hold across all 500 questions, catching data entry errors (missing Marathi text, short key_points lists, wrong difficulty values, missing topics).
