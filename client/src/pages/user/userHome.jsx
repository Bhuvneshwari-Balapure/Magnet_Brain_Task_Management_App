import { Link, Outlet } from "react-router-dom";

function UserHome() {
  return (
    <>
      <div style={{ width: "100%", height: "100vh" }}>
        <table width="100%" border="1" style={{ height: "100%" }}>
          <tbody>
            <tr>
              {/* Navigation Section */}
              <td
                width="20%"
                valign="top"
                style={{
                  backgroundColor: "#021f68ff",
                  padding: "10px",
                  color: "white",
                }}
              >
                <h4>Navigation</h4>
                <Link
                  to="myTask"
                  style={{
                    display: "block",
                    margin: "40px 0",
                    color: "white",
                    textDecoration: "none",
                    fontSize: "25px",
                  }}
                >
                  My Task
                </Link>
              </td>

              {/* Content Section */}
              <td width="80%" valign="top" style={{ padding: "20px" }}>
                <Outlet />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default UserHome;
