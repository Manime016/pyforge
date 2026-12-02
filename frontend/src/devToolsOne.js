export const devToolsOne = [
  {
    "id": "Developer Tools-linux-terminal-and-shell",
    "track": "Developer Tools",
    "level": 1,
    "title": "Linux terminal and shell",
    "concept": "A terminal is the window where you type commands. A shell, such as Bash, interprets those commands. On Windows you can install Ubuntu through WSL using wsl --install in administrator PowerShell, then restart if prompted.",
    "example": "pwd\n# Expected: /home/learner",
    "task": "Return the command that prints your current working directory. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Do not confuse pwd with passwd, which changes passwords.",
    "solution": "def command():\n    return \"pwd\"",
    "tests": "assert command().strip() == \"pwd\"",
    "question": "Which statement is correct?",
    "options": [
      "A shell interprets commands.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-linux-filesystem-navigation",
    "track": "Developer Tools",
    "level": 1,
    "title": "Linux filesystem navigation",
    "concept": "Linux uses a single directory tree rooted at /. Your home directory is commonly /home/username. A relative path starts from your current directory; an absolute path starts with /.",
    "example": "cd /home/learner/projects\npwd\n# Expected: /home/learner/projects",
    "task": "Return the command to move into /home/learner/projects. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "cd changes the current directory; it does not create one.",
    "solution": "def command():\n    return \"cd /home/learner/projects\"",
    "tests": "assert command().strip() == \"cd /home/learner/projects\"",
    "question": "Which statement is correct?",
    "options": [
      "An absolute path starts at /.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-listing-files-in-linux",
    "track": "Developer Tools",
    "level": 1,
    "title": "Listing files in Linux",
    "concept": "ls lists directory contents. The -l flag shows details and -a includes hidden entries such as .env. Combine flags as -la.",
    "example": "ls -la\n# Expected: Example: .env  app.py  requirements.txt",
    "task": "Return the command to list files including hidden files in long format. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Hidden files are not necessarily secret or protected.",
    "solution": "def command():\n    return \"ls -la\"",
    "tests": "assert command().strip() == \"ls -la\"",
    "question": "Which statement is correct?",
    "options": [
      "The -a flag includes hidden entries.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-creating-directories-and-files",
    "track": "Developer Tools",
    "level": 1,
    "title": "Creating directories and files",
    "concept": "mkdir creates directories; touch creates an empty file if absent or updates its timestamps if present. mkdir -p creates missing parent directories.",
    "example": "mkdir -p backend/app\ntouch backend/app/main.py\n# Expected: No output on success",
    "task": "Return the command to create backend/app including missing parent directories. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Without -p a missing parent causes mkdir to fail.",
    "solution": "def command():\n    return \"mkdir -p backend/app\"",
    "tests": "assert command().strip() == \"mkdir -p backend/app\"",
    "question": "Which statement is correct?",
    "options": [
      "mkdir -p creates missing parents.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-reading-text-files",
    "track": "Developer Tools",
    "level": 1,
    "title": "Reading text files",
    "concept": "cat prints file contents. less lets you scroll through a long file. head and tail show the beginning and end. tail -f follows appended lines in a log.",
    "example": "tail -n 10 app.log\n# Expected: The final ten lines of app.log",
    "task": "Return the command to follow new lines in app.log. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Press Ctrl+C to stop following a log.",
    "solution": "def command():\n    return \"tail -f app.log\"",
    "tests": "assert command().strip() == \"tail -f app.log\"",
    "question": "Which statement is correct?",
    "options": [
      "tail -f follows appended lines.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-copying-and-moving-files",
    "track": "Developer Tools",
    "level": 1,
    "title": "Copying and moving files",
    "concept": "cp copies a file while mv moves or renames it. Use explicit destinations to avoid overwriting unintended files. cp -r copies directories recursively.",
    "example": "cp app.py app_backup.py\n# Expected: No output on success",
    "task": "Return the command to copy app.py to app_backup.py. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "mv does not preserve the original path.",
    "solution": "def command():\n    return \"cp app.py app_backup.py\"",
    "tests": "assert command().strip() == \"cp app.py app_backup.py\"",
    "question": "Which statement is correct?",
    "options": [
      "cp copies while mv moves.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-searching-text-with-grep",
    "track": "Developer Tools",
    "level": 1,
    "title": "Searching text with grep",
    "concept": "grep finds lines matching a pattern. -i ignores case and -n shows line numbers. This is useful when locating errors in backend logs.",
    "example": "grep -in error app.log\n# Expected: Example: 12:ERROR database unavailable",
    "task": "Return the command to search app.log for error, ignoring case and showing line numbers. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "grep searches text, not filenames.",
    "solution": "def command():\n    return \"grep -in error app.log\"",
    "tests": "assert command().strip() == \"grep -in error app.log\"",
    "question": "Which statement is correct?",
    "options": [
      "grep -i ignores case.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-linux-pipes",
    "track": "Developer Tools",
    "level": 1,
    "title": "Linux pipes",
    "concept": "A pipe sends standard output from one command to standard input of another. It lets small tools cooperate without intermediate files.",
    "example": "grep ERROR app.log | wc -l\n# Expected: Example: 3",
    "task": "Return the pipeline that counts lines containing ERROR in app.log. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "wc -l counts lines, not occurrences within a line.",
    "solution": "def command():\n    return \"grep ERROR app.log | wc -l\"",
    "tests": "assert command().strip() == \"grep ERROR app.log | wc -l\"",
    "question": "Which statement is correct?",
    "options": [
      "A pipe connects output to input.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-linux-file-permissions",
    "track": "Developer Tools",
    "level": 1,
    "title": "Linux file permissions",
    "concept": "Linux permissions distinguish owner, group and others. Read is r, write is w, execute is x. chmod u+x grants execute permission to the owner without changing other permissions.",
    "example": "chmod u+x start.sh\n# Expected: No output on success",
    "task": "Return the command to grant the owner execute permission on start.sh. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Avoid chmod 777 as a blanket fix.",
    "solution": "def command():\n    return \"chmod u+x start.sh\"",
    "tests": "assert command().strip() == \"chmod u+x start.sh\"",
    "question": "Which statement is correct?",
    "options": [
      "u+x adds owner execute permission.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-linux-environment-variables",
    "track": "Developer Tools",
    "level": 1,
    "title": "Linux environment variables",
    "concept": "Environment variables pass configuration to processes. export makes a shell variable available to child processes. Backend apps commonly read settings with os.getenv. Never put real secrets in practice examples.",
    "example": "export APP_ENV=development\npython -c 'import os; print(os.getenv(\"APP_ENV\"))'\n# Expected: development",
    "task": "Return the command to export APP_ENV with value development. This browser exercise checks command text; run it in Ubuntu separately for real shell practice.",
    "starter": "def command():\n    return ''",
    "hint": "Do not put spaces around the equals sign in shell assignments.",
    "solution": "def command():\n    return \"export APP_ENV=development\"",
    "tests": "assert command().strip() == \"export APP_ENV=development\"",
    "question": "Which statement is correct?",
    "options": [
      "export exposes a variable to child processes.",
      "Every Linux command requires sudo.",
      "Linux commands always modify files."
    ],
    "answer": 0,
    "packages": []
  }
];
export const devToolsOneGuides = {
  "Linux terminal and shell": {
    "why": "A terminal is the window where you type commands. A shell, such as Bash, interprets those commands. On Windows you can install Ubuntu through WSL using wsl --install in administrator PowerShell, then restart if prompted.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\npwd\nExpected: /home/learner",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Do not confuse pwd with passwd, which changes passwords.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Linux filesystem navigation": {
    "why": "Linux uses a single directory tree rooted at /. Your home directory is commonly /home/username. A relative path starts from your current directory; an absolute path starts with /.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\ncd /home/learner/projects\npwd\nExpected: /home/learner/projects",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "cd changes the current directory; it does not create one.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Listing files in Linux": {
    "why": "ls lists directory contents. The -l flag shows details and -a includes hidden entries such as .env. Combine flags as -la.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\nls -la\nExpected: Example: .env  app.py  requirements.txt",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Hidden files are not necessarily secret or protected.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Creating directories and files": {
    "why": "mkdir creates directories; touch creates an empty file if absent or updates its timestamps if present. mkdir -p creates missing parent directories.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\nmkdir -p backend/app\ntouch backend/app/main.py\nExpected: No output on success",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Without -p a missing parent causes mkdir to fail.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Reading text files": {
    "why": "cat prints file contents. less lets you scroll through a long file. head and tail show the beginning and end. tail -f follows appended lines in a log.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\ntail -n 10 app.log\nExpected: The final ten lines of app.log",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Press Ctrl+C to stop following a log.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Copying and moving files": {
    "why": "cp copies a file while mv moves or renames it. Use explicit destinations to avoid overwriting unintended files. cp -r copies directories recursively.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\ncp app.py app_backup.py\nExpected: No output on success",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "mv does not preserve the original path.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Searching text with grep": {
    "why": "grep finds lines matching a pattern. -i ignores case and -n shows line numbers. This is useful when locating errors in backend logs.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\ngrep -in error app.log\nExpected: Example: 12:ERROR database unavailable",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "grep searches text, not filenames.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Linux pipes": {
    "why": "A pipe sends standard output from one command to standard input of another. It lets small tools cooperate without intermediate files.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\ngrep ERROR app.log | wc -l\nExpected: Example: 3",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "wc -l counts lines, not occurrences within a line.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Linux file permissions": {
    "why": "Linux permissions distinguish owner, group and others. Read is r, write is w, execute is x. chmod u+x grants execute permission to the owner without changing other permissions.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\nchmod u+x start.sh\nExpected: No output on success",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Avoid chmod 777 as a blanket fix.",
      "Run the command in your own terminal when ready."
    ]
  },
  "Linux environment variables": {
    "why": "Environment variables pass configuration to processes. export makes a shell variable available to child processes. Backend apps commonly read settings with os.getenv. Never put real secrets in practice examples.",
    "how": "Try in a disposable Ubuntu practice directory. Example:\nexport APP_ENV=development\npython -c 'import os; print(os.getenv(\"APP_ENV\"))'\nExpected: development",
    "steps": [
      "Read the command and identify its arguments.",
      "Predict the output or filesystem change.",
      "Do not put spaces around the equals sign in shell assignments.",
      "Run the command in your own terminal when ready."
    ]
  }
};
