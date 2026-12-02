export const sqlBatchFour = [
  {
    "id": "SQL-parameterized-lookup",
    "track": "SQL",
    "level": 3,
    "title": "Parameterized lookup",
    "concept": "Return item names matching a supplied price using a bound parameter.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Return item names matching a supplied price using a bound parameter. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query(price):\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query(price):\n    return conn.execute('SELECT name FROM items WHERE price=? ORDER BY id',(price,)).fetchall()",
    "tests": "assert query(30)==[('Book',),('Bag',)]\nassert query(99)==[]",
    "question": "Which operation is required?",
    "options": [
      "Return item names matching a supplied price using a bound parameter.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-transaction-rollback",
    "track": "SQL",
    "level": 3,
    "title": "Transaction rollback",
    "concept": "Change item 1 price then roll back the change.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Change item 1 price then roll back the change. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    conn.execute('UPDATE items SET price=99 WHERE id=1')\n    conn.rollback()",
    "tests": "statements=[]\nconn.set_trace_callback(statements.append)\nquery()\nconn.set_trace_callback(None)\nassert any(s.upper().startswith('UPDATE') for s in statements), 'Perform the update before rollback'\nassert any(s.upper().startswith('ROLLBACK') for s in statements), 'Rollback the transaction'\nassert conn.execute('SELECT price FROM items WHERE id=1').fetchone()==(10,)",
    "question": "Which operation is required?",
    "options": [
      "Change item 1 price then roll back the change.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-savepoint-rollback",
    "track": "SQL",
    "level": 3,
    "title": "Savepoint rollback",
    "concept": "Insert a new item then undo only that insert using a savepoint.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Insert a new item then undo only that insert using a savepoint. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    conn.execute('SAVEPOINT trial')\n    conn.execute(\"INSERT INTO items VALUES (4,'Pencil',5)\")\n    conn.execute('ROLLBACK TO trial')\n    conn.execute('RELEASE trial')",
    "tests": "statements=[]\nconn.set_trace_callback(statements.append)\nquery()\nconn.set_trace_callback(None)\nassert any(s.upper().startswith('SAVEPOINT') for s in statements), 'Create a savepoint'\nassert any(s.upper().startswith('INSERT') for s in statements), 'Insert a row'\nassert any(s.upper().startswith('ROLLBACK TO') for s in statements), 'Rollback to the savepoint'\nassert conn.execute('SELECT COUNT(*) FROM items').fetchone()==(3,)",
    "question": "Which operation is required?",
    "options": [
      "Insert a new item then undo only that insert using a savepoint.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-unique-constraint-handling",
    "track": "SQL",
    "level": 3,
    "title": "Unique constraint handling",
    "concept": "Attempt to insert a duplicate name and return False on integrity error.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Attempt to insert a duplicate name and return False on integrity error. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    try:\n        conn.execute(\"INSERT INTO items VALUES (4,'Pen',5)\")\n    except sqlite3.IntegrityError:\n        return False\n    return True",
    "tests": "assert query() is False",
    "question": "Which operation is required?",
    "options": [
      "Attempt to insert a duplicate name and return False on integrity error.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-check-constraint-handling",
    "track": "SQL",
    "level": 3,
    "title": "Check constraint handling",
    "concept": "Reject negative prices using the database constraint.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Reject negative prices using the database constraint. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    try:\n        conn.execute(\"INSERT INTO items VALUES (4,'Pencil',-5)\")\n    except sqlite3.IntegrityError:\n        return False\n    return True",
    "tests": "assert query() is False",
    "question": "Which operation is required?",
    "options": [
      "Reject negative prices using the database constraint.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-upsert-conflict-handling",
    "track": "SQL",
    "level": 3,
    "title": "Upsert conflict handling",
    "concept": "Insert or update Pen to price 20 using SQLite ON CONFLICT.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Insert or update Pen to price 20 using SQLite ON CONFLICT. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    conn.execute(\"INSERT INTO items(name,price) VALUES ('Pen',20) ON CONFLICT(name) DO UPDATE SET price=excluded.price\")",
    "tests": "query()\nassert conn.execute(\"SELECT price FROM items WHERE name='Pen'\").fetchone()==(20,)",
    "question": "Which operation is required?",
    "options": [
      "Insert or update Pen to price 20 using SQLite ON CONFLICT.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-recursive-cte-sequence",
    "track": "SQL",
    "level": 3,
    "title": "Recursive CTE sequence",
    "concept": "Generate integers 1 through n using a recursive CTE.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Generate integers 1 through n using a recursive CTE. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query(n):\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query(n):\n    return conn.execute('WITH RECURSIVE seq(x) AS (SELECT 1 WHERE ?>=1 UNION ALL SELECT x+1 FROM seq WHERE x<?) SELECT x FROM seq',(n,n)).fetchall()",
    "tests": "assert query(3)==[(1,),(2,),(3,)]\nassert query(0)==[]",
    "question": "Which operation is required?",
    "options": [
      "Generate integers 1 through n using a recursive CTE.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-lag-previous-value",
    "track": "SQL",
    "level": 3,
    "title": "LAG previous value",
    "concept": "Return prices and previous prices ordered by id.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Return prices and previous prices ordered by id. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    return conn.execute('SELECT price,LAG(price) OVER (ORDER BY id) FROM items ORDER BY id').fetchall()",
    "tests": "assert query()==[(10,None),(30,10),(30,30)]",
    "question": "Which operation is required?",
    "options": [
      "Return prices and previous prices ordered by id.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-composite-index-creation",
    "track": "SQL",
    "level": 3,
    "title": "Composite index creation",
    "concept": "Create a composite index on price and name.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Create a composite index on price and name. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    conn.execute('CREATE INDEX idx_price_name ON items(price,name)')",
    "tests": "query()\nassert [r[2] for r in conn.execute('PRAGMA index_info(idx_price_name)')]==['price','name']",
    "question": "Which operation is required?",
    "options": [
      "Create a composite index on price and name.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "SQL-foreign-key-enforcement",
    "track": "SQL",
    "level": 3,
    "title": "Foreign key enforcement",
    "concept": "Enable foreign keys and reject an order referencing a missing item.",
    "example": "SELECT name FROM items ORDER BY id",
    "task": "Enable foreign keys and reject an order referencing a missing item. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    pass",
    "hint": "Use the SQL feature named in the title.",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT UNIQUE, price INTEGER CHECK(price>=0))')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\nconn.commit()\ndef query():\n    conn.execute('PRAGMA foreign_keys=ON')\n    conn.execute('CREATE TABLE orders (item_id INTEGER REFERENCES items(id))')\n    try:\n        conn.execute('INSERT INTO orders VALUES (99)')\n    except sqlite3.IntegrityError:\n        return False\n    return True",
    "tests": "assert query() is False",
    "question": "Which operation is required?",
    "options": [
      "Enable foreign keys and reject an order referencing a missing item.",
      "Drop all tables",
      "Ignore the database"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "FastAPI-sqlalchemy-relationship-mapping",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy relationship mapping",
    "concept": "Map a many-to-one relationship using a foreign key.",
    "example": "from sqlalchemy import ForeignKey, create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session\nclass Base(DeclarativeBase): pass\nclass Parent(Base):\n    __tablename__='parents'\n    id: Mapped[int]=mapped_column(primary_key=True)\n",
    "task": "Map a many-to-one relationship using a foreign key.",
    "starter": "from sqlalchemy import ForeignKey, create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session\nclass Base(DeclarativeBase): pass\nclass Parent(Base):\n    __tablename__='parents'\n    id: Mapped[int]=mapped_column(primary_key=True)\nclass Child(Base):\n    pass",
    "solution": "from sqlalchemy import ForeignKey, create_engine\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship, Session\nclass Base(DeclarativeBase): pass\nclass Parent(Base):\n    __tablename__='parents'\n    id: Mapped[int]=mapped_column(primary_key=True)\nclass Child(Base):\n    __tablename__='children'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    parent_id: Mapped[int]=mapped_column(ForeignKey('parents.id'))\n    parent: Mapped[Parent]=relationship()",
    "hint": "Map a many-to-one relationship using a foreign key.",
    "tests": "engine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\nwith Session(engine) as s:\n    c=Child(parent=Parent()); s.add(c); s.commit(); assert c.parent.id==c.parent_id",
    "question": "Which library provides the required API?",
    "options": [
      "sqlalchemy",
      "math",
      "random"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-sqlalchemy-transaction-rollback",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy transaction rollback",
    "concept": "Roll back uncommitted changes using Session.rollback.",
    "example": "from sqlalchemy import create_engine, text\nfrom sqlalchemy.orm import Session\nengine=create_engine('sqlite://')\nwith engine.begin() as c: c.execute(text('CREATE TABLE items (id INTEGER)'))\n",
    "task": "Roll back uncommitted changes using Session.rollback.",
    "starter": "from sqlalchemy import create_engine, text\nfrom sqlalchemy.orm import Session\nengine=create_engine('sqlite://')\nwith engine.begin() as c: c.execute(text('CREATE TABLE items (id INTEGER)'))\ndef trial():\n    pass",
    "solution": "from sqlalchemy import create_engine, text\nfrom sqlalchemy.orm import Session\nengine=create_engine('sqlite://')\nwith engine.begin() as c: c.execute(text('CREATE TABLE items (id INTEGER)'))\ndef trial():\n    with Session(engine) as s:\n        s.execute(text('INSERT INTO items VALUES (1)'))\n        s.rollback()",
    "hint": "Roll back uncommitted changes using Session.rollback.",
    "tests": "trial()\nwith Session(engine) as s: assert s.scalar(text('SELECT COUNT(*) FROM items'))==0",
    "question": "Which library provides the required API?",
    "options": [
      "sqlalchemy",
      "math",
      "random"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-pydantic-nested-request-schema",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic nested request schema",
    "concept": "Parse nested dictionaries into typed Pydantic models.",
    "example": "from pydantic import BaseModel\nclass Address(BaseModel):\n    city: str\n",
    "task": "Parse nested dictionaries into typed Pydantic models.",
    "starter": "from pydantic import BaseModel\nclass Address(BaseModel):\n    city: str\nclass User(BaseModel):\n    pass",
    "solution": "from pydantic import BaseModel\nclass Address(BaseModel):\n    city: str\nclass User(BaseModel):\n    name: str\n    address: Address",
    "hint": "Parse nested dictionaries into typed Pydantic models.",
    "tests": "assert User(name='Ana',address={'city':'BLR'}).address.city=='BLR'",
    "question": "Which library provides the required API?",
    "options": [
      "pydantic",
      "math",
      "random"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  },
  {
    "id": "FastAPI-pydantic-response-serialization",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic response serialization",
    "concept": "Exclude sensitive fields when serializing a model.",
    "example": "from pydantic import BaseModel\nclass User(BaseModel):\n    name: str\n    password: str\n",
    "task": "Exclude sensitive fields when serializing a model.",
    "starter": "from pydantic import BaseModel\nclass User(BaseModel):\n    name: str\n    password: str\ndef public(user):\n    pass",
    "solution": "from pydantic import BaseModel\nclass User(BaseModel):\n    name: str\n    password: str\ndef public(user):\n    return user.model_dump(exclude={'password'})",
    "hint": "Exclude sensitive fields when serializing a model.",
    "tests": "assert public(User(name='Ana',password='secret'))=={'name':'Ana'}",
    "question": "Which library provides the required API?",
    "options": [
      "pydantic",
      "math",
      "random"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  },
  {
    "id": "FastAPI-pydantic-orm-attribute-conversion",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic ORM attribute conversion",
    "concept": "Validate attribute-based objects into response schemas.",
    "example": "from pydantic import BaseModel, ConfigDict\nclass Record:\n    id=1\n    name='Ana'\n",
    "task": "Validate attribute-based objects into response schemas.",
    "starter": "from pydantic import BaseModel, ConfigDict\nclass Record:\n    id=1\n    name='Ana'\nclass Response(BaseModel):\n    pass",
    "solution": "from pydantic import BaseModel, ConfigDict\nclass Record:\n    id=1\n    name='Ana'\nclass Response(BaseModel):\n    model_config=ConfigDict(from_attributes=True)\n    id: int\n    name: str",
    "hint": "Validate attribute-based objects into response schemas.",
    "tests": "assert Response.model_validate(Record()).model_dump()=={'id':1,'name':'Ana'}",
    "question": "Which library provides the required API?",
    "options": [
      "pydantic",
      "math",
      "random"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  }
];
export const sqlBatchFourGuides = {
  "Parameterized lookup": {
    "why": "Return item names matching a supplied price using a bound parameter.",
    "how": "Return item names matching a supplied price using a bound parameter. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Transaction rollback": {
    "why": "Change item 1 price then roll back the change.",
    "how": "Change item 1 price then roll back the change. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Savepoint rollback": {
    "why": "Insert a new item then undo only that insert using a savepoint.",
    "how": "Insert a new item then undo only that insert using a savepoint. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Unique constraint handling": {
    "why": "Attempt to insert a duplicate name and return False on integrity error.",
    "how": "Attempt to insert a duplicate name and return False on integrity error. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Check constraint handling": {
    "why": "Reject negative prices using the database constraint.",
    "how": "Reject negative prices using the database constraint. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Upsert conflict handling": {
    "why": "Insert or update Pen to price 20 using SQLite ON CONFLICT.",
    "how": "Insert or update Pen to price 20 using SQLite ON CONFLICT. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Recursive CTE sequence": {
    "why": "Generate integers 1 through n using a recursive CTE.",
    "how": "Generate integers 1 through n using a recursive CTE. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "LAG previous value": {
    "why": "Return prices and previous prices ordered by id.",
    "how": "Return prices and previous prices ordered by id. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Composite index creation": {
    "why": "Create a composite index on price and name.",
    "how": "Create a composite index on price and name. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "Foreign key enforcement": {
    "why": "Enable foreign keys and reject an order referencing a missing item.",
    "how": "Enable foreign keys and reject an order referencing a missing item. Table: items(id,name,price).",
    "steps": [
      "Inspect the provided schema and setup.",
      "Use the SQL feature named in the title.",
      "Run the assertions to verify the result."
    ]
  },
  "SQLAlchemy relationship mapping": {
    "why": "Map a many-to-one relationship using a foreign key.",
    "how": "Map a many-to-one relationship using a foreign key.",
    "steps": [
      "Inspect the provided schema and setup.",
      "Map a many-to-one relationship using a foreign key.",
      "Run the assertions to verify the result."
    ]
  },
  "SQLAlchemy transaction rollback": {
    "why": "Roll back uncommitted changes using Session.rollback.",
    "how": "Roll back uncommitted changes using Session.rollback.",
    "steps": [
      "Inspect the provided schema and setup.",
      "Roll back uncommitted changes using Session.rollback.",
      "Run the assertions to verify the result."
    ]
  },
  "Pydantic nested request schema": {
    "why": "Parse nested dictionaries into typed Pydantic models.",
    "how": "Parse nested dictionaries into typed Pydantic models.",
    "steps": [
      "Inspect the provided schema and setup.",
      "Parse nested dictionaries into typed Pydantic models.",
      "Run the assertions to verify the result."
    ]
  },
  "Pydantic response serialization": {
    "why": "Exclude sensitive fields when serializing a model.",
    "how": "Exclude sensitive fields when serializing a model.",
    "steps": [
      "Inspect the provided schema and setup.",
      "Exclude sensitive fields when serializing a model.",
      "Run the assertions to verify the result."
    ]
  },
  "Pydantic ORM attribute conversion": {
    "why": "Validate attribute-based objects into response schemas.",
    "how": "Validate attribute-based objects into response schemas.",
    "steps": [
      "Inspect the provided schema and setup.",
      "Validate attribute-based objects into response schemas.",
      "Run the assertions to verify the result."
    ]
  }
};
