import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./component/login/Layout";
import LoginPage from "./pages/Login/LoginPage";
import AdminLayout from "./component/admin/adminLayout";
import CreateUser from "./pages/admin/CreateUser";
import DisplayUser from "./pages/admin/DisplayUser";
import TaskAssign from "./pages/admin/TaskAssign";
import TaskDisplay from "./pages/admin/TaskDisplay";
import UserLayout from "./component/user/userLayout";
import EditTask from "./pages/admin/EditTask";
import MyTask from "./pages/user/MyTask";
import TaskDetail from "./pages/user/TaskDetail";
// import AdminHome from "./pages/admin/AdminHome";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login Route */}
        <Route path="/" element={<Layout />}>
          <Route index element={<LoginPage />} />
          <Route path="login" element={<LoginPage />} />
          {/* Admin Layout */}
          <Route path="adminLayout" element={<AdminLayout />}>
            {/* <Route index element={<AdminHome />} /> */}
            <Route index element={<CreateUser />} />
            <Route path="createUser" element={<CreateUser />} />
            <Route path="displayUser" element={<DisplayUser />} />
            <Route path="UserTaskAssing/:id" element={<TaskAssign />} />
            <Route path="taskDisplay" element={<TaskDisplay />} />
            <Route path="editTask/:id" element={<EditTask />} />
          </Route>

          {/* User Layout */}
          <Route path="userLayout" element={<UserLayout />}>
            <Route path="myTask" element={<MyTask />} />
            <Route path="taskDetail/:id" element={<TaskDetail />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
