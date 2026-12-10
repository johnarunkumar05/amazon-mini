require("dotenv").config(); //config reads .env file

const app = require("./app"); //import express applic

const PORT = process.env.PORT || 3000; //if port exists in env then use else 3k

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});