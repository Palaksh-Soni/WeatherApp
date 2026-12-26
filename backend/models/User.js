import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: {
        type: String,
        trim: true,
        required: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true, 
        trim: true,
        unique: true
    },
    passwordHash: {
        type: String,
        required: true
    }
});

const User = mongoose.model("User", userSchema);


export default User;
