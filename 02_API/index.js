const express = require("express");
const app = express();
const fs = require("fs");
const users = require("./MOCK_DATA.json");
const PORT = 3000;

app.get("/users" , (req , res)=>{
    const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>`;
   return  res.send(html);
});

app.get("/api/users", (req,res)=>{
    return res.json(users);
});

app.get("/api/users/:id",(req , res)=>{
    const id = Number(req.params.id);
    const user = users.find((user)=>user.id===id);
    return res.json(user);
} );

app.use(express.urlencoded({extended : false})); //Middleware for parsing json data...otherwise body will have no use...it tells body how to parse the data

/*
app.post("/api/users", (req, res) => {
    const body = req.body;
    users.push({...body , id : users.length+1});
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(req,res)=>{//we cannot use request respone in side this callback function because we already used it in its parent function
        return res.json({status:"Succes" , id : users.length + 1});
    });
    console.log("Body:", body);
   // return res.json({ status: "pending", received: body });
});

SAME CODE BELOW...CORRECT VERSION
*/

app.post("/api/users", (req, res) => {
    const body = req.body;
    users.push({ ...body, id: users.length + 1 });
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        if (err) {
            console.error("Error writing file:", err);
            return res.status(500).json({ status: "error", message: "Failed to save user" });
        }
        return res.json({ status: "Success", id: users.length });
    });

    console.log("Body:", body);
});

app.listen(PORT , ()=> {
    console.log("Server Started at http://localhost:3000");
});


/*
// UPDATE (PUT) – replace entire user

app.put("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "User not found" });
  }

  const updatedUser = { ...req.body, id }; // replace everything, keep same id
  users[index] = updatedUser;

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error", message: "Failed to update user" });
    }
    return res.json({ status: "Success", user: updatedUser });
  });
});


 // UPDATE (PATCH) – partial update

app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body }; // merge updates

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error", message: "Failed to patch user" });
    }
    return res.json({ status: "Success", user: users[index] });
  });
});

// DELETE

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "error", message: "User not found" });
  }

  const deletedUser = users.splice(index, 1)[0];

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error", message: "Failed to delete user" });
    }
    return res.json({ status: "Success", deleted: deletedUser });
  });
});
*/