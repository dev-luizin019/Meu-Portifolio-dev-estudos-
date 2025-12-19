const { listModel } = require("../models/listModel")

const listsController ={
    index: (req,res)=>{
        const lists = listModel.getLists()
        res.render('all-lists', {lists})
    },
    show: (req, res)=>{
        const id = req.params.id
        const list = listModel.getListById(id)
        res.render('show-list', {list})
    },
    addlist: (req,res)=>{
        res.render('add-list')
    },
    creatlist:(req,res)=>{
        const name = req.body.name
        const list = listModel.createList(name)
        listModel.saveList(list)
        res.redirect('/lists')
    },
    editForm: (req,res)=>{
        const id = req.params.id
        const list = listModel.getListById(id)
        res.render('edit-list-form', {list})
    },
    editList:(req,res)=>{
        const id = req.body.id
        const newName = req.body.name
        listModel.editList(id, newName)
        res.redirect('/lists')
    },
    deletelist:(req, res)=>{
        const id = req.params.id
        listModel.deleteList(id)
        res.redirect('/lists')
    }
    }


module.exports = listsController