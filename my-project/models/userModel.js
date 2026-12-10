//ehere the data is
let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Alex" }
];

function getAllUsers() {
    return users;
}

function getUserById(id) {
    return users.find(user => user.id === Number(id));
}

function createUser(name) {
    const user = {
        id: users.length + 1,
        name
    };

    users.push(user);
    return user;
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser
};