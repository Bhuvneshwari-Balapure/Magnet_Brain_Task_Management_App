import { useState } from "react";
import $ from "jquery";

function CreateUser() {
  const [input, setInput] = useState({
    username: "",
    role: "",
    email: "",
    password: "",
  });

  // handle input change
  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation
    if (!input.username || !input.role || !input.email || !input.password) {
      alert("Please fill all fields");
      return;
    }

    $.ajax({
      url: "http://localhost:8000/admin/createUser",
      method: "POST",
      data: input,
      success: (res) => {
        alert(res.msg);
        setInput({ username: "", role: "", email: "", password: "" });
      },
      error: (err) => {
        console.log(err);
        alert("Error creating user");
      },
    });
  };

  return (
    <div className="createUser-container">
      <h2>Create New User</h2>
      <form onSubmit={handleSubmit} className="createUser-form">
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={input.username}
            onChange={handleInput}
            placeholder="Enter username"
          />
        </div>

        <div className="form-group">
          <label>Role:</label>
          <select name="role" value={input.role} onChange={handleInput}>
            <option value="">Select role</option>
            <option value="backend Developer">Back End Designer</option>
            <option value="frontend Developer">Front End Designer</option>
            <option value="Python Developer">Python Developer</option>
            <option value="Java Developer">Java Developer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={input.email}
            onChange={handleInput}
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={input.password}
            onChange={handleInput}
            placeholder="Enter password"
          />
        </div>

        <button type="submit" className="btn-submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default CreateUser;
