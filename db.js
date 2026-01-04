import mongoose from "mongoose";
// const MONGO_URI="mongodb://localhost:27017/curd"
const MONGO_URI="mongodb+srv://an5922202_db_user:aru102006@cluster0.9smcp8x.mongodb.net/curd"
const connectDb=async ()=>{
try {
    await mongoose.connect(MONGO_URI);
    console.log("mongoDb connected!")
} catch (error) {
  console.log(error)  
}
};

export default connectDb;