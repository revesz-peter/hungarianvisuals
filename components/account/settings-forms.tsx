"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { PasswordField, TextField } from "@/components/auth/fields"
import {
  MIN_PASSWORD,
  validateNewPassword,
} from "@/components/auth/use-auth-form"
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { authClient } from "@/lib/auth/client"
import { attempt, notify, notifySystemError } from "@/lib/notify"
import { setNewsletter, useStore } from "@/lib/store"

function Panel({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="grid gap-6 border-t py-8 md:grid-cols-[14rem_minmax(0,1fr)]">
      <div>
        <h2 className="text-lg font-medium">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="max-w-md">{children}</div>
    </section>
  )
}

/** Name and password are real (Neon Auth). Email preferences and deletion are wireframes. */
function SettingsForms({ user }: { user: { name: string; email: string } }) {
  return (
    <div>
      <ProfileForm user={user} />
      <PasswordForm />
      <Preferences />
      <DangerZone />
    </div>
  )
}

function ProfileForm({ user }: { user: { name: string; email: string } }) {
  const router = useRouter()
  const [error, setError] = React.useState<string>()
  const [pending, setPending] = React.useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = String(
      new FormData(event.currentTarget).get("name") ?? ""
    ).trim()
    if (!name) return setError("Enter your name.")
    if (name === user.name) return notify.info("Nothing to save.")
    setPending(true)
    const { error } = await attempt(() => authClient.updateUser({ name }))
    setPending(false)
    if (error) return notifySystemError(error, "We couldn't save your name.")
    notify.success("Saved.", "Your name is updated.")
    router.refresh()
  }

  return (
    <Panel
      title="Profile"
      description="How we greet you, and where receipts go."
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Name"
          name="name"
          defaultValue={user.name}
          autoComplete="name"
          error={error}
          onChange={() => setError(undefined)}
        />
        <TextField
          label="Email"
          name="email"
          value={user.email}
          readOnly
          disabled
          description="Changing your email is coming later."
        />
        <Button
          type="submit"
          className="self-start rounded-full px-5"
          disabled={pending}
        >
          {pending ? "Saving…" : "Save"}
        </Button>
      </form>
    </Panel>
  )
}

function PasswordForm() {
  const [errors, setErrors] = React.useState<{
    current?: string
    next?: string
  }>({})
  const [pending, setPending] = React.useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const currentPassword = String(data.get("current") ?? "")
    const newPassword = String(data.get("next") ?? "")
    const found = {
      current: currentPassword ? undefined : "Enter your current password.",
      next: validateNewPassword(newPassword),
    }
    setErrors(found)
    if (found.current || found.next) return

    setPending(true)
    const { error } = await attempt(() =>
      authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: true,
      })
    )
    setPending(false)
    if (error?.code === "INVALID_PASSWORD")
      return setErrors({ current: "That's not your current password." })
    if (error?.code === "PASSWORD_TOO_SHORT")
      return setErrors({ next: `Use at least ${MIN_PASSWORD} characters.` })
    if (error)
      return notifySystemError(error, "We couldn't change your password.")
    form.reset()
    notify.success("Password changed.", "You're signed out everywhere else.")
  }

  return (
    <Panel
      title="Password"
      description="Changing it signs you out on your other devices."
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
        <PasswordField
          label="Current password"
          name="current"
          autoComplete="current-password"
          error={errors.current}
          onChange={() => setErrors((e) => ({ ...e, current: undefined }))}
        />
        <PasswordField
          label="New password"
          name="next"
          autoComplete="new-password"
          description={`At least ${MIN_PASSWORD} characters.`}
          error={errors.next}
          onChange={() => setErrors((e) => ({ ...e, next: undefined }))}
        />
        <Button
          type="submit"
          className="self-start rounded-full px-5"
          disabled={pending}
        >
          {pending ? "Changing…" : "Change password"}
        </Button>
      </form>
    </Panel>
  )
}

function Preferences() {
  const newsletter = useStore((s) => s.newsletter)
  return (
    <Panel title="Emails" description="We write rarely.">
      <label className="flex items-start justify-between gap-6">
        <span>
          <span className="block text-sm">New issues</span>
          <span className="block text-sm text-muted-foreground">
            New issues, limited editions and artist stories, about twice a month.
          </span>
        </span>
        <Switch
          checked={newsletter}
          onCheckedChange={(on) => {
            setNewsletter(on)
            notify.success(
              on ? "You're on the list." : "No more issue emails.",
              on ? undefined : "Order emails still arrive."
            )
          }}
        />
      </label>
    </Panel>
  )
}

function DangerZone() {
  return (
    <Panel
      title="Delete account"
      description="Removes your account, saved prints and order history."
    >
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              variant="outline"
              className="rounded-full border-destructive/40 text-destructive hover:bg-destructive/10"
            />
          }
        >
          Delete account…
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete your account?</AlertDialogTitle>
            <AlertDialogDescription>
              This can’t be undone. Orders that are already printing still
              arrive. (Wireframe: nothing is deleted yet.)
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep my account</AlertDialogCancel>
            <AlertDialogCancel
              variant="destructive"
              onClick={() =>
                notify.info(
                  "Not yet.",
                  "Account deletion arrives with the real launch."
                )
              }
            >
              Delete
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Panel>
  )
}

export { SettingsForms }
