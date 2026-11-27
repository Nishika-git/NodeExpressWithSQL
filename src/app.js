const express = require("express");
const studentRoutes = require("./routes/studentRoutes.js");

const app = express();
 
app.use(express.json());

app.use("/students", studentRoutes);

app.get("/" , (req, res)=>{
    res.json({
        message: "Node + Express + MySQL Api is running"
    });
});



app.listen(3000, () =>{
    console.log("Server is running on PORT=3000");
});