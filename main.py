from fastapi import FastAPI, Request, Form, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
import sqlite3
from typing import List, Optional

app = FastAPI()

# Mount static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Set up templates
templates = Jinja2Templates(directory="templates")

# Database setup
def get_db_connection():
    conn = sqlite3.connect('tasks.db')
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            completed BOOLEAN NOT NULL DEFAULT 0
        )
    ''')
    conn.commit()
    conn.close()

init_db()

# Models
class Task(BaseModel):
    id: Optional[int] = None
    title: str
    completed: bool = False

# Routes
@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    conn = get_db_connection()
    tasks = conn.execute('SELECT * FROM tasks').fetchall()
    conn.close()
    return templates.TemplateResponse("index.html", {"request": request, "tasks": tasks})

@app.post("/tasks", response_class=HTMLResponse)
async def create_task(request: Request, title: str = Form(...)):
    conn = get_db_connection()
    conn.execute('INSERT INTO tasks (title) VALUES (?)', (title,))
    conn.commit()
    tasks = conn.execute('SELECT * FROM tasks').fetchall()
    conn.close()
    return templates.TemplateResponse("partials/task_list.html", {"request": request, "tasks": tasks})

@app.put("/tasks/{task_id}", response_class=HTMLResponse)
async def update_task(request: Request, task_id: int, completed: bool = Form(...)):
    conn = get_db_connection()
    conn.execute('UPDATE tasks SET completed = ? WHERE id = ?', (completed, task_id))
    conn.commit()
    tasks = conn.execute('SELECT * FROM tasks').fetchall()
    conn.close()
    return templates.TemplateResponse("partials/task_list.html", {"request": request, "tasks": tasks})

@app.delete("/tasks/{task_id}", response_class=HTMLResponse)
async def delete_task(request: Request, task_id: int):
    conn = get_db_connection()
    conn.execute('DELETE FROM tasks WHERE id = ?', (task_id,))
    conn.commit()
    tasks = conn.execute('SELECT * FROM tasks').fetchall()
    conn.close()
    return templates.TemplateResponse("partials/task_list.html", {"request": request, "tasks": tasks})