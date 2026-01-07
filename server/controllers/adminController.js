const adminModel = require("../Models/adminModel");
const UserModel = require("../Models/UserModel");
const taskModel = require("../Models/taskModel");
const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const Admin = await adminModel.findOne({ email: email });
    console.log(Admin);

    if (!Admin) {
      return res.status(404).send({ msg: "Invalid Email Id" });
    }
    if (Admin.password !== password) {
      return res.status(404).send({ msg: "Invalid Password" });
    }
    res.status(200).send(Admin);
  } catch (error) {
    console.log(error);
  }
};

const CreateUser = async (req, res) => {
  const { username, role, email, password } = req.body;
  try {
    const User = await UserModel.create({
      username: username,
      role: role,
      email: email,
      password: password,
    });
    if (User) {
      res.status(200).send({ msg: "User Created Successfully" });
    } else {
      res.status(500).send({ msg: "Error in Server" });
    }
  } catch (error) {
    console.log(error);
  }
};

const DisplayUser = async (req, res) => {
  const User = await UserModel.find();
  res.status(200).send(User);
};
const AssignTask = async (req, res) => {
  try {
    const { id, taskTitle, taskDetail, dueDate } = req.body;

    const Task = await taskModel.create({
      tasktitle: taskTitle,
      taskdetail: taskDetail,
      userid: id,
      // username: id,
      dueDate: dueDate,
    });

    res.status(200).json({ msg: "Task Successfully Assigned" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server Error" });
  }
};

const TaskDisplay = async (req, res) => {
  const user = await taskModel.find().populate("userid", "username");
  res.status(200).send(user);
};
const DisplayUserName = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    console.log(user);
    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.log(error);
  }
};
const DeleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await taskModel.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({ msg: "Task Not Found" });
    }

    res.status(200).json({ msg: "Successfully Delteted" });
  } catch (error) {
    res.status(400).send(error);
  }
};
const GetEditTaskDetail = async (req, res) => {
  try {
    const task = await taskModel
      .findById(req.params.id)
      .populate("userid", "username");
    if (!task) {
      return res.status(404).json({ msg: "Task Not Found" });
    }
    return res.status(200).json(task);
  } catch (error) {
    res.status(400).send({ msg: "Error Fetching Task details" });
  }
};
const UpdateTask = async (req, res) => {
  try {
    const { id, tasktitle, taskdetail } = req.body;
    const task = await taskModel.findByIdAndUpdate(id, {
      tasktitle,
      taskdetail,
    });
    if (!task) {
      return res.status(404).json({ msg: "Task Not Found" });
    }
    return res.status(200).json({ mag: "Task Successfully Updated" });
  } catch (error) {
    return res.status(404).json({ msg: "Error Updating Task" });
  }
};
const DeleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Remove the user
    const user = await UserModel.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Optional: Remove all tasks assigned to this user
    await taskModel.deleteMany({ userid: id });

    res.status(200).json({ msg: "User removed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

module.exports = {
  adminLogin,
  CreateUser,
  DisplayUser,
  DeleteUser,
  AssignTask,
  TaskDisplay,
  DisplayUserName,
  DeleteTask,
  GetEditTaskDetail,
  UpdateTask,
};
