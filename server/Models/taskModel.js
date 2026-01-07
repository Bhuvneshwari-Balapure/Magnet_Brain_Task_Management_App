const mongoose = require("mongoose");
const taskShema = new mongoose.Schema({
  tasktitle: {
    type: String,
    require: true,
  },
  taskdetail: String,
  status: { type: String, default: "Incomplete" },
  dueDate: { type: Date },
  userid: {
    type: mongoose.Types.ObjectId,
    ref: "user",
  },
  // username: {
  //   type: mongoose.Types.ObjectId,
  //   ref: "user",
  // },
});
module.exports = mongoose.model("task", taskShema);
