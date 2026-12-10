const express = require("express")
const router = express.Router()
const controller = require("../controllers/taskController");
console.log(controller);
console.log(typeof controller.getAllTasks);
router.get("/", controller.getAllTasks)
router.get("/:id", controller.getTaskById)
router.post("/", controller.createTask)
router.put("/:id",controller.updateTaskCompleted)
router.delete("/:id", controller.deleteTask)
module.exports=router
