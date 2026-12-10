const taskModel = require("../models/taskModel")

async function getAllTasks(req,res,next){
    try {
        const tasks= await taskModel.getAllTasks()
        res.json(tasks)
    }
    catch(error){
        next(error)
    }
}

async function getTaskById(req,res,next){
    try{const task = await taskModel.getTaskById(req.params.id)
        return task ? res.json(task) : res.status(404).json({message:"Task not found"})
    }
    catch(error){
        next(error)
    }
}

async function createTask(req,res,next){
    try{
        const task= await taskModel.createTask(req.body.title,req.body.description,req.body.completed,req.body.user_id)
        res.status(201).json(task)
    }
    catch(error){
        next(error)
    }
}

async function updateTaskCompleted(req,res,next){
    try{
        const task = await taskModel.updateTaskCompleted(req.params.id,req.body.completed)
        return task ? res.json(task) : res.status(404).json({message:"Task not found"})
    }
    catch(error){
        next(error)
    }
}

async function deleteTask(req,res,next){
    try{
        const result = await taskModel.deleteTask(req.params.id)
        if(result.rowCount === 0){
            return res.status(404).json({message:"Task not found"})
        }
        res.json({message:"Task deleted successfully"})
    }
    catch(error){
        next(error)
    }
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTassk,
    updateTaskCompleted,
    deleteTask
};