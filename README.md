📁 Project Structure
devfolio/
│
├── backend/
│ ├── app.py
│ ├── models.py
│ ├── database.py
│ ├── requirements.txt
│ └── portfolio.db
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── Editor.jsx
│ │ │ ├── Preview.jsx
│ │ │ └── Navbar.jsx
│ │ ├── api.js
│ │ └── App.jsx
│ ├── package.json
│ ├── vite.config.js
│ └── index.html
│
└── README.md

⚙️ Setup Instructions
🐍 Backend (FastAPI)

Navigate to backend directory:

cd backend

Create a virtual environment:

python -m venv venv
source venv/Scripts/activate # On Windows
source venv/bin/activate # On Mac/Linux

Install dependencies:

pip install -r requirements.txt

Initialize the database:

python -c "from database import init_db; init_db()"

Run the FastAPI server:

uvicorn app:app --reload

Verify API documentation:

👉 Visit: http://127.0.0.1:8000/docs

⚛️ Frontend (React + Vite)

Navigate to frontend directory:

cd frontend

Install dependencies:

npm install

Start development server:

npm run dev

Open the app in your browser:

👉 Visit: http://127.0.0.1:5173

💾 API Endpoints
Method Endpoint Description
GET /templates Fetch list of available templates
POST /save_portfolio Save portfolio data
GET /docs Interactive API docs (Swagger UI)
💡 Future Enhancements

🔐 Add user authentication (JWT)

☁️ Store portfolios in PostgreSQL or Azure Database

🧱 Add more portfolio templates

🤖 Integrate AI resume/summary generator

🧑‍💼 Author

Saurabh Bhardwaj
💼 PostgreSQL & Oracle DBA | Full Stack Developer
📧 saurabhbwj742@gmail.com
🌐 LinkedIn Profile - https://www.linkedin.com/in/saurabh-bhardwaj-87529b170/
