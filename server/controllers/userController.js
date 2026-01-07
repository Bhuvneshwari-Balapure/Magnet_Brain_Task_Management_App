const taskModel = require("../Models/taskModel");
const UserModel = require("../Models/UserModel");

const UserLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email: email });
    console.log(user._id);
    if (!user) {
      console.log("Invalid User Id");
      return res.status(404).send({ msg: "Invalid User ID" });
    }
    if (user.password != password) {
      return res.status(404).send({ msg: "Invalid User Password" });
    }
    return res
      .status(200)
      .send({ msg: "Login successful", username: user.username, user });
  } catch (error) {
    console.log(error);
  }
};

const UserTaskDisplay = async (req, res) => {
  const { id } = req.query;
  try {
    const task = await taskModel.find({ userid: id });
    return res.status(200).send(task);
  } catch (error) {
    console.log(error);
  }
};
const ChangeTaskStatus = async (req, res) => {
  const { id } = req.body;
  try {
    const task = await taskModel.findByIdAndUpdate(id, { status: "Complete" });
    res.status(200).send("ok");
  } catch (error) {
    console.log(error);
  }
};
const GetTaskDetail = async (req, res) => {
  try {
    const task = await taskModel.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }
    res.status(200).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  UserLogin,
  UserTaskDisplay,
  ChangeTaskStatus,
  GetTaskDetail,
};
