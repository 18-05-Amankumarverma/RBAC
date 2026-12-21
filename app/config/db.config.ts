import mongoose, { MongooseError } from "mongoose";
import type { Mongoose } from "mongoose";

async function databaseConnection():Promise<void> {
    const mongodbURI:string = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/RBAC'
    try {
        const connect: Mongoose = await mongoose.connect(mongodbURI);
        // console.log(connect)
        console.log(
            `Database connected : ${connect.connection.host}, ${connect.connection.name}  `
        )
    }
    catch (err) {
        if (err instanceof MongooseError) {
            console.log("Mongoose database error : ", err)
        }
        else {
            console.error("Unexpected database error:", err);
        }
        process.exit(1)
    }
}

export default databaseConnection