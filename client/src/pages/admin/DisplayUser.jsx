import { useState, useEffect } from "react";
import $ from "jquery";
import { useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa";

import "./displayUser.css"; // your external CSS file

function DisplayUser() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();
  const usersPerPage = 5;

  // fetch user data with simple pagination
  const loadData = (pageNum = 1) => {
    $.ajax({
      url: "http://localhost:8000/admin/displayUser",
      method: "GET",
      success: (res) => {
        const totalUsers = res.length;
        setTotalPages(Math.ceil(totalUsers / usersPerPage));

        const startIndex = (pageNum - 1) * usersPerPage;
        const paginatedData = res.slice(startIndex, startIndex + usersPerPage);

        setData(paginatedData);
        setPage(pageNum);
      },
      error: (err) => {
        console.log(err);
        alert("Error fetching users");
      },
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  // Assign task
  const taskAssign = (id) => {
    navigate(`/adminLayout/UserTaskAssing/${id}`);
  };

  // Remove user
  const removeUser = (id) => {
    if (window.confirm("Are you sure you want to remove this user?")) {
      $.ajax({
        url: `http://localhost:8000/admin/deleteUser/${id}`,
        method: "DELETE",
        success: (res) => {
          alert("User removed successfully");
          loadData(page);
          loadData();
          console.log(res);
        },
        error: (err) => {
          console.log(err);
          alert("Error removing user");
        },
      });
    }
  };

  const goPrev = () => {
    if (page > 1) loadData(page - 1);
  };

  const goNext = () => {
    if (page < totalPages) loadData(page + 1);
  };

  return (
    <div className="displayUser-container">
      <h2>User Management</h2>
      <table className="custom-table">
        <thead>
          <tr>
            <th>#</th>
            <th>User Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Designation</th>
            <th>Assign Task</th>
            <th>Remove User</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1 + (page - 1) * usersPerPage}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>
                <td>{user.role}</td>
                <td>
                  <button
                    className="btn-assign"
                    onClick={() => taskAssign(user._id)}
                  >
                    Assign Task
                  </button>
                </td>
                <td>
                  <FaTrash
                    className="icon-remove"
                    onClick={() => removeUser(user._id)}
                    title="Remove User"
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No users found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={goPrev} disabled={page === 1}>
          Prev
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button onClick={goNext} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

export default DisplayUser;
