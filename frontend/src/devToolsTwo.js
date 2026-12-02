export const devToolsTwo = [
  {
    "id": "Developer Tools-docker-installation-and-verification",
    "track": "Developer Tools",
    "level": 1,
    "title": "Docker installation and verification",
    "concept": "Docker packages an application with its runtime and dependencies. On Windows, install Docker Desktop with the WSL 2 backend, start it, and open PowerShell. Docker Desktop must be running for engine commands.",
    "example": "docker version\n# Expected: Client and Server version information",
    "task": "Return the command that checks both Docker client and server versions. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "If only the client appears, check whether Docker Desktop is running.",
    "solution": "def command():\n    return \"docker version\"",
    "tests": "assert command().strip() == \"docker version\"",
    "question": "Which statement is correct?",
    "options": [
      "Docker Desktop provides a local container engine.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-docker-images-versus-containers",
    "track": "Developer Tools",
    "level": 1,
    "title": "Docker images versus containers",
    "concept": "An image is a packaged template. A container is an instance created from that template, with its own writable layer. Think of a Python class and its instances, although images are filesystem templates rather than classes.",
    "example": "docker run --rm hello-world\n# Expected: Hello from Docker!",
    "task": "Return the command to run hello-world and remove its container when it exits. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Removing a container does not automatically remove its image.",
    "solution": "def command():\n    return \"docker run --rm hello-world\"",
    "tests": "assert command().strip() == \"docker run --rm hello-world\"",
    "question": "Which statement is correct?",
    "options": [
      "One image can create multiple containers.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-pulling-and-listing-images",
    "track": "Developer Tools",
    "level": 1,
    "title": "Pulling and listing images",
    "concept": "Docker pulls images from registries. A tag identifies a version or variant. python:3.12-slim contains Python 3.12 with a smaller base filesystem than the default image.",
    "example": "docker pull python:3.12-slim\ndocker images\n# Expected: A local python image tagged 3.12-slim",
    "task": "Return the command to download python:3.12-slim. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Avoid assuming latest is a fixed version.",
    "solution": "def command():\n    return \"docker pull python:3.12-slim\"",
    "tests": "assert command().strip() == \"docker pull python:3.12-slim\"",
    "question": "Which statement is correct?",
    "options": [
      "Pull downloads an image without starting a container.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-interactive-container-shell",
    "track": "Developer Tools",
    "level": 1,
    "title": "Interactive container shell",
    "concept": "The -i flag keeps standard input open and -t allocates a terminal. A shell inside a container sees that container's filesystem, not your entire Windows filesystem.",
    "example": "docker run --rm -it python:3.12-slim sh\n# Expected: A shell prompt; type python --version then exit",
    "task": "Return the command to open an interactive sh shell in python:3.12-slim and remove the container on exit. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Slim images may not include Bash; sh is available.",
    "solution": "def command():\n    return \"docker run --rm -it python:3.12-slim sh\"",
    "tests": "assert command().strip() == \"docker run --rm -it python:3.12-slim sh\"",
    "question": "Which statement is correct?",
    "options": [
      "An interactive container can run shell commands.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-writing-a-dockerfile",
    "track": "Developer Tools",
    "level": 2,
    "title": "Writing a Dockerfile",
    "concept": "A Dockerfile is a recipe for building an image. FROM selects a base, WORKDIR sets the working directory, COPY copies files, RUN executes build-time commands, and CMD defines the default runtime command.",
    "example": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD [\"python\", \"main.py\"]\n# Expected: An image recipe for a Python project",
    "task": "Return the Dockerfile instruction that sets the working directory to /app. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "RUN happens during image build; CMD runs when the container starts.",
    "solution": "def command():\n    return \"WORKDIR /app\"",
    "tests": "assert command().strip() == \"WORKDIR /app\"",
    "question": "Which statement is correct?",
    "options": [
      "FROM selects the base image.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-building-a-backend-image",
    "track": "Developer Tools",
    "level": 2,
    "title": "Building a backend image",
    "concept": "Run docker build in the directory containing the Dockerfile. The final dot is the build context. -t gives the image a name and optional tag. Use .dockerignore to exclude .env, .git and .venv from the build context.",
    "example": "docker build -t my-api:1 .\n# Expected: An image named my-api with tag 1",
    "task": "Return the command to build my-api:1 from the current directory. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Do not copy real secrets into an image.",
    "solution": "def command():\n    return \"docker build -t my-api:1 .\"",
    "tests": "assert command().strip() == \"docker build -t my-api:1 .\"",
    "question": "Which statement is correct?",
    "options": [
      "The final dot specifies the build context.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-container-port-mapping",
    "track": "Developer Tools",
    "level": 2,
    "title": "Container port mapping",
    "concept": "A FastAPI app inside a container must listen on 0.0.0.0 to accept connections through published ports. In -p 8080:8000, 8080 is the host port and 8000 is the container port.",
    "example": "docker run --rm -p 127.0.0.1:8080:8000 my-api:1\n# Expected: API available at http://localhost:8080 if Uvicorn listens on 0.0.0.0:8000",
    "task": "Return the command to publish container port 8000 on local host port 8080 and remove the container on exit. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "EXPOSE alone does not publish a port. Use CMD with uvicorn main:app --host 0.0.0.0 --port 8000 for a FastAPI image.",
    "solution": "def command():\n    return \"docker run --rm -p 127.0.0.1:8080:8000 my-api:1\"",
    "tests": "assert command().strip() == \"docker run --rm -p 127.0.0.1:8080:8000 my-api:1\"",
    "question": "Which statement is correct?",
    "options": [
      "The host port comes first in port mapping.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-container-lifecycle-and-logs",
    "track": "Developer Tools",
    "level": 2,
    "title": "Container lifecycle and logs",
    "concept": "docker ps lists running containers; docker ps -a includes stopped ones. docker logs reads application output. docker stop requests shutdown. docker rm removes a stopped container.",
    "example": "docker run -d --name api -p 127.0.0.1:8000:8000 my-api:1\ndocker logs api\ndocker stop api\ndocker rm api\n# Expected: Container ID, application logs, then container name",
    "task": "Return the command to follow logs from the container named api. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Ctrl+C exits log following without stopping the container.",
    "solution": "def command():\n    return \"docker logs -f api\"",
    "tests": "assert command().strip() == \"docker logs -f api\"",
    "question": "Which statement is correct?",
    "options": [
      "Stopping and removing a container are different operations.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-docker-persistent-volumes",
    "track": "Developer Tools",
    "level": 2,
    "title": "Docker persistent volumes",
    "concept": "Container writable layers disappear when containers are removed. Named volumes preserve data independently of the container. For a database, mount a volume at its documented data directory.",
    "example": "docker volume create appdata\ndocker run --rm -v appdata:/data python:3.12-slim sh -c 'echo hello > /data/note.txt'\ndocker run --rm -v appdata:/data python:3.12-slim cat /data/note.txt\n# Expected: hello",
    "task": "Return the command to create a named volume called appdata. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "Deleting a volume can permanently delete its data.",
    "solution": "def command():\n    return \"docker volume create appdata\"",
    "tests": "assert command().strip() == \"docker volume create appdata\"",
    "question": "Which statement is correct?",
    "options": [
      "A named volume survives container removal.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  },
  {
    "id": "Developer Tools-docker-compose-services",
    "track": "Developer Tools",
    "level": 2,
    "title": "Docker Compose services",
    "concept": "Compose defines related containers in a YAML file. Services on the default Compose network can reach one another by service name. A backend uses db as the database hostname, not localhost. Compose starts services but readiness may require health checks.",
    "example": "services:\n  api:\n    build: .\n    ports:\n      - '127.0.0.1:8000:8000'\n# Save as compose.yaml, then run:\n# docker compose up --build\n# Expected: Compose builds and starts the API service",
    "task": "Return the command to build and start services from compose.yaml. Return the command as a Python string. This checks command text, not a live Docker engine.",
    "starter": "def command():\n    return ''",
    "hint": "docker compose down stops and removes containers; avoid -v unless you intend to remove volumes.",
    "solution": "def command():\n    return \"docker compose up --build\"",
    "tests": "assert command().strip() == \"docker compose up --build\"",
    "question": "Which statement is correct?",
    "options": [
      "Compose service names provide network hostnames.",
      "Every container requires a separate virtual machine.",
      "Docker automatically publishes every port."
    ],
    "answer": 0,
    "packages": []
  }
];
export const devToolsTwoGuides = {
  "Docker installation and verification": {
    "why": "Docker packages an application with its runtime and dependencies. On Windows, install Docker Desktop with the WSL 2 backend, start it, and open PowerShell. Docker Desktop must be running for engine commands.",
    "how": "docker version\nExpected: Client and Server version information",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "If only the client appears, check whether Docker Desktop is running.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Docker images versus containers": {
    "why": "An image is a packaged template. A container is an instance created from that template, with its own writable layer. Think of a Python class and its instances, although images are filesystem templates rather than classes.",
    "how": "docker run --rm hello-world\nExpected: Hello from Docker!",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Removing a container does not automatically remove its image.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Pulling and listing images": {
    "why": "Docker pulls images from registries. A tag identifies a version or variant. python:3.12-slim contains Python 3.12 with a smaller base filesystem than the default image.",
    "how": "docker pull python:3.12-slim\ndocker images\nExpected: A local python image tagged 3.12-slim",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Avoid assuming latest is a fixed version.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Interactive container shell": {
    "why": "The -i flag keeps standard input open and -t allocates a terminal. A shell inside a container sees that container's filesystem, not your entire Windows filesystem.",
    "how": "docker run --rm -it python:3.12-slim sh\nExpected: A shell prompt; type python --version then exit",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Slim images may not include Bash; sh is available.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Writing a Dockerfile": {
    "why": "A Dockerfile is a recipe for building an image. FROM selects a base, WORKDIR sets the working directory, COPY copies files, RUN executes build-time commands, and CMD defines the default runtime command.",
    "how": "FROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD [\"python\", \"main.py\"]\nExpected: An image recipe for a Python project",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "RUN happens during image build; CMD runs when the container starts.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Building a backend image": {
    "why": "Run docker build in the directory containing the Dockerfile. The final dot is the build context. -t gives the image a name and optional tag. Use .dockerignore to exclude .env, .git and .venv from the build context.",
    "how": "docker build -t my-api:1 .\nExpected: An image named my-api with tag 1",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Do not copy real secrets into an image.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Container port mapping": {
    "why": "A FastAPI app inside a container must listen on 0.0.0.0 to accept connections through published ports. In -p 8080:8000, 8080 is the host port and 8000 is the container port.",
    "how": "docker run --rm -p 127.0.0.1:8080:8000 my-api:1\nExpected: API available at http://localhost:8080 if Uvicorn listens on 0.0.0.0:8000",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "EXPOSE alone does not publish a port. Use CMD with uvicorn main:app --host 0.0.0.0 --port 8000 for a FastAPI image.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Container lifecycle and logs": {
    "why": "docker ps lists running containers; docker ps -a includes stopped ones. docker logs reads application output. docker stop requests shutdown. docker rm removes a stopped container.",
    "how": "docker run -d --name api -p 127.0.0.1:8000:8000 my-api:1\ndocker logs api\ndocker stop api\ndocker rm api\nExpected: Container ID, application logs, then container name",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Ctrl+C exits log following without stopping the container.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Docker persistent volumes": {
    "why": "Container writable layers disappear when containers are removed. Named volumes preserve data independently of the container. For a database, mount a volume at its documented data directory.",
    "how": "docker volume create appdata\ndocker run --rm -v appdata:/data python:3.12-slim sh -c 'echo hello > /data/note.txt'\ndocker run --rm -v appdata:/data python:3.12-slim cat /data/note.txt\nExpected: hello",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "Deleting a volume can permanently delete its data.",
      "Compare your terminal output with the expected behavior."
    ]
  },
  "Docker Compose services": {
    "why": "Compose defines related containers in a YAML file. Services on the default Compose network can reach one another by service name. A backend uses db as the database hostname, not localhost. Compose starts services but readiness may require health checks.",
    "how": "services:\n  api:\n    build: .\n    ports:\n      - '127.0.0.1:8000:8000'\n# Save as compose.yaml, then run:\n# docker compose up --build\nExpected: Compose builds and starts the API service",
    "steps": [
      "Understand the purpose of the command before typing it.",
      "Run the example locally after installing Docker Desktop and preparing any required project files.",
      "docker compose down stops and removes containers; avoid -v unless you intend to remove volumes.",
      "Compare your terminal output with the expected behavior."
    ]
  }
};
