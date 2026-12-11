import { Logo } from "@/components/Logo";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="adm-auth">
      <div className="adm-auth__card">
        <div className="adm-auth__logo">
          <Logo />
        </div>
        {children}
      </div>
    </div>
  );
}
