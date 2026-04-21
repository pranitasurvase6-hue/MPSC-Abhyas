# Implementation Plan

- [x] 1. Write the 500-question QUESTIONS data list


  - Create `backend/seed_maharashtra_geography_descriptive_500.py` with the full `QUESTIONS` list
  - Each dict must include: `question`, `question_mr`, `key_points_en` (≥5 items), `key_points_mr` (≥5 items), `topic`, `topic_mr`, `difficulty`, `marks`, `word_limit`, `time_limit`
  - Distribute questions across all 12 required topics: Physiography, Climate, Rivers and Water Bodies, Soils, Minerals, Agriculture, Population and Urbanization, Industries, Transport and Communication, Forests and Wildlife, Coastal Geography, Regional Geography
  - Ensure difficulty distribution: no single level exceeds 60% of total
  - _Requirements: 1.1, 2.1, 2.2, 2.3, 2.4, 3.1, 3.2_

- [ ] 2. Implement the `seed()` function and script entry point
  - Import `DescriptiveQuestion` and `Subject` from `app.models.question`
  - Import `SessionLocal` from `app.db.session`
  - Query subject by `slug == "maharashtra-geography"`; print error and return if not found
  - Loop over QUESTIONS, skip duplicates matched by `question` text + `subject_id`
  - Insert using `DescriptiveQuestion` model with `key_points={"en": [...], "mr": [...]}`
  - Commit, print `"✅ Added: {added}, Skipped: {skipped}"` summary
  - Wrap in try/except: rollback on error, print exception
  - Add `if __name__ == "__main__": seed()` entry point
  - _Requirements: 1.2, 1.3, 1.4, 4.1, 4.2, 4.3, 4.4_

- [ ]* 2.1 Write property test — Property 1: Minimum question count
  - **Property 1: Minimum question count**
  - Assert `len(QUESTIONS) >= 500`
  - **Validates: Requirements 1.1**

- [ ]* 2.2 Write property test — Property 3: All questions bilingual with non-empty required fields
  - **Property 3: All questions are bilingual with non-empty required fields**
  - Use Hypothesis `@given(st.sampled_from(QUESTIONS))` to assert `question`, `question_mr`, `topic`, `topic_mr` are all non-empty strings
  - **Validates: Requirements 2.1, 2.3**

- [ ]* 2.3 Write property test — Property 4: Key points minimum length
  - **Property 4: Key points minimum length**
  - Use Hypothesis `@given(st.sampled_from(QUESTIONS))` to assert `len(key_points_en) >= 5` and `len(key_points_mr) >= 5`
  - **Validates: Requirements 2.2**

- [ ]* 2.4 Write property test — Property 5: Default field values
  - **Property 5: Default field values**
  - Use Hypothesis `@given(st.sampled_from(QUESTIONS))` to assert `marks == 15`, `word_limit == 250`, `time_limit == 15` for questions without explicit overrides
  - **Validates: Requirements 2.4**

- [ ]* 2.5 Write property test — Property 6: Topic coverage completeness
  - **Property 6: Topic coverage completeness**
  - Assert all 12 required topic strings appear in `{q["topic"] for q in QUESTIONS}`
  - **Validates: Requirements 3.1**

- [ ]* 2.6 Write property test — Property 7: Balanced difficulty distribution
  - **Property 7: Balanced difficulty distribution**
  - Count questions per difficulty level; assert no level exceeds 60% of total
  - **Validates: Requirements 3.2**

- [ ]* 2.7 Write property test — Property 2: Idempotency of seeding
  - **Property 2: Idempotency of seeding**
  - Use an in-memory SQLite session; run `seed()` twice; assert record count after second run equals count after first run
  - **Validates: Requirements 1.2**

- [ ] 3. Checkpoint — Ensure all tests pass, ask the user if questions arise.
