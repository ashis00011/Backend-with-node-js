const mongoose = require("mongoose");

const authSchema = new mongoose.Schema(
    {
        name: {
            type : String,
            require:true,
        },
        password: {
            type: String,
            require:true,
        },
        email: {
            type: String,
            unique:true,
            require:true
        },
        otp: {
            type: String,
        },
        otpExpiry: {
            type: Date,
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("auth", authSchema);