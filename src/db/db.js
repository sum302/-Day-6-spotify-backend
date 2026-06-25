const mongoose=require('mongoose');



async function connectDB(){

    try{
await mongoose.connect(process.env.MONGO_URI)
console.log('Databse connect successfully');
    }
    catch(error){
console.log("Databse connection error:",error);
    }
}
module.exports=connectDB;