const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type : String,
            require:true,
        },
        price: {
            type : Number,
            require:true,
        },
        subcategoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "sub_categorys", 
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("product", productSchema);