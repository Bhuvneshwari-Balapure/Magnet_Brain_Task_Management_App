import { Link, Outlet } from "react-router-dom";

function AdminHome() {
  return (
    <div className="admin-container">
      <div className="admin-nav">
        <h4>Navigation</h4>
        <Link to="createUser" className="nav-link">
          Create New User
        </Link>
        <Link to="displayUser" className="nav-link">
          Display User
        </Link>
        <Link to="taskDisplay" className="nav-link">
          Task Display
        </Link>
      </div>

      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminHome;
