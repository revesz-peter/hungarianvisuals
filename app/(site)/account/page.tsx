import { AccountOverview } from "@/components/account/account-views"
import { SectionHeading } from "@/components/side-nav"

export default function AccountPage() {
  return (
    <>
      <SectionHeading title="Your account" />
      <AccountOverview />
    </>
  )
}
