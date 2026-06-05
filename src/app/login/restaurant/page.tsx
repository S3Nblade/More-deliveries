import { Store } from "lucide-react";
import { RoleLogin } from "@/components/role-login";

export default function RestaurantLoginPage() {
  return <RoleLogin title="כניסת מסעדה" description="העלאת משלוחים מצילום קבלה או בהקלדה ידנית, צפייה במשימות וחוב פתוח." icon={Store} dashboardHref="/restaurant/upload" />;
}
