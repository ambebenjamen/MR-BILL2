const express = require('express');
require('dotenv').config();
const PORT = process.env.PORT
const userRoute = require("./router/user.route")

const app = express();

app.use(express.json());

const users=[
  {
name:"MR Benjamen",
  post:"Developer"
  },
  {
name:"MS DRENA",
  post:"Designer"
  },
  
]
app.get('/post', (req, res) => {
  res.json(users);

})
app.get('/', (req, res) => {
  res.send("Welcome to LAMBI")
});
app.use("/user", userRoute);

app.listen(PORT, ()=>{
  console.log(`Server is running on port ${PORT}`);

})
 