const express = require("express");
const router = express.Router();
const userContoller = require("../controllers/userController");

router.post("/UserLogin", userContoller.UserLogin);
router.get("/userTaskDisplay", userContoller.UserTaskDisplay);
router.post("/ChangeTaskStatus", userContoller.ChangeTaskStatus);
router.get("/GetTaskDetail/:id", userContoller.GetTaskDetail);

module.exports = router;
