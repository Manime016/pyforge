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

 devToolsThree.push(...[
  {
    "id": "Developer Tools-postman-request-methods",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman request methods",
    "concept": "HTTP methods express intent: GET reads, POST creates, PATCH partially updates, DELETE removes. In Postman select the method and URL before Send; inspect status and response body.",
    "example": "GET http://localhost:8000/tasks/7\n# Expected: 200 with task JSON",
    "task": "Return the method for read, create, update and remove.",
    "starter": "def method(action):\n    pass",
    "hint": "HTTP methods express intent: GET reads, POST creates, PATCH partially updates, DELETE removes. In Postman select the method and URL before Send; inspect status and response body.",
    "solution": "def method(action):\n    return {'read':'GET','create':'POST','update':'PATCH','remove':'DELETE'}[action]",
    "tests": "assert method('read')=='GET'\nassert method('create')=='POST'\nassert method('update')=='PATCH'\nassert method('remove')=='DELETE'",
    "question": "Which method normally performs a partial update?",
    "options": [
      "GET",
      "PATCH",
      "DELETE"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-query-parameters",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman query parameters",
    "concept": "Query parameters filter a collection without changing its resource path. Postman's Params tab URL-encodes values; spaces and ampersands must not be concatenated raw.",
    "example": "GET /tasks?status=open&limit=10",
    "task": "Build a query string using urllib.parse.urlencode.",
    "starter": "def query(params):\n    pass",
    "hint": "Query parameters filter a collection without changing its resource path. Postman's Params tab URL-encodes values; spaces and ampersands must not be concatenated raw.",
    "solution": "def query(params):\n    from urllib.parse import urlencode\n    return urlencode(params)",
    "tests": "assert query({'q':'a & b'})=='q=a+%26+b'\nassert query({})==''",
    "question": "Why encode query values?",
    "options": [
      "Preserve reserved characters as data",
      "Encrypt the URL",
      "Change GET to POST"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-json-request-body",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman JSON request body",
    "concept": "Choose Body → raw → JSON. Content-Type tells the server how to parse bytes; Pydantic validates the resulting fields. A malformed or invalid request may return 422 in FastAPI.",
    "example": "POST /tasks\nContent-Type: application/json\n\n{\"title\":\"Learn\"}",
    "task": "Serialize a task dictionary to JSON with title and completed=false.",
    "starter": "def body(title):\n    pass",
    "hint": "Choose Body → raw → JSON. Content-Type tells the server how to parse bytes; Pydantic validates the resulting fields. A malformed or invalid request may return 422 in FastAPI.",
    "solution": "def body(title):\n    import json\n    return json.dumps({'title':title,'completed':False})",
    "tests": "import json\nassert json.loads(body('Learn'))=={'title':'Learn','completed':False}\nassert json.loads(body('a\"b'))['title']=='a\"b'",
    "question": "Which header identifies JSON?",
    "options": [
      "Accept-Language",
      "Content-Type",
      "Authorization"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-bearer-authentication",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman bearer authentication",
    "concept": "In Authorization choose Bearer Token and paste the access token, not the password. The request carries Authorization: Bearer token. Never share real tokens in exported collections.",
    "example": "Authorization: Bearer example-token",
    "task": "Construct an authorization header; reject empty tokens.",
    "starter": "def headers(token):\n    pass",
    "hint": "In Authorization choose Bearer Token and paste the access token, not the password. The request carries Authorization: Bearer token. Never share real tokens in exported collections.",
    "solution": "def headers(token):\n    if not token.strip(): raise ValueError('empty token')\n    return {'Authorization':'Bearer '+token}",
    "tests": "assert headers('abc')=={'Authorization':'Bearer abc'}\ntry: headers(' ')\nexcept ValueError: pass\nelse: raise AssertionError('empty accepted')",
    "question": "What belongs in a Bearer header?",
    "options": [
      "Database password",
      "Access token",
      "Username only"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-environment-variables",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman environment variables",
    "concept": "An environment stores values such as base_url and token. Use {{base_url}}/tasks to switch local and deployed servers without editing every request. Keep secrets local.",
    "example": "{{base_url}}/tasks\n# base_url = http://localhost:8000",
    "task": "Resolve placeholders using a dictionary; reject missing variables.",
    "starter": "def resolve(template,env):\n    pass",
    "hint": "An environment stores values such as base_url and token. Use {{base_url}}/tasks to switch local and deployed servers without editing every request. Keep secrets local.",
    "solution": "def resolve(template,env):\n    import re\n    return re.sub(r'\\{\\{(\\w+)\\}\\}',lambda m:env[m.group(1)],template)",
    "tests": "assert resolve('{{base_url}}/tasks',{'base_url':'http://localhost:8000'})=='http://localhost:8000/tasks'\nassert resolve('plain',{})=='plain'",
    "question": "Why use environments?",
    "options": [
      "Reuse requests across servers",
      "Disable validation",
      "Replace database migrations"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-response-assertions",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman response assertions",
    "concept": "Post-response scripts use JavaScript pm.test and pm.expect. Check status, JSON fields and error cases, not just whether Send returned something.",
    "example": "pm.test('Created', () => pm.response.to.have.status(201));\npm.test('Has ID', () => pm.expect(pm.response.json().id).to.be.a('number'));",
    "task": "Implement the equivalent Python check for a created response with positive integer id.",
    "starter": "def valid(status,body):\n    pass",
    "hint": "Post-response scripts use JavaScript pm.test and pm.expect. Check status, JSON fields and error cases, not just whether Send returned something.",
    "solution": "def valid(status,body):\n    return status==201 and type(body.get('id')) is int and body['id']>0",
    "tests": "assert valid(201,{'id':2})\nassert not valid(200,{'id':2})\nassert not valid(201,{'id':True})",
    "question": "What should an assertion check?",
    "options": [
      "Only response color",
      "Expected status and data",
      "Only URL length"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-chained-requests",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman chained requests",
    "concept": "A login request returns a token used by later requests. In a post-response script save the token to an environment variable; use it in the next request. Do not log secrets.",
    "example": "pm.environment.set('token', pm.response.json().access_token);",
    "task": "Extract a nonempty access_token from a successful response; reject failures.",
    "starter": "def extract(status,data):\n    pass",
    "hint": "A login request returns a token used by later requests. In a post-response script save the token to an environment variable; use it in the next request. Do not log secrets.",
    "solution": "def extract(status,data):\n    token=data.get('access_token')\n    if status!=200 or not isinstance(token,str) or not token.strip(): raise ValueError('login failed')\n    return token",
    "tests": "assert extract(200,{'access_token':'abc'})=='abc'\ntry: extract(401,{})\nexcept ValueError: pass\nelse: raise AssertionError('accepted failure')",
    "question": "When should a token be saved?",
    "options": [
      "After successful login",
      "Before sending credentials",
      "After any error"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-postman-collection-runner",
    "track": "Developer Tools",
    "level": 1,
    "title": "Postman collection runner",
    "concept": "Collections group requests into workflows. Runner executes them in order with an environment; use a test account and isolated database for destructive requests.",
    "example": "Register → Login → Create task → List tasks → Delete task",
    "task": "Return names of failed requests from (name,status,expected) tuples.",
    "starter": "def failures(results):\n    pass",
    "hint": "Collections group requests into workflows. Runner executes them in order with an environment; use a test account and isolated database for destructive requests.",
    "solution": "def failures(results):\n    return [name for name,status,expected in results if status!=expected]",
    "tests": "assert failures([('login',200,200),('create',500,201)])==['create']\nassert failures([])==[]",
    "question": "Where should destructive tests run?",
    "options": [
      "Production customer data",
      "Isolated test environment",
      "Any random server"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-assertions",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest assertions",
    "concept": "pytest discovers test_*.py and test functions. Assertions express expected behavior; failure reports show the actual and expected values. Run python -m pytest -q from project root.",
    "example": "def test_total():\n    assert sum([2,3]) == 5",
    "task": "Write a test function checking total for normal and empty lists.",
    "starter": "def total(values):\n    return sum(values)\ndef test_total():\n    pass",
    "hint": "pytest discovers test_*.py and test functions. Assertions express expected behavior; failure reports show the actual and expected values. Run python -m pytest -q from project root.",
    "solution": "def total(values):\n    return sum(values)\ndef test_total():\n    assert total([2,3])==5\n    assert total([])==0",
    "tests": "test_total()\noriginal=total\ntry:\n    total=lambda values:99\n    try: test_total()\n    except AssertionError: pass\n    else: raise AssertionError('test missed bug')\nfinally: total=original",
    "question": "What makes a useful test?",
    "options": [
      "It detects incorrect behavior",
      "It always passes",
      "It prints a message only"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-exception-tests",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest exception tests",
    "concept": "pytest.raises checks that an operation raises the expected exception. Put only the operation expected to fail inside the context manager.",
    "example": "import pytest\nwith pytest.raises(ValueError):\n    int('bad')",
    "task": "Implement positive integer validation and test rejection of zero.",
    "starter": "import pytest\ndef positive(n):\n    pass\ndef test_invalid():\n    pass",
    "hint": "pytest.raises checks that an operation raises the expected exception. Put only the operation expected to fail inside the context manager.",
    "solution": "import pytest\ndef positive(n):\n    if n<=0: raise ValueError('positive required')\n    return n\ndef test_invalid():\n    with pytest.raises(ValueError): positive(0)",
    "tests": "test_invalid()\nassert positive(2)==2",
    "question": "What if no exception is raised?",
    "options": [
      "Test fails",
      "Test passes",
      "pytest exits silently"
    ],
    "answer": 0,
    "packages": [
      "pytest"
    ]
  },
  {
    "id": "Developer Tools-pytest-parametrization",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest parametrization",
    "concept": "Parametrization runs the same test with multiple input/output pairs and reports each case separately. Include boundary cases, not just happy paths.",
    "example": "@pytest.mark.parametrize('n,expected', [(0,0),(2,4),(-2,4)])\ndef test_square(n,expected):\n    assert n*n==expected",
    "task": "Write a parametrized test for absolute value using negative, zero and positive inputs.",
    "starter": "import pytest\n# TODO: decorator and test function",
    "hint": "Parametrization runs the same test with multiple input/output pairs and reports each case separately. Include boundary cases, not just happy paths.",
    "solution": "import pytest\n@pytest.mark.parametrize('n,expected',[(-3,3),(0,0),(4,4)])\ndef test_abs(n,expected):\n    assert abs(n)==expected",
    "tests": "test_abs(-3,3)\ntest_abs(0,0)\ntest_abs(4,4)\nassert hasattr(test_abs,'pytestmark')",
    "question": "Why parametrize?",
    "options": [
      "Run distinct cases with one test definition",
      "Skip edge cases",
      "Hide failures"
    ],
    "answer": 0,
    "packages": [
      "pytest"
    ]
  },
  {
    "id": "Developer Tools-pytest-fixtures",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest fixtures",
    "concept": "Fixtures supply reusable setup through function parameters. Default scope is per test, preventing mutable state from leaking. yield fixtures can clean up after a test.",
    "example": "@pytest.fixture\ndef cart():\n    return []\ndef test_cart(cart):\n    cart.append('book')\n    assert len(cart)==1",
    "task": "Create a fixture returning a fresh dictionary and a test adding an item.",
    "starter": "import pytest\n# TODO",
    "hint": "Fixtures supply reusable setup through function parameters. Default scope is per test, preventing mutable state from leaking. yield fixtures can clean up after a test.",
    "solution": "import pytest\n@pytest.fixture\ndef cart():\n    return {}\ndef test_cart(cart):\n    cart['book']=1\n    assert cart['book']==1",
    "tests": "assert hasattr(cart,'_pytestfixturefunction') or hasattr(cart,'_fixture_function')\ntest_cart({})",
    "question": "Default fixture scope?",
    "options": [
      "Session",
      "Function",
      "Global"
    ],
    "answer": 1,
    "packages": [
      "pytest"
    ]
  },
  {
    "id": "Developer Tools-pytest-temporary-files",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest temporary files",
    "concept": "tmp_path provides a unique pathlib.Path directory per test. Use it instead of overwriting real application files.",
    "example": "def test_save(tmp_path):\n    p=tmp_path/'data.txt'\n    p.write_text('hello')\n    assert p.read_text()=='hello'",
    "task": "Write a round-trip test for JSON data using a supplied temporary directory.",
    "starter": "def test_save(tmp_path):\n    pass",
    "hint": "tmp_path provides a unique pathlib.Path directory per test. Use it instead of overwriting real application files.",
    "solution": "def test_save(tmp_path):\n    import json\n    p=tmp_path/'data.json'\n    p.write_text(json.dumps({'count':2}))\n    assert json.loads(p.read_text())=={'count':2}",
    "tests": "from tempfile import TemporaryDirectory\nfrom pathlib import Path\nwith TemporaryDirectory() as d:\n    test_save(Path(d))\n    assert (Path(d)/'data.json').exists()",
    "question": "Why use tmp_path?",
    "options": [
      "Avoid touching real files",
      "Share state across tests",
      "Disable file writes"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-mocking-dependencies",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest mocking dependencies",
    "concept": "Mock external calls to make tests deterministic and avoid network or payment side effects. Assert the dependency was called with the correct arguments.",
    "example": "from unittest.mock import Mock\nsender=Mock(return_value=True)\nassert sender('event')\nsender.assert_called_once_with('event')",
    "task": "Implement deliver using an injected sender and test its call.",
    "starter": "from unittest.mock import Mock\ndef deliver(sender,event):\n    pass",
    "hint": "Mock external calls to make tests deterministic and avoid network or payment side effects. Assert the dependency was called with the correct arguments.",
    "solution": "from unittest.mock import Mock\ndef deliver(sender,event):\n    return sender(event)",
    "tests": "sender=Mock(return_value=True)\nassert deliver(sender,'e1') is True\nsender.assert_called_once_with('e1')",
    "question": "Why inject a sender?",
    "options": [
      "Test without real network calls",
      "Make HTTP faster automatically",
      "Avoid assertions"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-monkeypatch-environment",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest monkeypatch environment",
    "concept": "monkeypatch.setenv temporarily changes environment variables and restores them after the test. Read configuration at call time when testing changes.",
    "example": "def test_config(monkeypatch):\n    monkeypatch.setenv('MODE','test')\n    assert os.getenv('MODE')=='test'",
    "task": "Read APP_MODE with default dev; test an override.",
    "starter": "import os\ndef mode():\n    pass\ndef test_mode(monkeypatch):\n    pass",
    "hint": "monkeypatch.setenv temporarily changes environment variables and restores them after the test. Read configuration at call time when testing changes.",
    "solution": "import os\ndef mode():\n    return os.getenv('APP_MODE','dev')\ndef test_mode(monkeypatch):\n    monkeypatch.setenv('APP_MODE','test')\n    assert mode()=='test'",
    "tests": "from unittest.mock import patch\nwith patch.dict(os.environ,{},clear=True): assert mode()=='dev'\nwith patch.dict(os.environ,{'APP_MODE':'test'}): assert mode()=='test'",
    "question": "What does monkeypatch restore?",
    "options": [
      "Temporary changes",
      "Database backups",
      "Git commits"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-database-isolation",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest database isolation",
    "concept": "Tests must not mutate production databases. SQLite in-memory databases are useful for isolated tests; each connection has its own database unless sharing is configured.",
    "example": "import sqlite3\nwith sqlite3.connect(':memory:') as db:\n    db.execute('CREATE TABLE tasks(id INTEGER)')",
    "task": "Create an isolated database, insert a row and return its count; close the connection.",
    "starter": "def count_tasks():\n    pass",
    "hint": "Tests must not mutate production databases. SQLite in-memory databases are useful for isolated tests; each connection has its own database unless sharing is configured.",
    "solution": "def count_tasks():\n    import sqlite3\n    db=sqlite3.connect(':memory:')\n    try:\n        db.execute('CREATE TABLE tasks(id INTEGER)')\n        db.execute('INSERT INTO tasks VALUES (1)')\n        return db.execute('SELECT COUNT(*) FROM tasks').fetchone()[0]\n    finally: db.close()",
    "tests": "assert count_tasks()==1\nassert count_tasks()==1",
    "question": "Why isolate databases?",
    "options": [
      "Avoid modifying real records",
      "Avoid SQL entirely",
      "Share all test data"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-fastapi-testclient",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest FastAPI TestClient",
    "concept": "TestClient calls an ASGI application in process without a live server. Install fastapi and httpx locally; assert status and JSON. Browser exercise models response assertions rather than running TestClient.",
    "example": "from fastapi.testclient import TestClient\nclient=TestClient(app)\nr=client.get('/health')\nassert r.status_code==200\nassert r.json()=={'status':'ok'}",
    "task": "Validate the health endpoint response represented by status and JSON.",
    "starter": "def healthy(status,data):\n    pass",
    "hint": "TestClient calls an ASGI application in process without a live server. Install fastapi and httpx locally; assert status and JSON. Browser exercise models response assertions rather than running TestClient.",
    "solution": "def healthy(status,data):\n    return status==200 and data.get('status')=='ok'",
    "tests": "assert healthy(200,{'status':'ok'})\nassert not healthy(503,{'status':'ok'})\nassert not healthy(200,{})",
    "question": "Does TestClient require a live Uvicorn server?",
    "options": [
      "Yes",
      "No",
      "Only for GET"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-dependency-overrides",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest dependency overrides",
    "concept": "FastAPI dependency_overrides maps the original dependency function to a test replacement. Clear overrides in finally so subsequent tests use normal dependencies.",
    "example": "app.dependency_overrides[get_db]=test_db\ntry:\n    # run request\n    pass\nfinally:\n    app.dependency_overrides.clear()",
    "task": "Run a callback with a temporary dictionary override, restoring the previous value even on error.",
    "starter": "def run_override(mapping,key,value,callback):\n    pass",
    "hint": "FastAPI dependency_overrides maps the original dependency function to a test replacement. Clear overrides in finally so subsequent tests use normal dependencies.",
    "solution": "def run_override(mapping,key,value,callback):\n    old=mapping.copy()\n    mapping[key]=value\n    try: return callback()\n    finally:\n        mapping.clear()\n        mapping.update(old)",
    "tests": "m={'db':'real'}\nassert run_override(m,'db','test',lambda:m['db'])=='test'\nassert m=={'db':'real'}",
    "question": "Why restore overrides?",
    "options": [
      "Prevent test leakage",
      "Speed up SQL",
      "Disable authentication"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-regression-testing",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest regression testing",
    "concept": "A regression test reproduces a bug before the fix and stays in the suite afterwards. Test boundaries such as exact available stock and insufficient stock.",
    "example": "def test_exact_stock():\n    assert reserve(5,5)==0",
    "task": "Implement reserve with validation and test exact stock and insufficient stock.",
    "starter": "def reserve(stock,qty):\n    pass",
    "hint": "A regression test reproduces a bug before the fix and stays in the suite afterwards. Test boundaries such as exact available stock and insufficient stock.",
    "solution": "def reserve(stock,qty):\n    if qty<=0 or qty>stock: raise ValueError('invalid quantity')\n    return stock-qty",
    "tests": "assert reserve(5,5)==0\nassert reserve(5,2)==3\ntry: reserve(5,6)\nexcept ValueError: pass\nelse: raise AssertionError('oversold')",
    "question": "What is a regression test for?",
    "options": [
      "Prevent a known bug returning",
      "Measure only speed",
      "Replace source control"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pytest-coverage-interpretation",
    "track": "Developer Tools",
    "level": 2,
    "title": "pytest coverage interpretation",
    "concept": "Coverage measures executed code, not correctness. Branch coverage tracks decision paths. Locally install pytest-cov and run python -m pytest --cov=app --cov-branch.",
    "example": "if valid:\n    return 200\nreturn 400\n# test both outcomes",
    "task": "Calculate percentage of unique covered lines out of total lines.",
    "starter": "def coverage(lines,total):\n    pass",
    "hint": "Coverage measures executed code, not correctness. Branch coverage tracks decision paths. Locally install pytest-cov and run python -m pytest --cov=app --cov-branch.",
    "solution": "def coverage(lines,total):\n    return 100*len(set(lines))/total if total else 0",
    "tests": "assert coverage([1,1,2],4)==50\nassert coverage([],0)==0",
    "question": "Does 100% coverage guarantee no bugs?",
    "options": [
      "Yes",
      "No",
      "Only in FastAPI"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-migration-purpose",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic migration purpose",
    "concept": "A migration is a versioned database schema change. SQLAlchemy models describe desired structure; changing a model alone does not alter existing tables. Alembic records applied revisions.",
    "example": "alembic init alembic\nalembic revision -m \"create tasks\"",
    "task": "Simulate adding a column to a schema without mutating the input.",
    "starter": "def add_column(columns,name):\n    pass",
    "hint": "A migration is a versioned database schema change. SQLAlchemy models describe desired structure; changing a model alone does not alter existing tables. Alembic records applied revisions.",
    "solution": "def add_column(columns,name):\n    if name in columns: raise ValueError('duplicate')\n    return columns+[name]",
    "tests": "old=['id']\nassert add_column(old,'title')==['id','title']\nassert old==['id']",
    "question": "Does changing a model migrate existing tables?",
    "options": [
      "Yes",
      "No",
      "Only with JWT"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-metadata-configuration",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic metadata configuration",
    "concept": "In alembic/env.py import Base and all model modules, then set target_metadata=Base.metadata. Autogenerate compares metadata with the connected database; review the generated file.",
    "example": "from app.database import Base\nfrom app import models\ntarget_metadata = Base.metadata",
    "task": "Find added and removed column names between database and desired schema.",
    "starter": "def diff(current,desired):\n    pass",
    "hint": "In alembic/env.py import Base and all model modules, then set target_metadata=Base.metadata. Autogenerate compares metadata with the connected database; review the generated file.",
    "solution": "def diff(current,desired):\n    return sorted(set(desired)-set(current)),sorted(set(current)-set(desired))",
    "tests": "assert diff(['id','old'],['id','title'])==(['title'],['old'])\nassert diff(['id'],['id'])==([],[])",
    "question": "Why import model modules?",
    "options": [
      "Populate metadata",
      "Start Uvicorn",
      "Generate passwords"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-revision-generation",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic revision generation",
    "concept": "Run alembic revision --autogenerate -m 'add title' after updating models. Review operations: renames can be interpreted as drop/add, which risks data loss.",
    "example": "alembic revision --autogenerate -m \"add title\"",
    "task": "Flag destructive operations in a proposed migration list.",
    "starter": "def risky(operations):\n    pass",
    "hint": "Run alembic revision --autogenerate -m 'add title' after updating models. Review operations: renames can be interpreted as drop/add, which risks data loss.",
    "solution": "def risky(operations):\n    return [op for op in operations if op in ('drop_table','drop_column')]",
    "tests": "assert risky(['add_column','drop_column'])==['drop_column']\nassert risky(['create_table'])==[]",
    "question": "Should autogenerated migrations be reviewed?",
    "options": [
      "Always",
      "Never",
      "Only on Windows"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-upgrade-and-revision-order",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic upgrade and revision order",
    "concept": "alembic upgrade head applies pending revisions in dependency order. alembic current reports the database revision. Revision identifiers are not timestamps or sortable sequence numbers.",
    "example": "alembic current\nalembic upgrade head",
    "task": "Given ordered revision IDs and current ID (None for base), return pending revisions.",
    "starter": "def pending(revisions,current):\n    pass",
    "hint": "alembic upgrade head applies pending revisions in dependency order. alembic current reports the database revision. Revision identifiers are not timestamps or sortable sequence numbers.",
    "solution": "def pending(revisions,current):\n    return revisions[:] if current is None else revisions[revisions.index(current)+1:]",
    "tests": "assert pending(['a','c','b'],'a')==['c','b']\nassert pending(['a'],None)==['a']\nassert pending(['a'],'a')==[]",
    "question": "What does head mean?",
    "options": [
      "Latest revision on a branch",
      "First migration",
      "Database password"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-downgrade",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic downgrade",
    "concept": "downgrade reverses a migration when a downgrade function exists. Dropping a column may permanently lose data even if the schema can be restored. Test on disposable databases.",
    "example": "alembic downgrade -1\n# review downgrade() before executing",
    "task": "Simulate reverting the last revision in an applied list.",
    "starter": "def revert(applied):\n    pass",
    "hint": "downgrade reverses a migration when a downgrade function exists. Dropping a column may permanently lose data even if the schema can be restored. Test on disposable databases.",
    "solution": "def revert(applied):\n    return applied[:-1]",
    "tests": "assert revert(['a','b'])==['a']\nassert revert([])==[]",
    "question": "Does downgrade always restore deleted data?",
    "options": [
      "Yes",
      "No",
      "Only with SQLite"
    ],
    "answer": 1,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-create-table-migration",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic create table migration",
    "concept": "upgrade uses op.create_table with SQLAlchemy column definitions; downgrade may drop the table. Browser exercise executes equivalent SQLite DDL, not Alembic CLI.",
    "example": "op.create_table('tasks', sa.Column('id', sa.Integer(), primary_key=True))",
    "task": "Create tasks table with integer primary key and required title using sqlite3 connection.",
    "starter": "def upgrade(db):\n    pass",
    "hint": "upgrade uses op.create_table with SQLAlchemy column definitions; downgrade may drop the table. Browser exercise executes equivalent SQLite DDL, not Alembic CLI.",
    "solution": "def upgrade(db):\n    db.execute('CREATE TABLE tasks(id INTEGER PRIMARY KEY, title TEXT NOT NULL)')",
    "tests": "import sqlite3\ndb=sqlite3.connect(':memory:')\nupgrade(db)\ndb.execute(\"INSERT INTO tasks VALUES (1,'Learn')\")\nassert db.execute('SELECT title FROM tasks').fetchone()==('Learn',)\ndb.close()",
    "question": "What does upgrade contain?",
    "options": [
      "Forward schema operations",
      "HTTP routes",
      "JWT claims"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-add-column-migration",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic add column migration",
    "concept": "Use op.add_column to extend an existing table. Existing rows need a valid value for a new NOT NULL column; a server default or staged backfill can provide it.",
    "example": "op.add_column('tasks', sa.Column('completed', sa.Boolean(), nullable=False, server_default=sa.false()))",
    "task": "Add completed integer column with default 0 to existing SQLite tasks table.",
    "starter": "def upgrade(db):\n    pass",
    "hint": "Use op.add_column to extend an existing table. Existing rows need a valid value for a new NOT NULL column; a server default or staged backfill can provide it.",
    "solution": "def upgrade(db):\n    db.execute('ALTER TABLE tasks ADD COLUMN completed INTEGER NOT NULL DEFAULT 0')",
    "tests": "import sqlite3\ndb=sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE tasks(id INTEGER)')\ndb.execute('INSERT INTO tasks VALUES (1)')\nupgrade(db)\nassert db.execute('SELECT completed FROM tasks').fetchone()==(0,)\ndb.close()",
    "question": "Why provide a default?",
    "options": [
      "Existing rows need a value",
      "To delete existing rows",
      "To bypass migrations"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-data-backfill",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic data backfill",
    "concept": "For a new required field, add it nullable, populate existing records, then enforce NOT NULL in a later operation. SQLite may require batch table recreation for constraint changes.",
    "example": "op.execute(\"UPDATE users SET status='active' WHERE status IS NULL\")",
    "task": "Backfill only missing status values in a SQLite users table.",
    "starter": "def backfill(db):\n    pass",
    "hint": "For a new required field, add it nullable, populate existing records, then enforce NOT NULL in a later operation. SQLite may require batch table recreation for constraint changes.",
    "solution": "def backfill(db):\n    db.execute(\"UPDATE users SET status='active' WHERE status IS NULL\")",
    "tests": "import sqlite3\ndb=sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE users(status TEXT)')\ndb.executemany('INSERT INTO users VALUES (?)',[(None,),('blocked',)])\nbackfill(db)\nassert db.execute('SELECT status FROM users ORDER BY rowid').fetchall()==[('active',),('blocked',)]\ndb.close()",
    "question": "Why backfill before NOT NULL?",
    "options": [
      "Existing null rows violate constraint",
      "To drop the table",
      "To reset Git"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-migration-branches",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic migration branches",
    "concept": "Parallel developers can create two revisions with the same parent, producing multiple heads. Inspect alembic heads and merge compatible branches with alembic merge; review conflicts.",
    "example": "alembic heads\nalembic merge -m \"merge branches\" rev_a rev_b",
    "task": "Find revision heads from a dictionary mapping revision to parent or None.",
    "starter": "def heads(parents):\n    pass",
    "hint": "Parallel developers can create two revisions with the same parent, producing multiple heads. Inspect alembic heads and merge compatible branches with alembic merge; review conflicts.",
    "solution": "def heads(parents):\n    return sorted(set(parents)-set(parents.values()))",
    "tests": "assert heads({'a':None,'b':'a','c':'a'})==['b','c']\nassert heads({'a':None,'b':'a'})==['b']",
    "question": "What creates multiple heads?",
    "options": [
      "Parallel revisions from same parent",
      "Running pytest",
      "Using Pydantic"
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-alembic-deployment-safety",
    "track": "Developer Tools",
    "level": 3,
    "title": "Alembic deployment safety",
    "concept": "Before deployment, test migrations on a copy, back up data, review destructive operations and verify the target revision. Do not use stamp to pretend a schema change ran.",
    "example": "alembic upgrade head\nalembic current\n# verify expected revision",
    "task": "Decide whether deployment is ready from backup, tested and reviewed flags.",
    "starter": "def ready(backup,tested,reviewed):\n    pass",
    "hint": "Before deployment, test migrations on a copy, back up data, review destructive operations and verify the target revision. Do not use stamp to pretend a schema change ran.",
    "solution": "def ready(backup,tested,reviewed):\n    return backup and tested and reviewed",
    "tests": "assert ready(True,True,True)\nassert not ready(False,True,True)\nassert not ready(True,False,True)",
    "question": "What does stamp do?",
    "options": [
      "Marks revision without running migrations",
      "Creates a backup",
      "Runs all tests"
    ],
    "answer": 0,
    "packages": []
  }
]);
Object.assign(devToolsThreeGuides,{
  "Postman request methods": {
    "why": "HTTP methods express intent: GET reads, POST creates, PATCH partially updates, DELETE removes. In Postman select the method and URL before Send; inspect status and response body.",
    "how": "Return the method for read, create, update and remove. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Return the method for read, create, update and remove.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman query parameters": {
    "why": "Query parameters filter a collection without changing its resource path. Postman's Params tab URL-encodes values; spaces and ampersands must not be concatenated raw.",
    "how": "Build a query string using urllib.parse.urlencode. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Build a query string using urllib.parse.urlencode.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman JSON request body": {
    "why": "Choose Body → raw → JSON. Content-Type tells the server how to parse bytes; Pydantic validates the resulting fields. A malformed or invalid request may return 422 in FastAPI.",
    "how": "Serialize a task dictionary to JSON with title and completed=false. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Serialize a task dictionary to JSON with title and completed=false.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman bearer authentication": {
    "why": "In Authorization choose Bearer Token and paste the access token, not the password. The request carries Authorization: Bearer token. Never share real tokens in exported collections.",
    "how": "Construct an authorization header; reject empty tokens. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Construct an authorization header; reject empty tokens.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman environment variables": {
    "why": "An environment stores values such as base_url and token. Use {{base_url}}/tasks to switch local and deployed servers without editing every request. Keep secrets local.",
    "how": "Resolve placeholders using a dictionary; reject missing variables. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Resolve placeholders using a dictionary; reject missing variables.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman response assertions": {
    "why": "Post-response scripts use JavaScript pm.test and pm.expect. Check status, JSON fields and error cases, not just whether Send returned something.",
    "how": "Implement the equivalent Python check for a created response with positive integer id. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Implement the equivalent Python check for a created response with positive integer id.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman chained requests": {
    "why": "A login request returns a token used by later requests. In a post-response script save the token to an environment variable; use it in the next request. Do not log secrets.",
    "how": "Extract a nonempty access_token from a successful response; reject failures. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Extract a nonempty access_token from a successful response; reject failures.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Postman collection runner": {
    "why": "Collections group requests into workflows. Runner executes them in order with an environment; use a test account and isolated database for destructive requests.",
    "how": "Return names of failed requests from (name,status,expected) tuples. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Return names of failed requests from (name,status,expected) tuples.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest assertions": {
    "why": "pytest discovers test_*.py and test functions. Assertions express expected behavior; failure reports show the actual and expected values. Run python -m pytest -q from project root.",
    "how": "Write a test function checking total for normal and empty lists. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Write a test function checking total for normal and empty lists.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest exception tests": {
    "why": "pytest.raises checks that an operation raises the expected exception. Put only the operation expected to fail inside the context manager.",
    "how": "Implement positive integer validation and test rejection of zero. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Implement positive integer validation and test rejection of zero.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest parametrization": {
    "why": "Parametrization runs the same test with multiple input/output pairs and reports each case separately. Include boundary cases, not just happy paths.",
    "how": "Write a parametrized test for absolute value using negative, zero and positive inputs. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Write a parametrized test for absolute value using negative, zero and positive inputs.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest fixtures": {
    "why": "Fixtures supply reusable setup through function parameters. Default scope is per test, preventing mutable state from leaking. yield fixtures can clean up after a test.",
    "how": "Create a fixture returning a fresh dictionary and a test adding an item. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Create a fixture returning a fresh dictionary and a test adding an item.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest temporary files": {
    "why": "tmp_path provides a unique pathlib.Path directory per test. Use it instead of overwriting real application files.",
    "how": "Write a round-trip test for JSON data using a supplied temporary directory. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Write a round-trip test for JSON data using a supplied temporary directory.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest mocking dependencies": {
    "why": "Mock external calls to make tests deterministic and avoid network or payment side effects. Assert the dependency was called with the correct arguments.",
    "how": "Implement deliver using an injected sender and test its call. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Implement deliver using an injected sender and test its call.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest monkeypatch environment": {
    "why": "monkeypatch.setenv temporarily changes environment variables and restores them after the test. Read configuration at call time when testing changes.",
    "how": "Read APP_MODE with default dev; test an override. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Read APP_MODE with default dev; test an override.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest database isolation": {
    "why": "Tests must not mutate production databases. SQLite in-memory databases are useful for isolated tests; each connection has its own database unless sharing is configured.",
    "how": "Create an isolated database, insert a row and return its count; close the connection. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Create an isolated database, insert a row and return its count; close the connection.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest FastAPI TestClient": {
    "why": "TestClient calls an ASGI application in process without a live server. Install fastapi and httpx locally; assert status and JSON. Browser exercise models response assertions rather than running TestClient.",
    "how": "Validate the health endpoint response represented by status and JSON. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Validate the health endpoint response represented by status and JSON.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest dependency overrides": {
    "why": "FastAPI dependency_overrides maps the original dependency function to a test replacement. Clear overrides in finally so subsequent tests use normal dependencies.",
    "how": "Run a callback with a temporary dictionary override, restoring the previous value even on error. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Run a callback with a temporary dictionary override, restoring the previous value even on error.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest regression testing": {
    "why": "A regression test reproduces a bug before the fix and stays in the suite afterwards. Test boundaries such as exact available stock and insufficient stock.",
    "how": "Implement reserve with validation and test exact stock and insufficient stock. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Implement reserve with validation and test exact stock and insufficient stock.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "pytest coverage interpretation": {
    "why": "Coverage measures executed code, not correctness. Branch coverage tracks decision paths. Locally install pytest-cov and run python -m pytest --cov=app --cov-branch.",
    "how": "Calculate percentage of unique covered lines out of total lines. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Calculate percentage of unique covered lines out of total lines.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic migration purpose": {
    "why": "A migration is a versioned database schema change. SQLAlchemy models describe desired structure; changing a model alone does not alter existing tables. Alembic records applied revisions.",
    "how": "Simulate adding a column to a schema without mutating the input. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Simulate adding a column to a schema without mutating the input.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic metadata configuration": {
    "why": "In alembic/env.py import Base and all model modules, then set target_metadata=Base.metadata. Autogenerate compares metadata with the connected database; review the generated file.",
    "how": "Find added and removed column names between database and desired schema. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Find added and removed column names between database and desired schema.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic revision generation": {
    "why": "Run alembic revision --autogenerate -m 'add title' after updating models. Review operations: renames can be interpreted as drop/add, which risks data loss.",
    "how": "Flag destructive operations in a proposed migration list. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Flag destructive operations in a proposed migration list.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic upgrade and revision order": {
    "why": "alembic upgrade head applies pending revisions in dependency order. alembic current reports the database revision. Revision identifiers are not timestamps or sortable sequence numbers.",
    "how": "Given ordered revision IDs and current ID (None for base), return pending revisions. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Given ordered revision IDs and current ID (None for base), return pending revisions.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic downgrade": {
    "why": "downgrade reverses a migration when a downgrade function exists. Dropping a column may permanently lose data even if the schema can be restored. Test on disposable databases.",
    "how": "Simulate reverting the last revision in an applied list. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Simulate reverting the last revision in an applied list.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic create table migration": {
    "why": "upgrade uses op.create_table with SQLAlchemy column definitions; downgrade may drop the table. Browser exercise executes equivalent SQLite DDL, not Alembic CLI.",
    "how": "Create tasks table with integer primary key and required title using sqlite3 connection. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Create tasks table with integer primary key and required title using sqlite3 connection.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic add column migration": {
    "why": "Use op.add_column to extend an existing table. Existing rows need a valid value for a new NOT NULL column; a server default or staged backfill can provide it.",
    "how": "Add completed integer column with default 0 to existing SQLite tasks table. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Add completed integer column with default 0 to existing SQLite tasks table.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic data backfill": {
    "why": "For a new required field, add it nullable, populate existing records, then enforce NOT NULL in a later operation. SQLite may require batch table recreation for constraint changes.",
    "how": "Backfill only missing status values in a SQLite users table. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Backfill only missing status values in a SQLite users table.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic migration branches": {
    "why": "Parallel developers can create two revisions with the same parent, producing multiple heads. Inspect alembic heads and merge compatible branches with alembic merge; review conflicts.",
    "how": "Find revision heads from a dictionary mapping revision to parent or None. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Find revision heads from a dictionary mapping revision to parent or None.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  },
  "Alembic deployment safety": {
    "why": "Before deployment, test migrations on a copy, back up data, review destructive operations and verify the target revision. Do not use stamp to pretend a schema change ran.",
    "how": "Decide whether deployment is ready from backup, tested and reviewed flags. The browser challenge practices the underlying behavior; use the example in the actual tool locally.",
    "steps": [
      "Inspect the example and identify its input and expected output.",
      "Decide whether deployment is ready from backup, tested and reviewed flags.",
      "Run the tests, then change an input to exercise a failure or boundary case.",
      "Repeat the demonstrated workflow in Postman or your local Python project as appropriate."
    ]
  }
});
