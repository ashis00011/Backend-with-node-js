const express = require("express");
const cors = require("cors");
const app = express();

const blogRouter = require("./routes/blogRoutes");
const authRouter = require("./routes/authRoutes");
const categoryRouter = require("./routes/categoryRoutes");
const subcategoryRouter = require("./routes/subcategoryRoutes");
const productRouter = require("./routes/productRoutes");

app.use(cors({
  origin: '*',
  methods: ['GET', 'PUT', 'POST', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']  // Add 'Authorization' to allowed headers
}));

app.use(express.json());
app.use("/api/v1/", blogRouter);
app.use("/api/v1/", authRouter);
app.use("/api/v1/", categoryRouter);
app.use("/api/v1/", subcategoryRouter);
app.use("/api/v1/", productRouter);


module.exports = app;