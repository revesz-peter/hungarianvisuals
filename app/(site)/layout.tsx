import { SiteShell } from "@/components/shop/site-shell"

/** Everything behind the logo: shop, artists, search, checkout, account, and the page for artists. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>
}
