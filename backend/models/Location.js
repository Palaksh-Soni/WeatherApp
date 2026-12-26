import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const locationSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    city: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    latitude: {
        type: Number,
        required: true,
    },
    longitude: {
        type: Number,
        required: true,
    },
    timezone: {
        type: String,
        required: true
    }
}, {timestamps: true});

locationSchema.index({user:1, city:1, country:1}, {unique: true});

const Location = mongoose.model("Location", locationSchema);

export default Location;