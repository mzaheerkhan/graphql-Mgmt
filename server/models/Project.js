import { Schema } from "mongoose";
import mongoose from "mongoose";


const ProjectSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {           

        type: String,
        required: true,
        enum: ['Not Started', 'In Progress', 'Completed']
    },
    clientId: {
        type: Schema.Types.ObjectId,
        ref: 'Client'
    }
})


const Project = mongoose.model('Project', ProjectSchema);
    export default Project;

