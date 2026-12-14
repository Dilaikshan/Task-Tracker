#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// JSON file location
const FILE_PATH = path.join(process.cwd(), "tasks.json");

// Initialize JSON file
function initializeFile() {
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, "[]", "utf8");
    }
}

// Read tasks from JSON file
function getTasks() {
    initializeFile();

    const data = fs.readFileSync(FILE_PATH, "utf8");
    const tasks = JSON.parse(data);

    if (!Array.isArray(tasks)) {
        throw new Error("Invalid task file format.");
    }

    return tasks;
}

// Save tasks to JSON file
function saveTasks(tasks) {
    fs.writeFileSync(
        FILE_PATH,
        JSON.stringify(tasks, null, 2),
        "utf8"
    );
}

// Validate task description
function validateDescription(description) {
    if (!description || !description.trim()) {
        throw new Error("Task description is required.");
    }

    return description.trim();
}

// Find a task by ID
function findTask(tasks, id) {
    const taskId = Number(id);

    if (!Number.isInteger(taskId) || taskId <= 0) {
        throw new Error("Please provide a valid task ID.");
    }

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        throw new Error(`Task ${taskId} not found.`);
    }

    return task;
}

// Add a new task
function addTask(description) {
    description = validateDescription(description);

    const tasks = getTasks();

    const id = tasks.length > 0
        ? Math.max(...tasks.map(task => task.id)) + 1
        : 1;

    const currentTime = new Date().toISOString();

    const newTask = {
        id: id,
        description: description,
        status: "todo",
        createdAt: currentTime,
        updatedAt: currentTime
    };

    tasks.push(newTask);
    saveTasks(tasks);

    console.log(`Task added successfully (ID: ${id})`);
}

// Update an existing task
function updateTask(id, description) {
    description = validateDescription(description);

    const tasks = getTasks();
    const task = findTask(tasks, id);

    task.description = description;
    task.updatedAt = new Date().toISOString();

    saveTasks(tasks);

    console.log(`Task ${task.id} updated successfully.`);
}

// Delete a task
function deleteTask(id) {
    const tasks = getTasks();
    const task = findTask(tasks, id);

    const updatedTasks = tasks.filter(
        item => item.id !== task.id
    );

    saveTasks(updatedTasks);

    console.log(`Task ${task.id} deleted successfully.`);
}

// Change task status
function updateStatus(id, status) {
    const tasks = getTasks();
    const task = findTask(tasks, id);

    task.status = status;
    task.updatedAt = new Date().toISOString();

    saveTasks(tasks);

    console.log(`Task ${task.id} marked as ${status}.`);
}

// List tasks
function listTasks(status) {
    const tasks = getTasks();

    const validStatuses = [
        "todo",
        "in-progress",
        "done",
        "not-done"
    ];

    if (status && !validStatuses.includes(status)) {
        throw new Error("Invalid task status.");
    }

    let filteredTasks = tasks;

    if (status === "not-done") {
        filteredTasks = tasks.filter(
            task => task.status !== "done"
        );
    } else if (status) {
        filteredTasks = tasks.filter(
            task => task.status === status
        );
    }

    if (filteredTasks.length === 0) {
        console.log("No tasks found.");
        return;
    }

    console.table(filteredTasks);
}

// Display available commands
function showHelp() {
    console.log(`
Task Tracker CLI

Available commands:

  task-cli add "description"
  task-cli update <id> "description"
  task-cli delete <id>
  task-cli mark-in-progress <id>
  task-cli mark-done <id>
  task-cli mark-todo <id>
  task-cli list
  task-cli list todo
  task-cli list done
  task-cli list in-progress
  task-cli list not-done
  task-cli help
    `);
}

// Handle command-line arguments
function main() {
    const args = process.argv.slice(2);
    const command = args[0];

    try {
        switch (command) {
            case "add":
                addTask(args.slice(1).join(" "));
                break;

            case "update":
                updateTask(
                    args[1],
                    args.slice(2).join(" ")
                );
                break;

            case "delete":
                deleteTask(args[1]);
                break;

            case "mark-in-progress":
                updateStatus(args[1], "in-progress");
                break;

            case "mark-done":
                updateStatus(args[1], "done");
                break;

            case "mark-todo":
                updateStatus(args[1], "todo");
                break;

            case "list":
                listTasks(args[1]);
                break;

            case "help":
            case "--help":
            case undefined:
                showHelp();
                break;

            default:
                throw new Error(
                    `Unknown command: ${command}. Use task-cli help.`
                );
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}

main();
