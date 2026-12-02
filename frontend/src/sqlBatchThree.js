export const sqlBatchThree = [
  {
    "id": "SQL-insert-record",
    "track": "SQL",
    "level": 3,
    "title": "Insert record",
    "concept": "Insert item 4, Pencil, price 5.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Insert item 4, Pencil, price 5. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use INSERT INTO",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"INSERT INTO items VALUES (4,'Pencil',5)\").fetchall()",
    "tests": "query()\nassert conn.execute('SELECT price FROM items WHERE id=4').fetchone()==(5,)",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "INSERT INTO items VALUES (4,'Pencil',5)",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-update-record",
    "track": "SQL",
    "level": 3,
    "title": "Update record",
    "concept": "Change item 1 price to 15.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Change item 1 price to 15. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use UPDATE items",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"UPDATE items SET price=15 WHERE id=1\").fetchall()",
    "tests": "query()\nassert conn.execute('SELECT price FROM items WHERE id=1').fetchone()==(15,)",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "UPDATE items SET price=15 WHERE id=1",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-delete-record",
    "track": "SQL",
    "level": 3,
    "title": "Delete record",
    "concept": "Delete item 2 only.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Delete item 2 only. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use DELETE FROM",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"DELETE FROM items WHERE id=2\").fetchall()",
    "tests": "query()\nassert conn.execute('SELECT id FROM items ORDER BY id').fetchall()==[(1,),(3,)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "DELETE FROM items WHERE id=2",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-create-index",
    "track": "SQL",
    "level": 3,
    "title": "Create index",
    "concept": "Create index idx_price on price.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Create index idx_price on price. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use CREATE INDEX",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"CREATE INDEX idx_price ON items(price)\").fetchall()",
    "tests": "query()\nassert conn.execute(\"SELECT name FROM sqlite_master WHERE name='idx_price'\").fetchone()==('idx_price',)",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "CREATE INDEX idx_price ON items(price)",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-create-view",
    "track": "SQL",
    "level": 3,
    "title": "Create view",
    "concept": "Create view expensive containing items priced at least 30.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Create view expensive containing items priced at least 30. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use CREATE VIEW",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"CREATE VIEW expensive AS SELECT * FROM items WHERE price>=30\").fetchall()",
    "tests": "query()\nassert conn.execute('SELECT id FROM expensive ORDER BY id').fetchall()==[(2,),(3,)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "CREATE VIEW expensive AS SELECT * FROM items WHERE price>=30",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-dense-rank-window",
    "track": "SQL",
    "level": 3,
    "title": "Dense rank window",
    "concept": "Return names and dense price ranks descending, then id.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Return names and dense price ranks descending, then id. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use SELECT name,DENSE_RANK()",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"SELECT name,DENSE_RANK() OVER (ORDER BY price DESC) FROM items ORDER BY price DESC,id\").fetchall()",
    "tests": "assert query()==[('Book',1),('Bag',1),('Pen',2)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "SELECT name,DENSE_RANK() OVER (ORDER BY price DESC) FROM items ORDER BY price DESC,id",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-running-total-window",
    "track": "SQL",
    "level": 3,
    "title": "Running total window",
    "concept": "Return cumulative price in id order.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Return cumulative price in id order. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use SELECT SUM(price)",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"SELECT SUM(price) OVER (ORDER BY id) FROM items ORDER BY id\").fetchall()",
    "tests": "assert query()==[(10,),(40,),(70,)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "SELECT SUM(price) OVER (ORDER BY id) FROM items ORDER BY id",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-union-distinct",
    "track": "SQL",
    "level": 3,
    "title": "Union distinct",
    "concept": "Combine item names with Pen without duplicates, alphabetically.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Combine item names with Pen without duplicates, alphabetically. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use SELECT name",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"SELECT name FROM items UNION SELECT 'Pen' ORDER BY 1\").fetchall()",
    "tests": "assert query()==[('Bag',),('Book',),('Pen',)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "SELECT name FROM items UNION SELECT 'Pen' ORDER BY 1",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-null-safe-aggregate",
    "track": "SQL",
    "level": 3,
    "title": "Null safe aggregate",
    "concept": "Return zero for sum of prices where id exceeds 100.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Return zero for sum of prices where id exceeds 100. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use SELECT COALESCE(SUM(price),0)",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"SELECT COALESCE(SUM(price),0) FROM items WHERE id>100\").fetchall()",
    "tests": "assert query()==[(0,)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "SELECT COALESCE(SUM(price),0) FROM items WHERE id>100",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "SQL-conditional-aggregation",
    "track": "SQL",
    "level": 3,
    "title": "Conditional aggregation",
    "concept": "Count items priced at least 30 using CASE inside SUM.",
    "example": "SELECT name,price FROM items ORDER BY id",
    "task": "Count items priced at least 30 using CASE inside SUM. Table: items(id,name,price).",
    "starter": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    pass",
    "hint": "Use SELECT SUM(CASE",
    "solution": "import sqlite3\nconn=sqlite3.connect(':memory:')\nconn.execute('CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER)')\nconn.executemany('INSERT INTO items VALUES (?,?,?)',[(1,'Pen',10),(2,'Book',30),(3,'Bag',30)])\ndef query():\n    return conn.execute(\"SELECT SUM(CASE WHEN price>=30 THEN 1 ELSE 0 END) FROM items\").fetchall()",
    "tests": "assert query()==[(2,)]",
    "question": "Which SQL statement meets the requirement?",
    "options": [
      "SELECT * FROM items",
      "SELECT SUM(CASE WHEN price>=30 THEN 1 ELSE 0 END) FROM items",
      "SELECT COUNT(*) FROM items"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "FastAPI-sqlalchemy-create-and-refresh",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy create and refresh",
    "concept": "Persist an ORM object and return its generated primary key.",
    "example": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\n",
    "task": "Persist an ORM object and return its generated primary key.",
    "starter": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef create(name):\n    pass",
    "hint": "Persist an ORM object and return its generated primary key.",
    "solution": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef create(name):\n    with Session(engine) as s:\n        item=Item(name=name)\n        s.add(item)\n        s.commit()\n        s.refresh(item)\n        return item.id",
    "tests": "assert create('Pen')==1\nassert create('Book')==2",
    "question": "What is the intended behavior?",
    "options": [
      "Persist an ORM object and return its generated primary key.",
      "Ignore invalid data",
      "Avoid persistence and validation"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-sqlalchemy-update-by-primary-key",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy update by primary key",
    "concept": "Retrieve by primary key and commit a changed attribute.",
    "example": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\n",
    "task": "Retrieve by primary key and commit a changed attribute.",
    "starter": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef rename(id,name):\n    pass",
    "hint": "Retrieve by primary key and commit a changed attribute.",
    "solution": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef rename(id,name):\n    with Session(engine) as s:\n        item=s.get(Item,id)\n        if item is None: return False\n        item.name=name\n        s.commit()\n        return True",
    "tests": "with Session(engine) as s:\n    s.add(Item(id=1,name='Old')); s.commit()\nassert rename(1,'New')\nassert not rename(99,'X')\nwith Session(engine) as s:\n    assert s.get(Item,1).name=='New'",
    "question": "What is the intended behavior?",
    "options": [
      "Retrieve by primary key and commit a changed attribute.",
      "Ignore invalid data",
      "Avoid persistence and validation"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-sqlalchemy-delete-by-primary-key",
    "track": "FastAPI",
    "level": 3,
    "title": "SQLAlchemy delete by primary key",
    "concept": "Delete an existing ORM record and handle missing IDs.",
    "example": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\n",
    "task": "Delete an existing ORM record and handle missing IDs.",
    "starter": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef remove(id):\n    pass",
    "hint": "Delete an existing ORM record and handle missing IDs.",
    "solution": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase): pass\nclass Item(Base):\n    __tablename__='items'\n    id: Mapped[int]=mapped_column(primary_key=True)\n    name: Mapped[str]\nengine=create_engine('sqlite://')\nBase.metadata.create_all(engine)\ndef remove(id):\n    with Session(engine) as s:\n        item=s.get(Item,id)\n        if item is None: return False\n        s.delete(item)\n        s.commit()\n        return True",
    "tests": "with Session(engine) as s:\n    s.add(Item(id=1,name='Pen')); s.commit()\nassert remove(1)\nassert not remove(1)",
    "question": "What is the intended behavior?",
    "options": [
      "Delete an existing ORM record and handle missing IDs.",
      "Ignore invalid data",
      "Avoid persistence and validation"
    ],
    "answer": 0,
    "packages": [
      "sqlalchemy"
    ]
  },
  {
    "id": "FastAPI-pydantic-field-normalization",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic field normalization",
    "concept": "Normalize a name using a Pydantic v2 field validator.",
    "example": "from pydantic import BaseModel, field_validator\n",
    "task": "Normalize a name using a Pydantic v2 field validator.",
    "starter": "from pydantic import BaseModel, field_validator\nclass User(BaseModel):\n    pass",
    "hint": "Normalize a name using a Pydantic v2 field validator.",
    "solution": "from pydantic import BaseModel, field_validator\nclass User(BaseModel):\n    name: str\n    @field_validator('name')\n    @classmethod\n    def normalize(cls,v):\n        v=v.strip()\n        if not v: raise ValueError('Empty name')\n        return v",
    "tests": "assert User(name=' Ana ').name=='Ana'",
    "question": "What is the intended behavior?",
    "options": [
      "Normalize a name using a Pydantic v2 field validator.",
      "Ignore invalid data",
      "Avoid persistence and validation"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  },
  {
    "id": "FastAPI-pydantic-cross-field-validation",
    "track": "FastAPI",
    "level": 3,
    "title": "Pydantic cross field validation",
    "concept": "Validate relationships between fields after parsing.",
    "example": "from pydantic import BaseModel, model_validator, ValidationError\n",
    "task": "Validate relationships between fields after parsing.",
    "starter": "from pydantic import BaseModel, model_validator, ValidationError\nclass Range(BaseModel):\n    pass",
    "hint": "Validate relationships between fields after parsing.",
    "solution": "from pydantic import BaseModel, model_validator, ValidationError\nclass Range(BaseModel):\n    start: int\n    end: int\n    @model_validator(mode='after')\n    def check(self):\n        if self.end<self.start: raise ValueError('Invalid range')\n        return self",
    "tests": "assert Range(start=1,end=2).end==2\ntry:\n    Range(start=2,end=1)\nexcept ValidationError:\n    pass\nelse:\n    raise AssertionError('Invalid range accepted')",
    "question": "What is the intended behavior?",
    "options": [
      "Validate relationships between fields after parsing.",
      "Ignore invalid data",
      "Avoid persistence and validation"
    ],
    "answer": 0,
    "packages": [
      "pydantic"
    ]
  }
];
export const sqlBatchThreeGuides = {
  "Insert record": {
    "why": "Insert item 4, Pencil, price 5.",
    "how": "Insert item 4, Pencil, price 5. Table: items(id,name,price).",
    "steps": [
      "Use INSERT INTO",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Update record": {
    "why": "Change item 1 price to 15.",
    "how": "Change item 1 price to 15. Table: items(id,name,price).",
    "steps": [
      "Use UPDATE items",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Delete record": {
    "why": "Delete item 2 only.",
    "how": "Delete item 2 only. Table: items(id,name,price).",
    "steps": [
      "Use DELETE FROM",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Create index": {
    "why": "Create index idx_price on price.",
    "how": "Create index idx_price on price. Table: items(id,name,price).",
    "steps": [
      "Use CREATE INDEX",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Create view": {
    "why": "Create view expensive containing items priced at least 30.",
    "how": "Create view expensive containing items priced at least 30. Table: items(id,name,price).",
    "steps": [
      "Use CREATE VIEW",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Dense rank window": {
    "why": "Return names and dense price ranks descending, then id.",
    "how": "Return names and dense price ranks descending, then id. Table: items(id,name,price).",
    "steps": [
      "Use SELECT name,DENSE_RANK()",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Running total window": {
    "why": "Return cumulative price in id order.",
    "how": "Return cumulative price in id order. Table: items(id,name,price).",
    "steps": [
      "Use SELECT SUM(price)",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Union distinct": {
    "why": "Combine item names with Pen without duplicates, alphabetically.",
    "how": "Combine item names with Pen without duplicates, alphabetically. Table: items(id,name,price).",
    "steps": [
      "Use SELECT name",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Null safe aggregate": {
    "why": "Return zero for sum of prices where id exceeds 100.",
    "how": "Return zero for sum of prices where id exceeds 100. Table: items(id,name,price).",
    "steps": [
      "Use SELECT COALESCE(SUM(price),0)",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Conditional aggregation": {
    "why": "Count items priced at least 30 using CASE inside SUM.",
    "how": "Count items priced at least 30 using CASE inside SUM. Table: items(id,name,price).",
    "steps": [
      "Use SELECT SUM(CASE",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "SQLAlchemy create and refresh": {
    "why": "Persist an ORM object and return its generated primary key.",
    "how": "Persist an ORM object and return its generated primary key.",
    "steps": [
      "Persist an ORM object and return its generated primary key.",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "SQLAlchemy update by primary key": {
    "why": "Retrieve by primary key and commit a changed attribute.",
    "how": "Retrieve by primary key and commit a changed attribute.",
    "steps": [
      "Retrieve by primary key and commit a changed attribute.",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "SQLAlchemy delete by primary key": {
    "why": "Delete an existing ORM record and handle missing IDs.",
    "how": "Delete an existing ORM record and handle missing IDs.",
    "steps": [
      "Delete an existing ORM record and handle missing IDs.",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Pydantic field normalization": {
    "why": "Normalize a name using a Pydantic v2 field validator.",
    "how": "Normalize a name using a Pydantic v2 field validator.",
    "steps": [
      "Normalize a name using a Pydantic v2 field validator.",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  },
  "Pydantic cross field validation": {
    "why": "Validate relationships between fields after parsing.",
    "how": "Validate relationships between fields after parsing.",
    "steps": [
      "Validate relationships between fields after parsing.",
      "Implement the operation.",
      "Run tests and inspect results."
    ]
  }
};
