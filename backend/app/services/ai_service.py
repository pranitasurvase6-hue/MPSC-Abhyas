import os
import requests
import json
from typing import Dict, Any

# Configure Gemini AI
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

class AIService:
    def __init__(self):
        self.api_key = GEMINI_API_KEY
        self.base_url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
    
    async def get_instant_answer(self, question: str) -> Dict[str, Any]:
        """
        Get instant answer for any question using AI
        Automatically detects if it's MCQ or descriptive
        """
        if not self.api_key:
            return {
                "answer": "AI service is not configured. Please add GEMINI_API_KEY to .env file.",
                "error": True
            }
        
        try:
            # Detect language
            language_instruction = self._detect_language(question)
            
            # Create prompt based on question type detection
            is_mcq = self._detect_mcq(question)
            
            if is_mcq:
                prompt = f"""You are an expert MPSC exam tutor. Analyze this MCQ question and provide:
1. The correct answer (just the option letter)
2. A detailed explanation (200-250 words) covering why the answer is correct and why other options are wrong.

{language_instruction}

Question:
{question}

Respond in this exact format:
ANSWER: [Option letter]
EXPLANATION: [Your detailed explanation]
"""
            else:
                prompt = f"""You are an expert MPSC exam tutor. For this descriptive question, provide:
1. A well-structured answer (250-300 words) that would score full marks in MPSC exam
2. Include introduction, main points, and conclusion
3. Use proper facts, dates, and names where relevant

{language_instruction}

Question:
{question}

Provide a complete, exam-ready answer that covers all important aspects."""

            # Make API request
            headers = {
                'Content-Type': 'application/json',
            }
            
            payload = {
                "contents": [{
                    "parts": [{
                        "text": prompt
                    }]
                }]
            }
            
            response = requests.post(
                f"{self.base_url}?key={self.api_key}",
                headers=headers,
                json=payload,
                timeout=30
            )
            
            if response.status_code != 200:
                raise Exception(f"API Error: {response.status_code} - {response.text}")
            
            result = response.json()
            
            if 'candidates' not in result or not result['candidates']:
                raise Exception("No response from AI")
            
            answer_text = result['candidates'][0]['content']['parts'][0]['text']
            
            if is_mcq:
                return self._parse_mcq_response(answer_text)
            else:
                return self._parse_descriptive_response(answer_text, question)
                
        except Exception as e:
            print(f"AI Error: {str(e)}")
            return {
                "answer": f"Error generating answer: {str(e)}",
                "error": True
            }
    
    def _detect_mcq(self, question: str) -> bool:
        """Detect if question is MCQ based on options pattern"""
        question_lower = question.lower()
        # Check for option patterns like A., B., C., D. or A) B) C) D)
        has_options = any(pattern in question for pattern in ['a.', 'b.', 'c.', 'd.', 'a)', 'b)', 'c)', 'd)'])
        return has_options
    
    def _detect_language(self, text: str) -> str:
        """Detect if text is in Marathi or English and return appropriate instruction"""
        # Check for Devanagari script (Marathi/Hindi)
        marathi_chars = sum(1 for char in text if '\u0900' <= char <= '\u097F')
        total_chars = sum(1 for char in text if char.isalpha())
        
        if total_chars > 0 and (marathi_chars / total_chars) > 0.2:
            return """CRITICAL INSTRUCTION: The question is written in Marathi (मराठी) language using Devanagari script.
You MUST respond ONLY in Marathi (मराठी) language. 
DO NOT use English at all.
Write your entire response in Marathi using Devanagari script.
This is mandatory - no English words or sentences allowed."""
        else:
            return "Respond in English."
    
    def _parse_mcq_response(self, response_text: str) -> Dict[str, Any]:
        """Parse MCQ response from AI"""
        try:
            lines = response_text.strip().split('\n')
            correct_answer = ""
            explanation = ""
            
            for i, line in enumerate(lines):
                if line.startswith('ANSWER:'):
                    correct_answer = line.replace('ANSWER:', '').strip()
                elif line.startswith('EXPLANATION:'):
                    explanation = '\n'.join(lines[i:]).replace('EXPLANATION:', '').strip()
                    break
            
            # If parsing fails, use entire response as explanation
            if not explanation:
                explanation = response_text
                # Try to extract answer from first line
                if lines:
                    first_line = lines[0].upper()
                    for option in ['A', 'B', 'C', 'D']:
                        if option in first_line:
                            correct_answer = option
                            break
            
            return {
                "correct_answer": correct_answer or "Unable to determine",
                "explanation": explanation,
                "type": "mcq"
            }
        except Exception as e:
            return {
                "correct_answer": "Error",
                "explanation": response_text,
                "type": "mcq"
            }
    
    def _parse_descriptive_response(self, response_text: str, question: str) -> Dict[str, Any]:
        """Parse descriptive response from AI"""
        # Count words
        word_count = len(response_text.split())
        
        # Extract key points (sentences that start with bullet points or numbers)
        key_points = []
        lines = response_text.split('\n')
        for line in lines:
            line = line.strip()
            if line and (line[0].isdigit() or line.startswith('•') or line.startswith('-') or line.startswith('*')):
                # Clean up the line
                clean_line = line.lstrip('0123456789.•-* ').strip()
                if clean_line and len(clean_line) > 10:
                    key_points.append(clean_line)
        
        return {
            "answer": response_text,
            "word_count": word_count,
            "key_points": key_points[:5] if key_points else [],  # Max 5 key points
            "type": "descriptive"
        }

    async def get_quick_revision(self, question: str) -> Dict[str, Any]:
        """
        Get structured quick revision content with visual learning aids
        """
        if not self.api_key:
            return {
                "content": "AI service is not configured. Please add GEMINI_API_KEY to .env file.",
                "error": True
            }
        
        try:
            # Detect language
            language_instruction = self._detect_language(question)
            
            prompt = f"""You are an expert MPSC exam tutor creating QUICK REVISION material. For this topic/question, create a very compact, exam-focused revision chart – not a long answer.

{language_instruction}

Question/Topic: {question}

Provide the following in a clear, structured format. Use ONLY very short bullet points (max 8 words each). Avoid long sentences completely.

**📚 TOPIC OVERVIEW:**
[Write 2 ultra-short bullets capturing the core idea. Max 8 words each.]

**🎯 KEY CONCEPTS:**
1. [Main concept in ≤ 6–8 words, with **key terms**]
2. [Next core idea, ≤ 6–8 words]
3. [Another core idea, ≤ 6–8 words]

**📅 IMPORTANT FACTS & DATES:**
• [Fact 1 + date, ≤ 6–8 words]
• [Fact 2 + date, ≤ 6–8 words]
• [Fact 3 + date, ≤ 6–8 words]

**🧠 MEMORY TRICKS (Mnemonics):**
• [Simple acronym / Hindi-English phrase, ≤ 8 words]
• [Another tiny mnemonic, ≤ 8 words]

**📊 COMPARISON/RELATIONSHIP:**
[If useful, give 2–3 bullet comparisons in ≤ 8 words each.
E.g. Before vs After / Cause → Effect / Person A vs Person B.]

**⚡ QUICK SUMMARY:**
[3–4 bullets with absolute exam points, each ≤ 8 words]

Format everything clearly with these exact headings, very short bullet points, and bold important terms using **term**. The goal is that a student can revise the whole topic in under 30 seconds just by scanning the chart."""

            headers = {
                'Content-Type': 'application/json',
            }
            
            payload = {
                "contents": [{
                    "parts": [{
                        "text": prompt
                    }]
                }]
            }
            
            response = requests.post(
                f"{self.base_url}?key={self.api_key}",
                headers=headers,
                json=payload,
                timeout=30
            )
            
            if response.status_code != 200:
                raise Exception(f"API Error: {response.status_code} - {response.text}")
            
            result = response.json()
            
            if 'candidates' not in result or not result['candidates']:
                raise Exception("No response from AI")
            
            content = result['candidates'][0]['content']['parts'][0]['text']
            
            return {
                "content": content,
                "type": "quick_revision"
            }
                
        except Exception as e:
            print(f"Quick Revision AI Error: {str(e)}")
            return {
                "content": f"Error generating quick revision: {str(e)}",
                "error": True
            }

# Singleton instance
ai_service = AIService()
