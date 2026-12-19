import { useRouter } from "next/router";
import AccessMatrix from "../../components/admin/AccessMatrix";
import AdminResourcePage from "../../components/admin/AdminResourcePage";
import ProfilePage from "../../components/admin/ProfilePage";
import UserManagementPage from "../../components/admin/UserManagementPage";
import AdminLayout from "../../components/layout/AdminLayout";

const sectionTitles = {
  users: "User management",
  roles: "Roles",
  permissions: "Permissions",
  categories: "Categories",
  products: "Products",
  access: "Access matrix",
  profile: "My profile",
};

export default function AdminSection() {
  const router = useRouter();
  const section = typeof router.query.section === "string" ? router.query.section : "";
  let content = null;

  if (section === "users") content = <UserManagementPage />;
  else if (section === "access") content = <AccessMatrix />;
  else if (section === "profile") content = <ProfilePage />;
  else if (["roles", "permissions", "categories", "products"].includes(section)) {
    content = <AdminResourcePage section={section} />;
  } else if (router.isReady) {
    content = (
      <div className="empty-state">
        <h1>Section not found</h1>
        <p>This workspace section does not exist.</p>
      </div>
    );
  }

  return (
    <AdminLayout active={section}>
      {sectionTitles[section] ? content : router.isReady ? content : null}
    </AdminLayout>
  );
}
