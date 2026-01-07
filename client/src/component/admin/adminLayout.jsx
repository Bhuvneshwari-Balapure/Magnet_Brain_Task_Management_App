import AdminHeader from "./adHeader";
import AdminHome from "../../pages/admin/AdminHome";

const AdminLayout = () => {
  return (
    <>
      <div className="admin">
        <div className="admintop">
          <AdminHeader />
        </div>

        <div className="adminBottom">
          <AdminHome />
        </div>
      </div>
    </>
  );
};
export default AdminLayout;
