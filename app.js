const path = require("path");
const { addTask, listTasks } = require("./taskManager");
const { saveTasks, loadTasks } = require("./fileHandler");

const tasksFilePath = path.join(__dirname, "tasks.json");

// 1. Load existing tasks
const tasks = loadTasks(tasksFilePath);

// 2. Add new tasks
addTask(tasks, "buy candles");
addTask(tasks, "send invitations");

// 3. List all tasks
listTasks(tasks);

// 4. Save updated task list back to tasks.json
saveTasks(tasksFilePath, tasks);
console.log(`\nSaved ${tasks.length} tasks to ${tasksFilePath}`);