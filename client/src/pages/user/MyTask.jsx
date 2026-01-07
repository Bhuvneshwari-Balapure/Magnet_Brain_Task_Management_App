import { useEffect, useState } from "react";
import $ from "jquery";
import { useNavigate } from "react-router-dom";
import "./mytask.css";

function MyTask() {
  const [mydata, setMyData] = useState([]);
  const navigate = useNavigate();

  // Fetch tasks assigned to this user
  const loadData = () => {
    const userId = localStorage.getItem("User Id");
    $.ajax({
      url: `http://localhost:8000/user/userTaskDisplay?id=${userId}`,
      method: "GET",
      success: (res) => {
        setMyData(res);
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

  // Change task status
  const ChangeStatus = (id) => {
    $.ajax({
      url: "http://localhost:8000/user/ChangeTaskStatus",
      method: "POST",
      data: { id: id },
      success: (res) => {
        loadData();
        console.log(res);
      },
      error: (err) => {
        console.log(err);
        alert("Error updating task status");
      },
    });
  };

  // View task detail
  const viewTask = (id) => {
    navigate(`/userLayout/taskDetail/${id}`);
  };

  let sno = 0;
  return (
    <div className="rightSide">
      <h2>Tasks Assigned To Me</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Task Title</th>
            <th>Show Task</th>
            <th>Task Status</th>
          </tr>
        </thead>
        <tbody>
          {mydata.length > 0 ? (
            mydata.map((key) => {
              sno++;
              const statusClass =
                key.status === "Complete" ? "btn-complete" : "btn-pending";
              return (
                <tr key={key._id}>
                  <td>{sno}</td>
                  <td>{key.tasktitle}</td>
                  <td>
                    <button
                      className="btn-show"
                      onClick={() => viewTask(key._id)}
                    >
                      Show Task
                    </button>
                  </td>
                  <td>
                    <button
                      className={statusClass}
                      onClick={() => ChangeStatus(key._id)}
                    >
                      {key.status}
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="4" className="no-task">
                No tasks found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MyTask;
