const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
router.post("/adminLogin", adminController.adminLogin);
router.post("/createUser", adminController.CreateUser);
router.get("/displayUser", adminController.DisplayUser);
router.delete("/deleteUser/:id", adminController.DeleteUser);
router.post("/assignTask", adminController.AssignTask);
router.get("/taskDisplay", adminController.TaskDisplay);
router.get("/displayUserName/:id", adminController.DisplayUserName);
router.delete("/DelTask/:id", adminController.DeleteTask);
router.get("/GetTaskDetailForEdit/:id", adminController.GetEditTaskDetail);
router.put("/updateTask", adminController.UpdateTask);

module.exports = router;
