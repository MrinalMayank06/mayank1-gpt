import mongoose from "mongoose";

const promtSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true


    },

    role: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

export const Promt = mongoose.model("Promt", promtSchema);
