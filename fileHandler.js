const fs = require("fs");

function saveTasks(filePath, tasks) {
  const jsonData = JSON.stringify(tasks, null, 2);
  fs.writeFileSync(filePath, jsonData, "utf-8");
}

function loadTasks(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }

  const rawData = fs.readFileSync(filePath, "utf-8").trim();
  if (!rawData) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawData);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error(`Failed to parse ${filePath}:`, err.message);
    return [];
  }
}

module.exports = {
  saveTasks,
  loadTasks,
};