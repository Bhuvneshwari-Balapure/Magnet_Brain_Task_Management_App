import { useState, useEffect } from "react";
import { Form, Input, message } from "antd";
import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import $ from "jquery";

function TaskAssign() {
  const { id } = useParams();
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDetail, setTaskDetail] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [user, setUser] = useState(null);

  // Fetch user details using AJAX
  const fetchUser = () => {
    $.ajax({
      url: `http://localhost:8000/admin/displayUserName/${id}`,
      method: "GET",
      success: (res) => {
        setUser(res);
      },
      error: (err) => {
        console.log(err);
        alert("Error fetching user details");
      },
    });
  };

  useEffect(() => {
    fetchUser();
  }, [id]);

  // Assign task to user
  const taskAssignToUser = () => {
    if (!taskTitle || !dueDate) {
      message.error("Please enter task title and due date");
      return;
    }

    $.ajax({
      url: "http://localhost:8000/admin/assignTask",
      method: "POST",
      data: {
        id: id,
        taskTitle: taskTitle,
        taskDetail: taskDetail,
        dueDate: dueDate,
      },
      success: (res) => {
        message.success(res.msg);
        setTaskTitle("");
        setTaskDetail("");
        setDueDate("");
      },
      error: (err) => {
        console.log(err);
        alert("Error assigning task");
      },
    });
  };

  return (
    <div className="rightSide">
      <h3>Assign New Task To {user ? user.username : "Loading..."}</h3>
      <Form>
        <Form.Item label="Task Title">
          <Input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />
        </Form.Item>

        <Form.Item label="Task Description">
          <Input.TextArea
            rows={3}
            value={taskDetail}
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

        <Button variant="primary" onClick={taskAssignToUser}>
          Assign Task
        </Button>
      </Form>
    </div>
  );
}

export default TaskAssign;
