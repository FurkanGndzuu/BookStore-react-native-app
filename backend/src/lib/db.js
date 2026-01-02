import mongoose from 'mongoose';
import { ENV } from '../config/env.js'


export const ConnectDB =  async() => {

    try {
        await mongoose.connect(ENV.MONGO_URI)
        console.log("Succesfully Connected")
    } catch (error) {
       console.log(error);
        process.exit(1);    }

}

