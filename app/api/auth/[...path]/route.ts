import { getAuth } from "@/lib/auth/server"

// Proxies Better Auth requests (sign-up, sign-in, sign-out, session…) to Neon Auth.
type Handlers = ReturnType<ReturnType<typeof getAuth>["handler"]>
type Context = Parameters<Handlers["GET"]>[1]

let handlers: Handlers | undefined

function forward(method: keyof Handlers) {
  return (request: Request, context: Context) => {
    handlers ??= getAuth().handler()
    return handlers[method](request, context)
  }
}

export const GET = forward("GET")
export const POST = forward("POST")
export const PUT = forward("PUT")
export const DELETE = forward("DELETE")
export const PATCH = forward("PATCH")
