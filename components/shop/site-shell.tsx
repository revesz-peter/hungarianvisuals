import { BagSheet } from "@/components/shop/bag-sheet"
import { PreviewStrip } from "@/components/shop/preview-strip"
import { SiteFooter } from "@/components/shop/site-footer"
import { SiteHeader } from "@/components/shop/site-header"
import { getCurrentUser } from "@/lib/auth/session"

/** Header, footer and bag around a page: the (site) layout and the root 404 both use it. */
async function SiteShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser()
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader user={user && { name: user.name, email: user.email }} />
      <PreviewStrip />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
      <BagSheet />
    </div>
  )
}

export { SiteShell }
