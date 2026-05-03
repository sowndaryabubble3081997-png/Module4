
const server=require("../app");
const connectionWithDB=require("../src/Config/db.Config");

//1.DECLARING PORT NUMBER
const PORT=8000;
console.log(PORT);




//start server
server.listen(PORT,async()=>{
    await connectionWithDB();// db strict connection
    // if(err){
    //     console.log("error in db connection")
    // }
    console.log("server started......");
})
