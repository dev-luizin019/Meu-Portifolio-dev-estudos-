const { lists, listModel } = require("./listModel");

const taskModel = {
  createTask(name) {
    const task = {
      id: Date.now().toString(),
      name: name,
      status: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    return task;
  },
  saveTask(listId, task) {
    const list = lists.find((list) => list.id === listId);
    list.tasks.push(task);
  },
  getTasks(listId) {
    const list = lists.find((list) => {
      list.id === listId;
    });
    return list;
  },
  getTaskById(listId, taskId) {
    const list = lists.find((list) => list.id === listId);
     const task = list.tasks.find((task) => task.id === taskId);

    return task
  },
//   editTask(listId, taskId, newTaskName) {
//     const task = this.getTaskById(listId, taskId);
//     task.name = newTaskName;
//     return task;
//   },
  checkTask(listId, taskId) {
    const task = this.getTaskById(listId, taskId);
    task.status =
      task.status === true ? (task.status = false) : (task.status = true);
    return task;
  },
  deleteTask(listId, taskId) {
    const list = listModel.getListById(listId);
    const task = list.tasks.findIndex((task) => task.id === taskId);
    list.tasks.splice(task, 1);
  },
};
module.exports = taskModel;
