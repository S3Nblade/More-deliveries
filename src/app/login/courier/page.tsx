import { Bike } from "lucide-react";
import { RoleLogin } from "@/components/role-login";

export default function CourierLoginPage() {
  return <RoleLogin title="כניסת שליח" description="משלוחים פתוחים בגדרה, ניווט ל-Waze או Google Maps, ביטול משימה ורווחים יומיים/חודשיים." icon={Bike} dashboardHref="/courier/jobs" />;
}
