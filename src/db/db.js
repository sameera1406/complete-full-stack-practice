const mongoose=require('mongoose')
async function connectDB(){
  await mongoose.connect("mongodb+srv://sam:jDlEeEStjjFr8rtn@cluster0.aojmeyn.mongodb.net/project-1")
  console.log("connected to database")
}
module.exports=connectDB