import type { Metadata } from "next"

import { NotFoundView } from "@/components/not-found-view"
import { SiteShell } from "@/components/shop/site-shell"

export const metadata: Metadata = { title: "Page not found · Hungarian Visuals" }

/** Any URL that matches no route: the same branded 404, with the site header and footer. */
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundView />
    </SiteShell>
  )
}
