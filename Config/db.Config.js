const db=require("mongoose");
//Connection   strict connection
// const mongoDbURL="mongodb+srv://admin:Admin123@cluster0.belwdgd.mongodb.net/Ecommerce?appName=Cluster0"
async function connectionWithDB() {
    const connection=await db.connect("mongodb://localhost:27017/E-commerce");
    console.log("welcome to database")
    try{
     if(!connection){
       throw new Error ("db not connected")
     }
     console.log("db connected");
    }
    
    catch(error){
        if(error){
            process.exit(0);


        }
    }
    
}
module.exports=connectionWithDB;