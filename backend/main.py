from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import openai
import os

# Load API key from .env
load_dotenv()
openai.api_key = os.getenv("OPENAI_API_KEY")

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class APICreationRequest(BaseModel):
    description: str

@app.get("/")
def read_root():
    return {"message": "🚀 Backend is working!"}

@app.post("/create-api")
def create_api(request: APICreationRequest):
    try:
        response = openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are an expert FastAPI developer. Generate clean, working FastAPI code based on user input."},
                {"role": "user", "content": request.description}
            ],
            temperature=0.5,
            max_tokens=500,
        )

        generated_code = response.choices[0].message.content.strip()
        return {
            "status": "success",
            "generated_code": generated_code
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }
