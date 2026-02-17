import { getUserSession } from "@/config/getusersDetails";
import { redirect } from "next/navigation";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const user = await getUserSession();

  if (!user) {
    redirect("/");
  }

  return <DashboardClient />;
}
