from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_service import ai_service

router = APIRouter()

class InstantHelpRequest(BaseModel):
    question: str

class QuickRevisionRequest(BaseModel):
    question: str

@router.post("/instant-help")
async def get_instant_help(request: InstantHelpRequest):
    """
    Get instant AI-powered answer for any question
    Automatically detects MCQ or descriptive type
    """
    if not request.question or not request.question.strip():
        raise HTTPException(status_code=400, detail="Question is required")
    
    result = await ai_service.get_instant_answer(request.question)
    
    if result.get("error"):
        raise HTTPException(status_code=500, detail=result.get("answer"))
    
    return result

@router.post("/quick-revision")
async def get_quick_revision(request: QuickRevisionRequest):
    """
    Get structured quick revision content with visual aids
    Includes: mind maps, flowcharts, comparison tables, mnemonics
    """
    if not request.question or not request.question.strip():
        raise HTTPException(status_code=400, detail="Question is required")
    
    result = await ai_service.get_quick_revision(request.question)
    
    if result.get("error"):
        raise HTTPException(status_code=500, detail=result.get("content"))
    
    return result
