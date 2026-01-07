import { useState, useEffect } from "react";
import $ from "jquery";
import { useNavigate } from "react-router-dom";
import "./displayTask.css";

function TaskDisplay() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // fetch task data using AJAX
  const loadData = () => {
    $.ajax({
      url: "http://localhost:8000/admin/taskDisplay",
      method: "GET",
      success: (res) => {
        setData(res);
        console.log(res);
      },
      error: (err) => {
        console.log(err);
        alert("Error fetching tasks");
      },
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  const delTask = (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    $.ajax({
      url: `http://localhost:8000/admin/DelTask/${id}`,
      method: "DELETE",
      success: (res) => {
        alert(res.msg);
        loadData();
      },
      error: (err) => {
        console.log(err);
        alert("Error deleting task");
      },
    });
  };

  const editTask = (id) => {
    navigate(`/adminLayout/editTask/${id}`);
  };

  return (
    <div className="task-display-container">
      <h2>Task Management</h2>
      <h6 className="text-danger">
        Task in Red color are due in 3 days or less
      </h6>
      <table className="custom-table">
        <thead>
          <tr>
            <th>#</th>
            <th>User Name</th>
            <th>Task Title</th>
            <th>Task Description</th>
            <th>Due Date</th>
            <th>Edit Task</th>
            <th>Delete Task</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((task, index) => {
              let rowClass = "";
              if (task.dueDate) {
                const today = new Date();
                const due = new Date(task.dueDate);
                const diffDays = Math.ceil(
                  (due - today) / (1000 * 60 * 60 * 24)
                );
                rowClass = diffDays <= 3 ? "red-row" : "blue-row";
              } else {
                rowClass = "blue-row";
              }

              return (
                <tr key={task._id} className={rowClass}>
                  <td>{index + 1}</td>
                  <td>{task.userid ? task.userid.username : "Unknown"}</td>
                  <td>{task.tasktitle}</td>
                  <td>{task.taskdetail}</td>
                  <td>
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="btn-action"
                      onClick={() => editTask(task._id)}
                    >
                      Edit
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn-action"
                      onClick={() => delTask(task._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7">No tasks found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskDisplay;
