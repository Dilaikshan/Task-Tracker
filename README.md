# Task Tracker CLI

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)

## Overview

Task Tracker CLI is a lightweight command-line application designed to help users efficiently create, organize, update, and manage their daily tasks.

The application is built using Node.js and native JavaScript modules, without any external libraries or frameworks. Tasks are stored locally in a JSON file, ensuring data persistence across multiple application sessions.

This project demonstrates practical knowledge of command-line application development, filesystem operations, CRUD functionality, input validation, and error handling.

## Features

- Add new tasks with unique identifiers.
- Update existing task descriptions.
- Delete tasks by ID.
- Mark tasks as todo, in progress, or done.
- List all available tasks.
- Filter tasks based on their status.
- Automatically generate creation and modification timestamps.
- Store task data persistently in a local JSON file.
- Automatically initialize the JSON file when required.
- Handle invalid inputs and errors gracefully.
- Run without external dependencies.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| JavaScript | Core application logic |
| Node.js | JavaScript runtime environment |
| File System (fs) | File creation, reading, and writing |
| Path Module | Cross-platform file path management |
| JSON | Persistent task storage |
| npm | CLI package configuration |
| Git & GitHub | Version control |

## Project Structure

```text
Task-Tracker/
├── task-cli.js       # Main CLI application
├── package.json      # Project and CLI configuration
├── tasks.json        # Automatically generated task storage
├── .gitignore        # Git ignored files
└── README.md         # Project documentation
```

## Getting Started

### Prerequisites

Ensure the following tools are installed on your system:

- Node.js
- npm
- Git

Verify your installations:

```bash
node -v
npm -v
git --version
```

### Installation

Clone the repository:

```bash
git clone https://github.com/Dilaikshan/Task-Tracker.git
```

Navigate to the project directory:

```bash
cd Task-Tracker
```

Register the application as a global CLI command:

```bash
npm link
```

Verify the installation:

```bash
task-cli help
```

No external dependencies are required.

## Usage

### Add a Task

```bash
task-cli add "Learn Node.js"
```

Output:

```text
Task added successfully (ID: 1)
```

### Update a Task

```bash
task-cli update 1 "Learn Node.js and JavaScript"
```

### Delete a Task

```bash
task-cli delete 1
```

### Mark a Task as In Progress

```bash
task-cli mark-in-progress 1
```

### Mark a Task as Done

```bash
task-cli mark-done 1
```

### Mark a Task as Todo

```bash
task-cli mark-todo 1
```

### List All Tasks

```bash
task-cli list
```

### List Tasks by Status

```bash
task-cli list todo
task-cli list in-progress
task-cli list done
task-cli list not-done
```

### Display Help

```bash
task-cli help
```

## Command Reference

| Command | Description |
| --- | --- |
| `task-cli add "description"` | Create a new task |
| `task-cli update <id> "description"` | Update an existing task |
| `task-cli delete <id>` | Delete a task |
| `task-cli mark-todo <id>` | Mark a task as todo |
| `task-cli mark-in-progress <id>` | Mark a task as in progress |
| `task-cli mark-done <id>` | Mark a task as completed |
| `task-cli list` | Display all tasks |
| `task-cli list todo` | Display todo tasks |
| `task-cli list in-progress` | Display ongoing tasks |
| `task-cli list done` | Display completed tasks |
| `task-cli list not-done` | Display all unfinished tasks |
| `task-cli help` | Display available commands |

## Task Properties

Each task contains the following properties:

| Property | Data Type | Description |
| --- | --- | --- |
| id | Number | Unique identifier among existing tasks |
| description | String | Description of the task |
| status | String | Current status of the task |
| createdAt | String | Task creation timestamp |
| updatedAt | String | Last modification timestamp |

### Example JSON Data

```json
[
  {
    "id": 1,
    "description": "Learn Node.js",
    "status": "todo",
    "createdAt": "2026-12-14T08:00:00.000Z",
    "updatedAt": "2026-12-14T08:00:00.000Z"
  },
  {
    "id": 2,
    "description": "Build Task Tracker CLI",
    "status": "done",
    "createdAt": "2026-12-14T09:00:00.000Z",
    "updatedAt": "2026-12-14T10:00:00.000Z"
  }
]
```

## Task Lifecycle

```mermaid
flowchart LR
    A[Todo] --> B[In Progress]
    B --> C[Done]
    A --> C
    C --> A
    B --> A
    C --> B
```

## Application Architecture

```mermaid
flowchart TD
    A[User Command] --> B[CLI Argument Handler]
    B --> C[Command Dispatcher]
    C --> D[Input Validation]
    D --> E[Task Management Functions]
    E --> F[File System Module]
    F <--> G[(tasks.json)]
    E --> H[Terminal Output]
```

The application receives positional arguments through `process.argv`, identifies the requested operation, validates the input, performs the task management operation, and returns the result through the terminal.

## Data Persistence

The application stores tasks in a `tasks.json` file located in the current working directory.

- The file is automatically created when required.
- Tasks remain available after closing the application.
- Each working directory can maintain its own task collection.
- Personal task data is excluded from version control through `.gitignore`.

## Error Handling

The application handles common error scenarios, including:

- Missing task descriptions.
- Empty task descriptions.
- Invalid task identifiers.
- Tasks that do not exist.
- Unsupported commands.
- Invalid task status filters.
- Invalid JSON file formats.
- File reading and writing errors.

Example:

```bash
task-cli delete 999
```

Output:

```text
Error: Task 999 not found.
```

## Running Without Global Installation

The application can also be executed directly using Node.js without registering a global CLI command.

```bash
node task-cli.js add "Learn JavaScript"
node task-cli.js list
node task-cli.js help
```

## Uninstallation

To remove the globally registered CLI command:

```bash
npm unlink -g task-tracker-cli
```

This removes the global command without deleting the source code or locally stored task data.

## Learning Outcomes

This project demonstrates the following programming concepts:

- Command-line interface development.
- Command-line argument processing.
- Native Node.js modules.
- File handling and data persistence.
- JSON serialization and deserialization.
- CRUD operations.
- JavaScript array manipulation.
- Input validation and exception handling.
- Modular function design.
- Package configuration and global CLI linking.
- Git and GitHub version control.

## Current Limitations

- Designed for single-user usage.
- Deleted task identifiers may be reused.
- Concurrent file modifications are not supported.
- Data is stored locally without cloud synchronization.

## Future Enhancements

- [ ] Task priorities
- [ ] Due dates and deadlines
- [ ] Task search functionality
- [ ] Task categories and tags
- [ ] Colored terminal output
- [ ] Task completion statistics
- [ ] CSV export functionality
- [ ] Automatic task backups
- [ ] Unit testing
- [ ] Interactive terminal dashboard

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a pull request.

## Author

**Dilaikshan**

Software Developer | AI & Automation Enthusiast

GitHub: [@Dilaikshan](https://github.com/Dilaikshan)

## Project Inspiration

This project is inspired by the Task Tracker project from [roadmap.sh](https://roadmap.sh/projects/task-tracker).

---

If you find this project useful, consider giving the repository a star!