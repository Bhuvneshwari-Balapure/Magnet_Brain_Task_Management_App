import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AdminHeader = () => {
  const [adminName, setAdminName] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("adminname")) {
      navigate("/login");
    }
    setAdminName(localStorage.getItem("adminname"));
  }, []);
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };
  return (
    <>
      <div
        style={{
          height: "40px",
          width: "100%",
          backgroundColor: "#03497fff",
          color: "white",
          textAlign: "center",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: "30px",
          padding: "10px",
        }}
      >
        <h3>Wellcome {adminName} |</h3>
        <a
          href="#"
          style={{
            textDecoration: "none",
            color: "white",
          }}
          onClick={logout}
        >
          LOGOUT
        </a>
      </div>
    </>
  );
};
export default AdminHeader;
