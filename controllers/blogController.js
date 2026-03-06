const blogModel = require("../models/blogModel")

//create
exports.createBlog = async (req, res, next) => {
    try {
        const { title, content,userId } = req.body;

        if (!title || !content) {
            res?.status(400).json({
                status: "title, content, and author are required"
            });
        }

        const newBlog = await blogModel.create({ title, content, userId });

        res?.status(201).json({
            status: "Blog created successfully",
            data: newBlog
        });
    }catch (err){
        res?.status(400).json({
            status: err.message
        });
    }
};



// get
exports.getBlog = async (req, res, next) => {
  try {
    const { title, content, author } = req.query;
    const matchStage = {};

    if (title) {
      matchStage.title = { $regex: title, $options: "i" };
    }
    if (content) {
      matchStage.content = { $regex: content, $options: "i" };
    }
    if (author) {
      matchStage.author = { $regex: author, $options: "i" };
    }

 const blogs = await blogModel.aggregate([
  { $match: matchStage },
  {
    $lookup: {
      from: "auths", // collection name in MongoDB
      localField: "userId",
      foreignField: "_id",
      as: "userDetails",
    },
  },
  { $unwind: "$userDetails" },
  {
    $project: {
      title: 1,
      content: 1,
      author: 1,
      createdAt: 1,
      
      userDetails: 1 // ✅ include all user fields
    },
  },
  { $sort: { createdAt: -1 } },
]);


    res.status(200).json({
      status: "success",
      data: blogs,
    });
  } catch (err) {
    res.status(400).json({
      status: err.message,
    });
  }
};



//get by id
exports.getDetailBlog = async (req, res, next) => {
  try {
    const blogid = req.params.id
    const newblog = await blogModel.findById(blogid);
    res?.status(200).json({
      status: "success",
      data: newblog,
    });
  } catch (err) {
    res?.status(400).json({
      status: err,
    });
  }
};

//update
exports.updateBlog = async (req, res) => {
  const data = req.body;
  try{
    let post = await blogModel.findById(req.params.id);

    if(!post){
      return res.status(404).json({ msg: "Blog not found"});
    }

    const updatePost = await blogModel.findByIdAndUpdate(
      req.params.id,
      { $set: data },
      { new:true }
    );
    res?.status(200).json({
      status:"Successfully updated",
      data:{
        updatePost,
      },
    });

  }
  catch(err){
    console.log(err.message);
    res.status(500).send("Server error");
  }
};

//delete
exports.deleteBlog = async (req, res) => {
  try{
    let post = await blogModel.findById(req.params.id);

    if(!post){
      return res.status(404).json({ msg: "Blog not found"});
    }

    await blogModel.findByIdAndDelete(req.params.id);
    res.json({ msg: "Blog removed"});
  }
  catch(err){
    console.log(err.message);
    res.status(500).send("Server error");
  }
};


