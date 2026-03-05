 Question Diagrams

This folder contains diagram images for questions that require visual representation.

## How to Add Question Diagrams

### Step 1: Save the Image
1. Take a screenshot or save the diagram image
2. Name it according to the pattern: `{exam}-{paper}-{year}-q{number}.png`
   - Example: `mpsc-group-b-2025-q93.png`

### Step 2: Place the Image
- Save the image file in this folder: `frontend/src/assets/images/question-diagrams/`

### Step 3: Reference in Question Data
In your question object, add the `questionImage` field:

```javascript
{
  id: 93,
  questionMr: "खालील आकृतीत प्रश्न चिन्हाच्या ठिकाणी कोणता अंक येईल ?",
  questionEn: "In the following diagram what is the correct figure at question mark ?",
  questionImage: "/assets/images/question-diagrams/mpsc-group-b-2025-q93.png",
  options: [
    // ... options
  ],
  correctAnswer: 3,
  // ... other fields
}
```

## Current Question Diagrams

### MPSC Group-B Prelims 2025
- **Q93**: `mpsc-group-b-2025-q93.png` - Number pattern diagram (5, 1, 8, 6 → 36, 81, ?)

## Image Guidelines

1. **Format**: PNG or JPG
2. **Size**: Keep images under 500KB for faster loading
3. **Resolution**: Clear and readable (minimum 800px width recommended)
4. **Background**: White or transparent background preferred
5. **Naming**: Use lowercase with hyphens, no spaces

## Example Diagram for Q93

The diagram should show:
```
Top row:    [5]  [1]  [8]  [6]
             \   /    \   /
Bottom row:  [36] [81] [?]
```

Where the pattern is:
- 5+1 = 6, 6² = 36
- 1+8 = 9, 9² = 81
- 8+6 = 14, 14² = 196

---

**Note**: Make sure to save the actual diagram image with the exact filename referenced in the question data.
