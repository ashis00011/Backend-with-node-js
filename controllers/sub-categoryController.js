const subcategoryModel = require("../models/sub-categoryModel")

exports.createSubCategory = async (req, res, next) => {
    try {
        const { name,categoryId } = req.body;

        if (!name || !categoryId) {
            res?.status(400).json({
                status: "name of the Sub category and categoryId are required"
            });
        }
        const newSubCategory = await subcategoryModel.create({ name , categoryId });

        res?.status(201).json({
            status: "Sub Category created successfully",
            data: newSubCategory
        });
    }catch (err){
        res?.status(400).json({
            status: err.message
        });
    }
};

// get
exports.getSubCategory = async (req, res, next) => {
  try {
    const { name } = req.query;
    const matchStage = {};

    if (name) {
      matchStage.name = { $regex: name, $options: "i" };
    }

    const subcategories = await subcategoryModel.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "categories",
          localField: "categoryId",
          foreignField: "_id",
          as: "categoryDetails",
        },
      },
      {
        $unwind: {
          path: "$categoryDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "subcategoryId",
          as: "productDetails",
        },
      },
      { $sort: { createdAt: -1 } },
    ]);
    res.status(200).json({
      status: "success",
      data: subcategories,
    });
  } catch (err) {
    res.status(400).json({
      status: err.message,
    });
  }
};
