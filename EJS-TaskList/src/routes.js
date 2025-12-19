const express = require('express')
const listsController = require('./controllers/listsController')
const tasksController = require('./controllers/tasksController')

const router = express.Router()
// home
router.get('/', (req, res)=>{
   res.render('home')
})
// listas
router.get('/lists', listsController.index )
// lista individal
router.get('/list/:id', listsController.show)
// addlist form
router.get('/addlist', listsController.addlist)
router.post('/createlist', listsController.creatlist)
// editlist form
router.get('/listEditForm/:id', listsController.editForm)
router.post('/listEdit/', listsController.editList)
router.get('/listDelete/:id', listsController.deletelist)

// add task form
router.get('/formAddTask/:id', tasksController.formAddTask)
router.post('/addTask', tasksController.addTask)
router.get('/taskDelete/:taskId/:listId', tasksController.taskDelete)
//muda status task
router.get('/taskCheck/:taskId/:listId', tasksController.checkTask)

module.exports = router