import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

origins = [
    "http://localhost:5173", # Frontend (react) dev server
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatInput(BaseModel):
    user_message: str


@app.get("/")
async def main():
    return {"message": "Welcome to the Chatbot Backend!"}

@app.post("/chat")
async def chat_with_ai(input_data: ChatInput):
    """The main endpoint to handle chat interactions."""
    try:
        # Process user input and generate a response
        return {"bot_response": f" Bot received: {input_data.user_message}"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


