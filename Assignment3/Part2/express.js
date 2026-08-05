//Part2: Simple CRUD Operations Using Express.js

//Q1:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.use(express.json());

// app.post("/user", (req, res) => {
//     const newUser = req.body;
//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const emailExist = users.some((u) => u.email == newUser.email);

//     if (emailExist) {
//         res.status(400).json({ message: "Email already exists." })
//     } else {
//         const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
//         users.push({ id: newId, ...newUser });
//         fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//         res.status(200).json({ message: "User added successfully." })
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })

//______________________________________________________________________________________//

//Q2:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.use(express.json());

// app.patch("/user/:id", (req, res) => {
//     const id = Number(req.params.id);
//     const updates = req.body;

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const userIndex = users.findIndex((u) => u.id == id);

//     if (userIndex == -1) {
//         res.status(404).json({ message: "User ID not found." })
//     } else {
//         users[userIndex] = { ...users[userIndex], ...updates };
//         fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//         res.status(200).json({ message: "User age updated successfully." })
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })

//______________________________________________________________________________________//

//Q3:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.use(express.json());

// // id from URL params
// app.delete("/user/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const userIndex = users.findIndex((u) => u.id == id);

//     if (userIndex == -1) {
//         res.status(404).json({ message: "User ID not found." })
//     } else {
//         users.splice(userIndex, 1);
//         fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//         res.status(200).json({ message: "User deleted successfully." })
//     }
// })

// // id from request body
// app.delete("/user", (req, res) => {
//     const id = Number(req.body.id);

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const userIndex = users.findIndex((u) => u.id == id);

//     if (userIndex == -1) {
//         res.status(404).json({ message: "User ID not found." })
//     } else {
//         users.splice(userIndex, 1);
//         fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//         res.status(200).json({ message: "User deleted successfully." })
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })

//______________________________________________________________________________________//

//Q4:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.get("/user/getByName", (req, res) => {
//     const { name } = req.query;

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const user = users.find((u) => u.name.toLowerCase() == String(name).toLowerCase());

//     if (!user) {
//         res.status(404).json({ message: "User name not found." })
//     } else {
//         res.status(200).json(user)
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })

//______________________________________________________________________________________//

//Q5:
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = 3000;
const USERS_FILE = path.join(__dirname, "users.json");

app.get("/user", (req, res) => {
    const data = fs.readFileSync(USERS_FILE, "utf8");
    const users = JSON.parse(data);

    res.status(200).json(users)
})

app.listen(port, () => {
    console.log(`Server is running on port ${port} .... 🌸`);
})

//______________________________________________________________________________________//

//Q6:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.get("/user/filter", (req, res) => {
//     const minAge = Number(req.query.minAge);

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const filtered = users.filter((u) => u.age >= minAge);

//     if (filtered.length === 0) {
//         res.status(404).json({ message: "no user found" })
//     } else {
//         res.status(200).json(filtered)
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })

//______________________________________________________________________________________//

//Q7:
// const express = require("express");
// const fs = require("fs");
// const path = require("path");

// const app = express();
// const port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// app.get("/user/:id", (req, res) => {
//     const id = Number(req.params.id);

//     const data = fs.readFileSync(USERS_FILE, "utf8");
//     const users = JSON.parse(data);

//     const user = users.find((u) => u.id == id);

//     if (!user) {
//         res.status(404).json({ message: "User not found." })
//     } else {
//         res.status(200).json(user)
//     }
// })

// app.listen(port, () => {
//     console.log(`Server is running on port ${port} .... 🌸`);
// })