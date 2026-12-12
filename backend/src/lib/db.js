import mongoose from "mongoose";


export async function connectDB()
{
    try {
        const mongoUri = process.env.DB_URL;

        if(!mongoUri)
        {
            throw new Error("MONGO_URI is required");
        }

        const conn = await mongoose.connect(mongoUri);

        console.log("MongoDB Connected Sucessfully", conn.connection.host);

    } catch (error) {
        console.log("MongoDB connection error: ", error.message);
        process.exit(1);

        // 1 means failed 0 means success
    }
}