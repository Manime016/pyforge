export const devToolsThree = [
  {
    "id": "Developer Tools-git-repository-status",
    "track": "Developer Tools",
    "level": 2,
    "title": "Git repository status",
    "concept": "Git tracks changes to project files. status shows staged, unstaged and untracked files without modifying them.",
    "example": "git status",
    "task": "Return this command as a Python string: git status",
    "starter": "def command():\n    return ''",
    "hint": "Git tracks changes to project files. status shows staged, unstaged and untracked files without modifying them.",
    "solution": "def command():\n    return \"git status\"",
    "tests": "assert command().strip() == \"git status\"",
    "question": "Which command is relevant to git repository status?",
    "options": [
      "git status",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-git-staging-and-commits",
    "track": "Developer Tools",
    "level": 2,
    "title": "Git staging and commits",
    "concept": "Staging selects changes for the next commit. A commit records a snapshot with a message.",
    "example": "git add app.py\ngit commit -m \"Add API\"",
    "task": "Return this command as a Python string: git add app.py",
    "starter": "def command():\n    return ''",
    "hint": "Staging selects changes for the next commit. A commit records a snapshot with a message.",
    "solution": "def command():\n    return \"git add app.py\"",
    "tests": "assert command().strip() == \"git add app.py\"",
    "question": "Which command is relevant to git staging and commits?",
    "options": [
      "git add app.py",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-git-feature-branches",
    "track": "Developer Tools",
    "level": 2,
    "title": "Git feature branches",
    "concept": "A branch lets you develop separately from main. switch -c creates and selects a new branch.",
    "example": "git switch -c feature/api",
    "task": "Return this command as a Python string: git switch -c feature/api",
    "starter": "def command():\n    return ''",
    "hint": "A branch lets you develop separately from main. switch -c creates and selects a new branch.",
    "solution": "def command():\n    return \"git switch -c feature/api\"",
    "tests": "assert command().strip() == \"git switch -c feature/api\"",
    "question": "Which command is relevant to git feature branches?",
    "options": [
      "git switch -c feature/api",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-python-virtual-environments",
    "track": "Developer Tools",
    "level": 2,
    "title": "Python virtual environments",
    "concept": "A virtual environment isolates dependencies. On Linux activate with source .venv/bin/activate; on Windows PowerShell use .venv\\Scripts\\Activate.ps1.",
    "example": "python -m venv .venv",
    "task": "Return this command as a Python string: python -m venv .venv",
    "starter": "def command():\n    return ''",
    "hint": "A virtual environment isolates dependencies. On Linux activate with source .venv/bin/activate; on Windows PowerShell use .venv\\Scripts\\Activate.ps1.",
    "solution": "def command():\n    return \"python -m venv .venv\"",
    "tests": "assert command().strip() == \"python -m venv .venv\"",
    "question": "Which command is relevant to python virtual environments?",
    "options": [
      "python -m venv .venv",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-dependency-installation",
    "track": "Developer Tools",
    "level": 2,
    "title": "Dependency installation",
    "concept": "requirements.txt lists dependencies. Install them into the active environment using python -m pip.",
    "example": "python -m pip install -r requirements.txt",
    "task": "Return this command as a Python string: python -m pip install -r requirements.txt",
    "starter": "def command():\n    return ''",
    "hint": "requirements.txt lists dependencies. Install them into the active environment using python -m pip.",
    "solution": "def command():\n    return \"python -m pip install -r requirements.txt\"",
    "tests": "assert command().strip() == \"python -m pip install -r requirements.txt\"",
    "question": "Which command is relevant to dependency installation?",
    "options": [
      "python -m pip install -r requirements.txt",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-running-pytest",
    "track": "Developer Tools",
    "level": 2,
    "title": "Running pytest",
    "concept": "pytest discovers test_*.py files and reports failed assertions. Run from your project root.",
    "example": "python -m pytest -q",
    "task": "Return this command as a Python string: python -m pytest -q",
    "starter": "def command():\n    return ''",
    "hint": "pytest discovers test_*.py files and reports failed assertions. Run from your project root.",
    "solution": "def command():\n    return \"python -m pytest -q\"",
    "tests": "assert command().strip() == \"python -m pytest -q\"",
    "question": "Which command is relevant to running pytest?",
    "options": [
      "python -m pytest -q",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-application-logging",
    "track": "Developer Tools",
    "level": 2,
    "title": "Application logging",
    "concept": "Logs help diagnose failures. Follow the last lines of an application log as new messages arrive.",
    "example": "tail -f app.log",
    "task": "Return this command as a Python string: tail -f app.log",
    "starter": "def command():\n    return ''",
    "hint": "Logs help diagnose failures. Follow the last lines of an application log as new messages arrive.",
    "solution": "def command():\n    return \"tail -f app.log\"",
    "tests": "assert command().strip() == \"tail -f app.log\"",
    "question": "Which command is relevant to application logging?",
    "options": [
      "tail -f app.log",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-linux-process-inspection",
    "track": "Developer Tools",
    "level": 2,
    "title": "Linux process inspection",
    "concept": "ps displays running processes. The aux flags show processes across users with details.",
    "example": "ps aux",
    "task": "Return this command as a Python string: ps aux",
    "starter": "def command():\n    return ''",
    "hint": "ps displays running processes. The aux flags show processes across users with details.",
    "solution": "def command():\n    return \"ps aux\"",
    "tests": "assert command().strip() == \"ps aux\"",
    "question": "Which command is relevant to linux process inspection?",
    "options": [
      "ps aux",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-http-endpoint-testing",
    "track": "Developer Tools",
    "level": 2,
    "title": "HTTP endpoint testing",
    "concept": "curl sends HTTP requests. The -i option includes response headers, useful for inspecting status codes.",
    "example": "curl -i http://localhost:8000/health",
    "task": "Return this command as a Python string: curl -i http://localhost:8000/health",
    "starter": "def command():\n    return ''",
    "hint": "curl sends HTTP requests. The -i option includes response headers, useful for inspecting status codes.",
    "solution": "def command():\n    return \"curl -i http://localhost:8000/health\"",
    "tests": "assert command().strip() == \"curl -i http://localhost:8000/health\"",
    "question": "Which command is relevant to http endpoint testing?",
    "options": [
      "curl -i http://localhost:8000/health",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-ci-pipeline-verification",
    "track": "Developer Tools",
    "level": 2,
    "title": "CI pipeline verification",
    "concept": "Continuous integration runs checks automatically on changes. A minimal Python CI job checks out code, sets up Python, installs dependencies and runs tests.",
    "example": "python -m pytest",
    "task": "Return this command as a Python string: python -m pytest",
    "starter": "def command():\n    return ''",
    "hint": "Continuous integration runs checks automatically on changes. A minimal Python CI job checks out code, sets up Python, installs dependencies and runs tests.",
    "solution": "def command():\n    return \"python -m pytest\"",
    "tests": "assert command().strip() == \"python -m pytest\"",
    "question": "Which command is relevant to ci pipeline verification?",
    "options": [
      "python -m pytest",
      "pwd",
      "docker images"
    ],
    "answer": 0,
    "packages": []
  }
];
export const devToolsThreeGuides = {
  "Git repository status": {
    "why": "Git tracks changes to project files. status shows staged, unstaged and untracked files without modifying them.",
    "how": "git status",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Git staging and commits": {
    "why": "Staging selects changes for the next commit. A commit records a snapshot with a message.",
    "how": "git add app.py\ngit commit -m \"Add API\"",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Git feature branches": {
    "why": "A branch lets you develop separately from main. switch -c creates and selects a new branch.",
    "how": "git switch -c feature/api",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Python virtual environments": {
    "why": "A virtual environment isolates dependencies. On Linux activate with source .venv/bin/activate; on Windows PowerShell use .venv\\Scripts\\Activate.ps1.",
    "how": "python -m venv .venv",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Dependency installation": {
    "why": "requirements.txt lists dependencies. Install them into the active environment using python -m pip.",
    "how": "python -m pip install -r requirements.txt",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Running pytest": {
    "why": "pytest discovers test_*.py files and reports failed assertions. Run from your project root.",
    "how": "python -m pytest -q",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Application logging": {
    "why": "Logs help diagnose failures. Follow the last lines of an application log as new messages arrive.",
    "how": "tail -f app.log",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "Linux process inspection": {
    "why": "ps displays running processes. The aux flags show processes across users with details.",
    "how": "ps aux",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "HTTP endpoint testing": {
    "why": "curl sends HTTP requests. The -i option includes response headers, useful for inspecting status codes.",
    "how": "curl -i http://localhost:8000/health",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  },
  "CI pipeline verification": {
    "why": "Continuous integration runs checks automatically on changes. A minimal Python CI job checks out code, sets up Python, installs dependencies and runs tests.",
    "how": "python -m pytest",
    "steps": [
      "Read the explanation.",
      "Try the command in a local practice project.",
      "Inspect the result before continuing."
    ]
  }
};
