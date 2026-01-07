import { useEffect, useState } from "react";
import $ from "jquery";
import { useParams, useNavigate } from "react-router-dom";
import "./mytask.css";

function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const navigate = useNavigate();

  const loadTask = () => {
    $.ajax({
      url: `http://localhost:8000/user/GetTaskDetail/${id}`,
      method: "GET",
      success: (res) => setTask(res),
      error: (err) => {
        console.log(err);
        alert("Error fetching task details");
      },
    });
  };

  useEffect(() => {
    loadTask();
  }, [id]);

  return (
    <div className="rightSide">
      <h2>Task Detail</h2>
      {task ? (
        <div className="task-detail">
          <p>
            <strong>Title:</strong> {task.tasktitle}
          </p>
          <p>
            <strong>Detail:</strong> {task.taskdetail}
          </p>
          <p>
            <strong>Status:</strong> {task.status}
          </p>
          <p>
            <strong>Due Date:</strong>{" "}
            {task.dueDate
              ? new Date(
                  task.dueDate.$date || task.dueDate
                ).toLocaleDateString()
              : "-"}
          </p>

          <button className="btn-back" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      ) : (
        <p>Loading task details...</p>
      )}
    </div>
  );
}

export default TaskDetail;
