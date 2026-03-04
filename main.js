const { log } = require("console");
const express = require("express");
const { randomUUID } = require("crypto");
const fs = require("node:fs");
const path = require("node:path");
const app = express();
const port = 3000;
const filepath = path.resolve("./users.json");
app.use(express.json());
// // // // // 7
app.get("/user/:id", (req, res, next) => {
  const id = req.params.id;
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);
  const user = users.find((user) => {
    return user.id == id;
  });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json(user);
});

// // // // // 6
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.min);
  if (req.query.min == undefined) {
    return res.status(400).json({ message: "Minimum age is required" });
  }
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);
  const FilterUsers = users.filter((user) => user.age >= minAge);
  if (FilterUsers.length == 0) {
    return res.status(404).json({ message: "No users found" });
  }
  return res.status(200).json(FilterUsers);
});

// // // // // // 5
app.get("/user", (req, res, next) => {
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);

  return res.status(200).json(users);
});

// // // // // 4
app.get("/user/getByName", (req, res, next) => {
  const name = req.query.name;
  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);
  const user = users.find((user) => {
    return user.username == name;
  });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  return res.status(200).json({
    message: "User found successfully",
    user: user,
  });
});

// // // // // 3
app.delete("/user/:id", (req, res, next) => {
  const id = req.params.id || req.body.id;
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);
  const user = users.find((user) => {
    return user.id === id;
  });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  const DeleteUser = users.find((user) => user.id == id);

  fs.writeFileSync(filepath, JSON.stringify(DeleteUser, null, 2));

  return res.status(200).json({ message: "User deleted successfully", user });
});

// // // /// // 2
app.patch("/user/:id", (req, res, next) => {
  console.log(req.body);
  const { username, age, email, password } = req.body;
  console.log({ username, age, email, password });

  const id = req.params.id;
  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);

  const checkUserId = users.find((user) => {
    return user.id == id;
  });

  if (!checkUserId) {
    return res.status(404).json({ message: "user not found" });
  }
  if (username !== undefined) {
    users.username = username;
  }
  if (age !== undefined) {
    users.age = age;
  }
  if (email !== undefined) {
    users.email = email;
  }
  fs.writeFileSync(filepath, JSON.stringify(users, null, 2));

  return res.status(200).json({
    message: "User updated successfully",
    user: users,
  });
});

// // // // // 1
app.post("/user", (req, res, next) => {
  console.log(req.body);
  const { id, username, age, email, password } = req.body;
  console.log({ id, username, email, password });

  const data = fs.readFileSync(filepath, "utf-8");
  const users = JSON.parse(data);

  const checkUserExist = users.find((user) => {
    return user.email == email;
  });
  if (checkUserExist) {
    return res.status(409).json({ message: "Email is Exist" });
  }
  const newUser = { id: randomUUID(), username, age, email, password };
  users.push(newUser);
  fs.writeFileSync(filepath, JSON.stringify(users, null, 2));
  return res
    .status(201)
    .json({ message: "user added succusflly", user: newUser });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}👍🚀`);
});
