import Header from "./Header";

import { Outlet } from "react-router-dom";
const Layout = () => {
  return (
    <>
      <Header />
      <hr size="4" color="blue" />
      <Outlet />
    </>
  );
};
export default Layout;
