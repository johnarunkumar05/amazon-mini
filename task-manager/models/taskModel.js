const tasks = [];

let nextId = 1;

const Task = {
    create: (title, description, userId) => {
        const task = {
            id: nextId++,
            title,
            description,
            completed: false,
            userId,
            createdAt: new Date()
        };

        tasks.push(task);
        return task;
    },

    findAll: () => { return tasks }, //return task arr

    findById: (id) => {
        return tasks.find(task => task.id === Number(id));
    },

    update: (id, updates) => {
        const task = Task.findById(id);

        if (!task) return null;

        Object.assign(task, updates);
        return task;
    },

    delete: (id) => {
        const index = tasks.findIndex(
            task => task.id === Number(id)
        );

        if (index === -1) return false;

        tasks.splice(index, 1); //removes 1 ele from tasks starting at idx 
        return true;
    }
};

module.exports = Task;