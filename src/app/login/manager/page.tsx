import { ShieldCheck } from "lucide-react";
import { RoleLogin } from "@/components/role-login";

export default function ManagerLoginPage() {
  return <RoleLogin title="כניסת מנהל" description="שליטה מלאה בדיספאץ׳, מסעדות, שליחים, פיצויים, חסימות וביטולי משלוחים." icon={ShieldCheck} dashboardHref="/admin" />;
}
