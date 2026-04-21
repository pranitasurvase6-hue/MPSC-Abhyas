# Requirements Document

## Introduction

This feature adds 500 high-quality Maharashtra Geography descriptive questions to the database, suitable for government competitive exam preparation (MPSC, UPSC, SSC, etc.). The questions are bilingual (English and Marathi), cover all major geography topics of Maharashtra, and are seeded via a Python script into the existing `descriptive_questions` table using the `DescriptiveQuestion` model.

## Glossary

- **Seed Script**: A Python script that inserts question data into the database using SQLAlchemy ORM.
- **DescriptiveQuestion**: The SQLAlchemy model representing a long-answer question with key points, sample answer, topic, marks, word limit, and time limit.
- **Subject**: The SQLAlchemy model representing a subject category (e.g., "Maharashtra Geography").
- **Bilingual**: Questions that contain both English and Marathi text for question, key points, and sample answer.
- **Key Points**: A JSON field `{"en": [...], "mr": [...]}` containing the expected answer points for a descriptive question.
- **Slug**: A URL-friendly identifier for a subject (e.g., `maharashtra-geography`).
- **MPSC**: Maharashtra Public Service Commission — the primary target exam for this content.
- **Difficulty**: A classification of question complexity: `easy`, `medium`, or `hard`.
- **Topic**: A sub-category label within Maharashtra Geography (e.g., "Rivers", "Climate", "Minerals").

## Requirements

### Requirement 1

**User Story:** As a competitive exam aspirant, I want access to 500 descriptive geography questions about Maharashtra, so that I can practice and prepare for MPSC and other government exams.

#### Acceptance Criteria

1. THE Seed Script SHALL insert a minimum of 500 descriptive questions into the `descriptive_questions` table under the subject with slug `maharashtra-geography`.
2. WHEN the Seed Script is run, THE Seed Script SHALL skip questions that already exist in the database to prevent duplicates.
3. WHEN the Seed Script is run, THE Seed Script SHALL print a summary showing the count of questions added and the count skipped.
4. IF the subject with slug `maharashtra-geography` does not exist in the database, THEN THE Seed Script SHALL print an error message and exit without inserting any data.

---

### Requirement 2

**User Story:** As a content curator, I want each question to be bilingual and topically organized, so that students can study in their preferred language and by topic.

#### Acceptance Criteria

1. THE Seed Script SHALL populate the `question` field in English and the `question_mr` field in Marathi for every question.
2. THE Seed Script SHALL populate `key_points` as a JSON object with both `"en"` and `"mr"` arrays of at least 5 key points per question.
3. THE Seed Script SHALL assign each question a `topic` value in English and a `topic_mr` value in Marathi from the defined topic list.
4. THE Seed Script SHALL set `marks` to 15, `word_limit` to 250, and `time_limit` to 15 for every question unless a question explicitly requires different values.

---

### Requirement 3

**User Story:** As a content curator, I want questions to span all major Maharashtra geography topics, so that the question bank provides comprehensive coverage for exam preparation.

#### Acceptance Criteria

1. THE Seed Script SHALL include questions covering at least the following topics: Physiography, Climate, Rivers and Water Bodies, Soils, Minerals, Agriculture, Population and Urbanization, Industries, Transport and Communication, Forests and Wildlife, Coastal Geography, and Regional Geography of Maharashtra's divisions.
2. THE Seed Script SHALL distribute questions across `easy`, `medium`, and `hard` difficulty levels, with no single difficulty level exceeding 60% of the total questions.
3. WHEN a question relates to a specific exam-relevant fact (e.g., dam name, river origin, district), THE Seed Script SHALL include that fact as a key point in the `key_points` field.

---

### Requirement 4

**User Story:** As a developer, I want the seed script to use the correct ORM model and database session, so that the data is inserted consistently with the rest of the application.

#### Acceptance Criteria

1. THE Seed Script SHALL use the `DescriptiveQuestion` SQLAlchemy model (not the `Question` model) to insert all records.
2. THE Seed Script SHALL use the `SessionLocal` database session from `app.db.session`.
3. WHEN a database error occurs during insertion, THEN THE Seed Script SHALL rollback the transaction and print the error message without crashing the process.
4. THE Seed Script SHALL be executable as a standalone script from the `backend/` directory using `python seed_maharashtra_geography_descriptive_500.py`.
