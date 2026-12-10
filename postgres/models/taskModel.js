const pool = require("../config/db");

async function getAllTasks(){
    const result = await pool.query("SELECT * FROM tasks ORDER BY id");
    return result.rows;
}

async function getTaskById(id){
    const result = await pool.query("select * from tasks where id =$1", [id]);
    return result.rows[0];
}
async function createTask(title,description,completed,user_id){
    const result = await pool.query("insert into tasks (title,description,completed,user_id) values ($1,$2,$3,$4) returning *",
        [title,description,completed,user_id]);
    return result.rows[0];
}
async function updateTaskCompleted(id,completed){
    const result = await pool.query("update tasks set completed=$1 where id=$2 returning *",
        [completed,id]);
    return result.rows[0];
}
async function deleteTask(id){
    const result = await pool.query("delete from tasks where id =$1",[id]);
    return result;
}
module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTaskCompleted,
    deleteTask
};