import { OrderDetail } from "@/components/account/account-views"

export default async function OrderPage({
  params,
}: PageProps<"/account/orders/[id]">) {
  const { id } = await params
  return <OrderDetail id={id} />
}
