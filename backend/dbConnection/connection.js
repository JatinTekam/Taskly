import mongoose from "mongoose";
async function mongoConnection(){
    return mongoose.connect(`${process.env.DB_URL}`);
}

export default mongoConnection;

