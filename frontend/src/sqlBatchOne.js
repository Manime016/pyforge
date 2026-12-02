export const sqlBatchOne = [
  {
    "id": "SQL-select-columns",
    "track": "SQL",
    "level": 1,
    "title": "SELECT columns",
    "concept": "Return employee names only. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return employee names only. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT name and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\"],[\"Ben\"],[\"Cara\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT name FROM employees ORDER BY id",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-where-equality",
    "track": "SQL",
    "level": 1,
    "title": "WHERE equality",
    "concept": "Return names of employees in IT. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return names of employees in IT. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT name and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees WHERE dept='IT' ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\"],[\"Cara\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT name FROM employees WHERE dept='IT' ORDER BY id",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-numeric-filtering",
    "track": "SQL",
    "level": 1,
    "title": "Numeric filtering",
    "concept": "Return names earning more than 50. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return names earning more than 50. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT name and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees WHERE salary>50 ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Cara\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT name FROM employees WHERE salary>50 ORDER BY id",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-order-by-descending",
    "track": "SQL",
    "level": 1,
    "title": "ORDER BY descending",
    "concept": "Return names ordered by salary descending. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return names ordered by salary descending. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT name and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees ORDER BY salary DESC\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Cara\"],[\"Ana\"],[\"Ben\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT name FROM employees ORDER BY salary DESC",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-limit-results",
    "track": "SQL",
    "level": 1,
    "title": "LIMIT results",
    "concept": "Return the two highest-paid employee names. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return the two highest-paid employee names. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT name and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees ORDER BY salary DESC LIMIT 2\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Cara\"],[\"Ana\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT name FROM employees ORDER BY salary DESC LIMIT 2",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-distinct-values",
    "track": "SQL",
    "level": 1,
    "title": "DISTINCT values",
    "concept": "Return distinct departments alphabetically. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return distinct departments alphabetically. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT DISTINCT and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT DISTINCT dept FROM employees ORDER BY dept\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"HR\"],[\"IT\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT DISTINCT dept FROM employees ORDER BY dept",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-count-aggregate",
    "track": "SQL",
    "level": 1,
    "title": "COUNT aggregate",
    "concept": "Return the number of employees. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return the number of employees. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT COUNT(*) and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT COUNT(*) FROM employees\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[3]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT COUNT(*) FROM employees",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-sum-aggregate",
    "track": "SQL",
    "level": 1,
    "title": "SUM aggregate",
    "concept": "Return total salary. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return total salary. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT SUM(salary) and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT SUM(salary) FROM employees\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[150]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT SUM(salary) FROM employees",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-group-by-department",
    "track": "SQL",
    "level": 1,
    "title": "GROUP BY department",
    "concept": "Return department and employee count ordered by department. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return department and employee count ordered by department. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT dept, and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT dept, COUNT(*) FROM employees GROUP BY dept ORDER BY dept\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"HR\",1],[\"IT\",2]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT dept, COUNT(*) FROM employees GROUP BY dept ORDER BY dept",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-having-aggregate-filter",
    "track": "SQL",
    "level": 1,
    "title": "HAVING aggregate filter",
    "concept": "Return departments with more than one employee. SQL operates on rows in a table; the query returns a result set.",
    "example": "SELECT id, name FROM employees ORDER BY id",
    "task": "Return departments with more than one employee. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "starter": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Use SELECT dept and the requested clauses.",
    "solution": "import sqlite3\nconn = sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?, ?, ?, ?)', [(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\ndef query():\n    return conn.execute(\"SELECT dept FROM employees GROUP BY dept HAVING COUNT(*)>1\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"IT\"]]",
    "question": "Which query returns the requested result?",
    "options": [
      "SELECT dept FROM employees GROUP BY dept HAVING COUNT(*)>1",
      "SELECT * FROM employees WHERE 1=0",
      "SELECT id FROM employees"
    ],
    "answer": 0,
    "packages": []
  }
];
export const sqlBatchOneGuides = {
  "SELECT columns": {
    "why": "Return employee names only. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return employee names only. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "WHERE equality": {
    "why": "Return names of employees in IT. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return names of employees in IT. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "Numeric filtering": {
    "why": "Return names earning more than 50. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return names earning more than 50. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "ORDER BY descending": {
    "why": "Return names ordered by salary descending. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return names ordered by salary descending. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "LIMIT results": {
    "why": "Return the two highest-paid employee names. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return the two highest-paid employee names. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "DISTINCT values": {
    "why": "Return distinct departments alphabetically. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return distinct departments alphabetically. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "COUNT aggregate": {
    "why": "Return the number of employees. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return the number of employees. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "SUM aggregate": {
    "why": "Return total salary. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return total salary. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "GROUP BY department": {
    "why": "Return department and employee count ordered by department. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return department and employee count ordered by department. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  },
  "HAVING aggregate filter": {
    "why": "Return departments with more than one employee. SQL operates on rows in a table; the query returns a result set.",
    "how": "Return departments with more than one employee. Edit the SQL string inside query(). Table: employees(id, name, dept, salary).",
    "steps": [
      "Inspect the table columns.",
      "Write the SQL inside conn.execute().",
      "Run the query and compare the returned rows."
    ]
  }
};
