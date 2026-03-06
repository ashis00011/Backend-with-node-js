const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema(
    {
        name: {
            type : String,
            require:true,
        },
        categoryId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "categorys", 
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("sub_category", subCategorySchema);