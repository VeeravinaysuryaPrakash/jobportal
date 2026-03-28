import mongoose from "mongoose";

const connectDB = async () => {
    const primary = process.env.MONGO_URI;
    const fallback = process.env.MONGO_URI_LOCAL || "mongodb://localhost:27017/jobportal";
    try {
        await mongoose.connect(primary);
        console.log('mongodb connected successfully');
    } catch (error) {
        console.log(error);
        const msg = String(error && error.message || "");
        if (msg.includes('ENOTFOUND') || msg.includes('querySrv ENOTFOUND')) {
            try {
                await mongoose.connect(fallback);
                console.log('mongodb connected successfully (fallback)');
            } catch (err2) {
                console.log(err2);
            }
        }
    }
}
export default connectDB;