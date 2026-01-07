import { Button, Form, Input, message } from "antd";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import $ from "jquery";

function EditTask() {
  const { id } = useParams();
  const [tasktitle, setTaskTitle] = useState("");
  const [taskdetail, setTaskDetail] = useState("");
  const [user, setUser] = useState(null);
  const [dueDate, setDueDate] = useState("");

  const navigate = useNavigate();

  // Fetch task details for edit
  const fetchDetail = () => {
    $.ajax({
      url: `http://localhost:8000/admin/GetTaskDetailForEdit/${id}`,
      method: "GET",
      success: (task) => {
        setTaskTitle(task.tasktitle);
        setTaskDetail(task.taskdetail);
        setDueDate(task.dueDate ? task.dueDate.split("T")[0] : ""); // auto-fill
        setUser(task.userid);
      },
      error: (err) => {
        console.log(err);
        alert("Error fetching task details");
      },
    });
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  // Update task using AJAX
  const updateTask = () => {
    if (!tasktitle) {
      message.error("Task title is required");
      return;
    }

    $.ajax({
      url: "http://localhost:8000/admin/updateTask",
      method: "PUT",
      data: {
        id: id,
        tasktitle: tasktitle,
        taskdetail: taskdetail,
        userid: user._id,
        dueDate,
      },
      success: (res) => {
        message.success(res.msg || "Task updated successfully");
        navigate("/adminLayout/TaskDisplay");
      },
      error: (err) => {
        console.log(err);
        message.error(err.responseJSON?.msg || "Error updating task");
      },
    });
  };

  return (
    <div className="rightSide">
      <h3>Edit Task For {user ? user.username : "Loading..."}</h3>
      <Form>
        <Form.Item label="Edit Task Title">
          <Input
            value={tasktitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
        </Form.Item>
        <Form.Item label="Enter Description">
          <Input.TextArea
            value={taskdetail}
            rows={3}
            onChange={(e) => setTaskDetail(e.target.value)}
          />
        </Form.Item>
        <Form.Item label="Due Date">
          <Input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </Form.Item>

        <Button type="primary" className="me-2" onClick={updateTask}>
          Update Task
        </Button>
      </Form>
    </div>
  );
}

export default EditTask;
