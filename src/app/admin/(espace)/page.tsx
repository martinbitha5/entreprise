import { requireStaff, ROLE_LABELS } from "@/lib/admin/auth";
import { signOut } from "../(auth)/actions";

export default async function DashboardPage() {
  const staff = await requireStaff();
  return (
    <div className="adm-auth">
      <div className="adm-auth__card">
        <h1 className="adm-auth__title">Bonjour {staff.fullName || staff.email}</h1>
        <p className="adm-auth__text">{ROLE_LABELS[staff.role]}</p>
        <form action={signOut}>
          <button className="adm-btn">Se déconnecter</button>
        </form>
      </div>
    </div>
  );
}
