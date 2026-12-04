import { ButtonLink } from "@/components/button-link"
import { routes } from "@/lib/routes"

/** "This wall is empty.": the 404 for an unknown print, artist, collection or URL. */
function NotFoundView() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">404</p>
      <h1 className="mt-4 font-heading text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-balance">
        This wall is empty.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The print or page you’re looking for isn’t here, or it has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={routes.shop} className="h-11 rounded-full px-6">
          Browse all prints
        </ButtonLink>
        <ButtonLink href={routes.artists} variant="outline" className="h-11 rounded-full px-6">
          Meet the artists
        </ButtonLink>
      </div>
    </main>
  )
}

export { NotFoundView }
