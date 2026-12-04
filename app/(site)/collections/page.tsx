import { redirect } from "next/navigation"

import { routes } from "@/lib/routes"

export default function CollectionsPage() {
  redirect(routes.shop)
}
