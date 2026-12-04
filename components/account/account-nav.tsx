"use client"

import { Heart, LayoutGrid, Package, Settings } from "lucide-react"

import { SignOutButton } from "@/components/sign-out-button"
import { SideNav } from "@/components/side-nav"
import { routes } from "@/lib/routes"

const items = [
  { label: "Overview", href: routes.account, icon: LayoutGrid, exact: true },
  { label: "Orders", href: routes.orders, icon: Package },
  { label: "Saved prints", href: routes.saved, icon: Heart },
  { label: "Settings", href: routes.settings, icon: Settings },
]

function AccountNav() {
  return (
    <SideNav
      title="Your account"
      items={items}
      footer={<SignOutButton className="rounded-full" />}
    />
  )
}

export { AccountNav }
