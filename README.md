# todi

A simple web app to track and manage your to-do list tasks.

## Features

- Add tasks
- Mark tasks as complete
- Delete tasks

## Stack

- Vanilla JS
- FastAPI (Python 3.11)
- SQLite
- htmx

## Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/todi.git
```

2. Navigate to the project directory:

```bash
cd todi
```

3. Create a virtual environment and activate it:

```bash
python -m venv venv
source venv/bin/activate  # On Windows use `venv\Scripts\activate`
```

4. Install the dependencies:

```bash
pip install -r requirements.txt
```

5. Run the FastAPI server:

```bash
uvicorn main:app --reload
```

6. Open your browser and navigate to `http://localhost:8000`.

## Usage

- To add a task, type the task description in the input field and click the "Add" button.
- To mark a task as complete, click the checkbox next to the task.
- To delete a task, click the "Delete" button next to the task.

## License

This project is licensed under the MIT License.