import { Schema } from "mongoose";

const userSchema = new Schema({
    userName: {
        type: String,
        require: true,
        unique:true
    },
    userEmail: {
        type: String,
        require: true,
        unique:true
    },
    userPassoword:{
        type: String,
        require: true
    },
    userRole:{
        type: String,
        default: "user"
    }, 
        timestamps: true
    
});

export default moongose.model('User',userSchema);