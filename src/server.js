import express from "express";
import dotenv from "dotenv";
import userRoute from "./routes/user.route.js"
import connectDB from "./config/db.js";
import { globalErrorHandler } from "./middlewares/globalError.middleware.js";

dotenv.config();

//database connection
connectDB()

const app = express();
const port = process.env.PORT || 4500;


//inbuild middleware to parse json data
app.use(express.json())

//in-build middle ware to parse form data
app.use(express.urlencoded({extended:true}))
app.use("/uploads", express.static("uploads"));

// First route
app.get("/", (req, res) => {
  res.status(200).send("Express js is running haha");
});


//global error handling middleware
app.use("/user", userRoute);


app.use(globalErrorHandler)





app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
