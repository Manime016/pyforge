export const sqlBatchTwo = [
  {
    "id": "SQL-inner-join",
    "track": "SQL",
    "level": 2,
    "title": "Inner join",
    "concept": "Return employee names and department locations.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return employee names and department locations. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider INNER JOIN and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT e.name,d.location FROM employees e JOIN departments d ON e.dept=d.code ORDER BY e.id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\",\"BLR\"],[\"Ben\",\"MYS\"],[\"Cara\",\"BLR\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT e.name,d.location FROM employees e JOIN departments d ON e.dept=d.code ORDER BY e.id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-left-join-unmatched",
    "track": "SQL",
    "level": 2,
    "title": "Left join unmatched",
    "concept": "Return department codes without employees.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return department codes without employees. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider LEFT JOIN UNMATCHED and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT d.code FROM departments d LEFT JOIN employees e ON d.code=e.dept WHERE e.id IS NULL\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"OPS\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT d.code FROM departments d LEFT JOIN employees e ON d.code=e.dept WHERE e.id IS NULL",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-scalar-subquery",
    "track": "SQL",
    "level": 2,
    "title": "Scalar subquery",
    "concept": "Return employees earning above average.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return employees earning above average. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider SCALAR SUBQUERY and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees WHERE salary>(SELECT AVG(salary) FROM employees) ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Cara\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT name FROM employees WHERE salary>(SELECT AVG(salary) FROM employees) ORDER BY id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-in-subquery",
    "track": "SQL",
    "level": 2,
    "title": "IN subquery",
    "concept": "Return employees in departments located in BLR.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return employees in departments located in BLR. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider IN SUBQUERY and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees WHERE dept IN (SELECT code FROM departments WHERE location='BLR') ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\"],[\"Cara\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT name FROM employees WHERE dept IN (SELECT code FROM departments WHERE location='BLR') ORDER BY id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-correlated-exists",
    "track": "SQL",
    "level": 2,
    "title": "Correlated EXISTS",
    "concept": "Return departments having at least one employee.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return departments having at least one employee. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider CORRELATED EXISTS and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT code FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.dept=d.code) ORDER BY code\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"HR\"],[\"IT\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT code FROM departments d WHERE EXISTS (SELECT 1 FROM employees e WHERE e.dept=d.code) ORDER BY code",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-case-expression",
    "track": "SQL",
    "level": 2,
    "title": "CASE expression",
    "concept": "Return name and High for salary >= 50, otherwise Low.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return name and High for salary >= 50, otherwise Low. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider CASE EXPRESSION and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT name, CASE WHEN salary>=50 THEN 'High' ELSE 'Low' END FROM employees ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\",\"High\"],[\"Ben\",\"Low\"],[\"Cara\",\"High\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT name, CASE WHEN salary>=50 THEN 'High' ELSE 'Low' END FROM employees ORDER BY id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-coalesce-fallback",
    "track": "SQL",
    "level": 2,
    "title": "COALESCE fallback",
    "concept": "Return department code and location, replacing NULL with Unknown.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return department code and location, replacing NULL with Unknown. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider COALESCE FALLBACK and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT code,COALESCE(location,'Unknown') FROM departments ORDER BY code\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"HR\",\"MYS\"],[\"IT\",\"BLR\"],[\"OPS\",\"Unknown\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT code,COALESCE(location,'Unknown') FROM departments ORDER BY code",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-between-inclusive",
    "track": "SQL",
    "level": 2,
    "title": "BETWEEN inclusive",
    "concept": "Return employees earning between 40 and 50 inclusive.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return employees earning between 40 and 50 inclusive. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider BETWEEN INCLUSIVE and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT name FROM employees WHERE salary BETWEEN 40 AND 50 ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\"],[\"Ben\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT name FROM employees WHERE salary BETWEEN 40 AND 50 ORDER BY id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-common-table-expression",
    "track": "SQL",
    "level": 2,
    "title": "Common table expression",
    "concept": "Use a CTE to select IT employees, then return their names.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Use a CTE to select IT employees, then return their names. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider COMMON TABLE EXPRESSION and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"WITH team AS (SELECT * FROM employees WHERE dept='IT') SELECT name FROM team ORDER BY id\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Ana\"],[\"Cara\"]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "WITH team AS (SELECT * FROM employees WHERE dept='IT') SELECT name FROM team ORDER BY id",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-window-row-numbering",
    "track": "SQL",
    "level": 2,
    "title": "Window row numbering",
    "concept": "Return name and salary rank using ROW_NUMBER, highest first.",
    "example": "SELECT e.name FROM employees e ORDER BY e.id",
    "task": "Return name and salary rank using ROW_NUMBER, highest first. Tables: employees(id,name,dept,salary), departments(code,location).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute('SELECT * FROM employees').fetchall()",
    "hint": "Consider WINDOW ROW NUMBERING and the expected row order.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE employees (id INTEGER, name TEXT, dept TEXT, salary INTEGER)')\nconn.executemany('INSERT INTO employees VALUES (?,?,?,?)',[(1,'Ana','IT',50),(2,'Ben','HR',40),(3,'Cara','IT',60)])\nconn.execute('CREATE TABLE departments (code TEXT, location TEXT)')\nconn.executemany('INSERT INTO departments VALUES (?,?)',[('IT','BLR'),('HR','MYS'),('OPS',None)])\ndef query():\n    return conn.execute(\"SELECT name,ROW_NUMBER() OVER (ORDER BY salary DESC) FROM employees ORDER BY salary DESC\").fetchall()",
    "tests": "assert [list(row) for row in query()] == [[\"Cara\",1],[\"Ana\",2],[\"Ben\",3]]",
    "question": "Which query satisfies the task?",
    "options": [
      "SELECT * FROM employees",
      "SELECT name,ROW_NUMBER() OVER (ORDER BY salary DESC) FROM employees ORDER BY salary DESC",
      "SELECT COUNT(*) FROM departments"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-sqlalchemy-orm-filtered-select",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy ORM filtered select",
    "concept": "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
    "example": "from sqlalchemy import create_engine, String, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass User(Base):\n    __tablename__='users'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]=mapped_column(String(50))\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\nwith Session(engine) as s:\n    s.add_all([User(name='Ana'),User(name='Ben')]); s.commit()\n",
    "task": "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
    "starter": "from sqlalchemy import create_engine, String, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass User(Base):\n    __tablename__='users'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]=mapped_column(String(50))\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\nwith Session(engine) as s:\n    s.add_all([User(name='Ana'),User(name='Ben')]); s.commit()\ndef find(name):\n    pass",
    "hint": "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
    "solution": "from sqlalchemy import create_engine, String, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass User(Base):\n    __tablename__='users'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]=mapped_column(String(50))\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\nwith Session(engine) as s:\n    s.add_all([User(name='Ana'),User(name='Ben')]); s.commit()\ndef find(name):\n    with Session(engine) as s:\n        return s.scalars(select(User).where(User.name==name)).first()",
    "tests": "assert find('Ana').name=='Ana'\nassert find('Missing') is None",
    "question": "Which library implements this behavior?",
    "options": [
      "sqlalchemy",
      "random",
      "math"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-pydantic-constrained-request-model",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic constrained request model",
    "concept": "Use Field constraints to reject invalid request data.",
    "example": "from pydantic import BaseModel, Field, ValidationError\n",
    "task": "Use Field constraints to reject invalid request data.",
    "starter": "from pydantic import BaseModel, Field, ValidationError\nclass Product(BaseModel):\n    pass",
    "hint": "Use Field constraints to reject invalid request data.",
    "solution": "from pydantic import BaseModel, Field, ValidationError\nclass Product(BaseModel):\n    name: str = Field(min_length=1)\n    price: float = Field(gt=0)",
    "tests": "assert Product(name='Book',price=10).price==10\ntry:\n    Product(name='Book',price=-1)\nexcept ValidationError:\n    pass\nelse:\n    raise AssertionError('Negative price accepted')",
    "question": "Which library implements this behavior?",
    "options": [
      "pydantic",
      "random",
      "math"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  }
];
export const sqlBatchTwoGuides = {
  "Inner join": {
    "why": "Return employee names and department locations.",
    "how": "Return employee names and department locations. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider INNER JOIN and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Left join unmatched": {
    "why": "Return department codes without employees.",
    "how": "Return department codes without employees. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider LEFT JOIN UNMATCHED and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Scalar subquery": {
    "why": "Return employees earning above average.",
    "how": "Return employees earning above average. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider SCALAR SUBQUERY and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "IN subquery": {
    "why": "Return employees in departments located in BLR.",
    "how": "Return employees in departments located in BLR. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider IN SUBQUERY and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Correlated EXISTS": {
    "why": "Return departments having at least one employee.",
    "how": "Return departments having at least one employee. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider CORRELATED EXISTS and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "CASE expression": {
    "why": "Return name and High for salary >= 50, otherwise Low.",
    "how": "Return name and High for salary >= 50, otherwise Low. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider CASE EXPRESSION and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "COALESCE fallback": {
    "why": "Return department code and location, replacing NULL with Unknown.",
    "how": "Return department code and location, replacing NULL with Unknown. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider COALESCE FALLBACK and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "BETWEEN inclusive": {
    "why": "Return employees earning between 40 and 50 inclusive.",
    "how": "Return employees earning between 40 and 50 inclusive. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider BETWEEN INCLUSIVE and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Common table expression": {
    "why": "Use a CTE to select IT employees, then return their names.",
    "how": "Use a CTE to select IT employees, then return their names. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider COMMON TABLE EXPRESSION and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Window row numbering": {
    "why": "Return name and salary rank using ROW_NUMBER, highest first.",
    "how": "Return name and salary rank using ROW_NUMBER, highest first. Tables: employees(id,name,dept,salary), departments(code,location).",
    "steps": [
      "Consider WINDOW ROW NUMBERING and the expected row order.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "SQLAlchemy ORM filtered select": {
    "why": "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
    "how": "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
    "steps": [
      "Use SQLAlchemy 2.x select and Session.scalars to retrieve an ORM object.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  },
  "Pydantic constrained request model": {
    "why": "Use Field constraints to reject invalid request data.",
    "how": "Use Field constraints to reject invalid request data.",
    "steps": [
      "Use Field constraints to reject invalid request data.",
      "Implement the requested operation.",
      "Run the assertions."
    ]
  }
};
