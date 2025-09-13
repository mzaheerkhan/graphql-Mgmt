import { Schema } from "mongoose";
import mongoose from "mongoose";

 const ClientSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },      

    phone: {
        type: String,
        required: true
    }
})


const Client = mongoose.model('Client', ClientSchema);
 export default Client;