const users = [];

let nextId = 1;

const User = {
    create: (name, email, password) => {  //create a user 
        const user = {
            id: nextId++,
            name,
            email,
            password
        };

        users.push(user);
        return user;
    },

    findByEmail: (email) => {
        return users.find(user => user.email === email);
    },

    findById: (id) => {
        return users.find(user => user.id === Number(id)); //route params are string so convert to num
    }
};

module.exports = User;