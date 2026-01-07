import { useState } from "react";
import $ from "jquery";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [input, setInput] = useState({ email: "", password: "" });
  const [userType, setUserType] = useState("");
  const navigate = useNavigate();

  // handle input changes
  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // handle login submit
  const handleSubmit = () => {
    if (!userType) {
      alert("Please select user type");
      return;
    }

    if (!input.email || !input.password) {
      alert("Please enter email and password");
      return;
    }

    let api =
      userType === "admin"
        ? "http://localhost:8000/admin/adminLogin"
        : "http://localhost:8000/user/UserLogin";

    $.ajax({
      url: api,
      method: "POST",
      data: input,
      success: (res) => {
        if (userType === "admin") {
          localStorage.setItem("adminname", res.name);
          alert("Admin login successful!");
          navigate("/adminLayout");
        } else {
          localStorage.setItem("User Name", res.username);
          localStorage.setItem("User Id", res.user._id);
          alert(res.msg);
          navigate("/userLayout");
        }
      },
      error: (err) => {
        console.log(err);
        alert(err.responseJSON ? err.responseJSON.msg : "Login failed!");
      },
    });
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <div className="input-field">
        <label>Email:</label>
        <input
          type="email"
          placeholder="Enter email"
          name="email"
          value={input.email}
          onChange={handleInput}
        />
      </div>

      <div className="input-field">
        <label>Password:</label>
        <input
          type="password"
          placeholder="Enter password"
          name="password"
          value={input.password}
          onChange={handleInput}
        />
      </div>

      <div className="input-field">
        <label>Login As:</label>
        <select value={userType} onChange={(e) => setUserType(e.target.value)}>
          <option value="">Select User Type</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
      </div>

      <button className="btn-login" onClick={handleSubmit}>
        Login
      </button>
    </div>
  );
}

export default LoginPage;
