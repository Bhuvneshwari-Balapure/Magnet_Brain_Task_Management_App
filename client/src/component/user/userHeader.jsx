import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserHeader() {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("User Name")) {
      navigate("/login");
    }
    setUserName(localStorage.getItem("User Name"));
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
          backgroundColor: "#2f0276ff",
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
        <h3>Wellcome {userName} |</h3>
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
}

export default UserHeader;
