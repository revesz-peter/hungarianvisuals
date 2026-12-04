import { SavedPrints } from "@/components/account/account-views"
import { SectionHeading } from "@/components/side-nav"

export default function SavedPage() {
  return (
    <>
      <SectionHeading title="Saved prints" />
      <SavedPrints />
    </>
  )
}
