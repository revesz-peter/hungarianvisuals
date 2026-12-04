import { SettingsForms } from "@/components/account/settings-forms"
import { SectionHeading } from "@/components/side-nav"
import { requireUser } from "@/lib/auth/session"
import { routes } from "@/lib/routes"

export default async function SettingsPage() {
  const user = await requireUser(routes.settings)
  return (
    <>
      <SectionHeading title="Settings" />
      <SettingsForms user={{ name: user.name, email: user.email }} />
    </>
  )
}
