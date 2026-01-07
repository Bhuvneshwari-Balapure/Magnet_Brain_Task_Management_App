import UserHome from "../../pages/user/userHome";
import UserHeader from "./userHeader";

const UserLayout = () => {
  return (
    <>
      <div className="admin">
        <div className="admintop">
          <UserHeader />
        </div>

        <div className="adminBottom">
          <UserHome />
        </div>
      </div>
    </>
  );
};
export default UserLayout;
