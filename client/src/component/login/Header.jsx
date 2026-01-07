import Container from "react-bootstrap/Container";
import Navbar from "react-bootstrap/Navbar";

const Header = () => {
  return (
    <>
      <Navbar style={{ backgroundColor: "rgba(4, 23, 116, 0.7)" }}>
        <Container>
          <p style={{ color: "white", fontSize: "30px" }}>
            Task Management App
          </p>

          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end"></Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
};
export default Header;
