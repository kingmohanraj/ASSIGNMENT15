 const express = require("express");
 const app = express();
 const port = 3030;

 app.use(express.json());

 let voters = [
    {Id: 205 , Name : "Raj" , age : 24 , email : "raj@MediaList.com"},
    {Id: 206 , Name : "Mohan" , age : 21, email : "mohan@MediaList.com" },
    {Id: 207 , Name : "Sakthi" , age : 45, email : "sakthi@MediaList.com"},
    {Id: 208 , Name : "Vel" , age : 48, email : "vel@MediaList.com"},
 ]
 let nextId = 209;

app.post("/voters/add",(req,res) => {
    const {Name , age , email } = req.body
    if(!Name || !age || !email ){
        return res.status(400).json ({massage:"Name and Age - Required" } );
    }
    const newVooter = {
        Id: String(nextId++),
        Name: Text(),
        age: String(),
        email : Text()

    };
    voters.push(newVooter);
    res.status(200).json({massage:"Voter added" });
})
app.get("/voters", (req , res) => {
    res.status(200).json(voters);

})


 app.listen (port , () => {
    console.log(`server is running on port ${port}`);
 })

// http://localhost:3030/voters .