const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyparser = require("body-parser");
const cors = require("cors");

const AdminRoute = require("./Route/AdminRoute");
const UserRoute = require("./Route/userRoute");
//dotenv configure
require("dotenv").config();

// Body-parser middleware
app.use(bodyparser.urlencoded({ extended: true }));
app.use(bodyparser.json());

//cors
app.use(cors());
//port number
let port = process.env.PORT;

//mongoose Connected
mongoose.connect(process.env.CONNECTION).then(() => {
  console.log("DB connected!!!");
});

//Routes
app.use("/admin", AdminRoute);
app.use("/user", UserRoute);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
