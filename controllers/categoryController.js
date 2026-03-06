const categoryModel = require("../models/categoryModel")

exports.createCategory = async (req, res, next) => {
    try {
        const { name } = req.body;

        if (!name) {
            res?.status(400).json({
                status: "name of the category is required"
            });
        }
        const newCategory = await categoryModel.create({ name });

        res?.status(201).json({
            status: "Category created successfully",
            data: newCategory
        });
    }catch (err){
        res?.status(400).json({
            status: err.message
        });
    }
};

// get
exports.getCategory = async (req, res, next) => {
  try {
    const { name } = req.query;
    const matchStage = {};

    if (name) {
      matchStage.name = { $regex: name, $options: "i" };
    }

    const categories = await categoryModel.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "subcategories",
          localField: "_id",
          foreignField: "categoryId",
          as: "subcategories",
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "subcategories._id",
          foreignField: "subcategoryId",
          as: "products",
        },
      },
      { $sort: { createdAt: -1 } },
    ]);
    res.status(200).json({
      status: "success",
      data: categories,
    });
  } catch (err) {
    res.status(400).json({
      status: err.message,
    });
  }
};
