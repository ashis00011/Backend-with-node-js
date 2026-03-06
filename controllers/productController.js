const productModel = require("../models/productModel");

exports.createproduct = async (req, res, next) => {
    try {
        const { name,price ,subcategoryId } = req.body;

        if (!name ||!price || !subcategoryId) {
            res?.status(400).json({
                status: "name price of the product and subcategoryId are required"
            });
        }
        const newProduct = await productModel.create({ name ,price , subcategoryId });

        res?.status(201).json({
            status: "Product created successfully",
            data: newProduct
        });
    }catch (err){
        res?.status(400).json({
            status: err.message
        });
    }
};


exports.getProduct = async (req, res, next) => {
  try {
    const { name } = req.query;
    const matchStage = {};

    if (name) {
      matchStage.name = { $regex: name, $options: "i" };
    }

    const products = await productModel.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "subcategories",
          localField: "subcategoryId",
          foreignField: "_id",
          as: "subcategoryDetails",
        },
      },
      {
        $unwind: {
          path: "$subcategoryDetails",
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: "categories",
          localField: "subcategoryDetails.categoryId",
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
      { $sort: { createdAt: -1 } },
    ]);
    res.status(200).json({
      status: "success",
      data: products,
    });
  } catch (err) {
    res.status(400).json({
      status: err.message,
    });
  }
};
