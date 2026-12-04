import { OrdersList } from "@/components/account/account-views"
import { SectionHeading } from "@/components/side-nav"

export default function OrdersPage() {
  return (
    <>
      <SectionHeading title="Orders" />
      <OrdersList />
    </>
  )
}
