import express from "express";
import fs from "fs/promises";

const app = express();
const PORT = 3000;
app.use(express.json());

const read = async () => JSON.parse(await fs.readFile("users.json", "utf8"));
const write = async (u) => fs.writeFile("users.json", JSON.stringify(u, null, 2));
const resH = (r, s, d) => r.status(s).json(d);

app.get("/users", async (req, res) => resH(res, 200, await read()));
app.get("/user/:id", async (req, res) => {
  const u = (await read()).find((x) => x.id === +req.params.id);
  u ? resH(res, 200, u) : resH(res, 404, {error: "User not found"});
});

app.post("/users", async (req, res) => {
  const {name, age} = req.body;
  if (!name || isNaN(+age)) return resH(res, 400, {error: "Name and age required"});
  const users = await read();
  const id = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = {id, name, age: +age};
  users.push(newUser);
  await write(users);
  resH(res, 201, newUser);
});

app.put("/users/:id", async (req, res) => {
  const {name, age} = req.body;
  const users = await read();
  const i = users.findIndex((u) => u.id === +req.params.id);
  if (i === -1) return resH(res, 400, {error: "User not found!"});
  if (!name || isNaN(+age)) return resH(res, 400, {error: "Name and Age required!"});
  users[i] = {id: users[i].id, name, age: +age};
  await write(users);
  resH(res, 200, users[i]);
});

app.delete("/users/:id", async (req, res) => {
  const users = await read();
  const i = users.findIndex((u) => u.id === +req.params.id);
  if (i === -1) return resH(res, 400, {error: "User not found!"});
  const d = users.splice(i, 1);
  await write(users);
  resH(res, 200, {message: "User deleted successfully", deletedUser: d});
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
