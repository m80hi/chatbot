# Chatbot Project
This is a simple chatbot project template with a frontend and backend.

# Setup

### For Linux/macOS users:

`python3 -m venv .venv`

`source .venv/bin/activate`

### For Windows users:

`python -m venv .venv`

`.venv\Scripts\activate`

### To run the chatbot project, install the dependencies for both frontend and backend:

`pip install fastapi openai python-dotenv "uvicorn[standard]"`

### Install npm:

See https://docs.npmjs.com/downloading-and-installing-node-js-and-npm

## Run frontend
In side `chatbot-frontend` folder, run:

`npm run dev`

## Run backend server
In side `chatbot-backend` folder, run:

`uvicorn main:app --reload`
