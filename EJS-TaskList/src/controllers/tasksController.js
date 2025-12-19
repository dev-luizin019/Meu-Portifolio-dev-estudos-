const { listModel } = require("../models/listModel")
const taskModel = require("../models/taskModel")

const tasksController = {
    formAddTask:(req, res)=>{
        const listid = req.params.id
        const list = listModel.getListById(listid)
        res.render('add-task', {list})
    },
    addTask:(req, res)=>{
        const name = req.body.name
        const listId = req.body.listId

        const task = taskModel.createTask(name)
        taskModel.saveTask(listId,task)
        res.redirect(`/list/${listId}`)
    },
    taskDelete: (req, res)=>{
        const taskId = req.params.taskId 
        const listId = req.params.listId 
        taskModel.deleteTask(listId,taskId)
        res.redirect(`/list/${listId}`)
    },
    checkTask: (req, res)=>{
        const taskId = req.params.taskId 
        const listId = req.params.listId 
        taskModel.checkTask(listId, taskId)
        res.redirect(`/list/${listId}`)
    }
    
}
module.exports = tasksController