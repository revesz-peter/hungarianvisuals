import { getAuth } from "@/lib/auth/server"

// Protected endpoint: returns the signed-in user, or 401.
export async function GET() {
  const { data: session } = await getAuth().getSession()
  if (!session?.user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { id, email, name } = session.user
  return Response.json({ user: { id, email, name } })
}
