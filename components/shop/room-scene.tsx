import type { SizeId } from "@/lib/catalog"
import { cn } from "@/lib/utils"

/** How wide each size hangs on a ~3.2 m wall (a share of the scene's width). */
const hangWidth: Record<SizeId, string> = {
  a4: "13%",
  "30x40": "17%",
  "50x70": "24%",
  "70x100": "32%",
}

/**
 * A simple living-room wall to show a print at its real size (the wireframe of the AI room
 * mockups). Pass `photo` to hang it on the buyer's own wall instead.
 */
function RoomScene({
  size = "50x70",
  photo,
  wall = "oklch(0.93 0.012 80)",
  className,
  children,
}: {
  size?: SizeId
  photo?: string
  wall?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-cover bg-center",
        className
      )}
      style={
        photo
          ? { backgroundImage: `url(${photo})` }
          : {
              background: `linear-gradient(180deg, ${wall}, color-mix(in oklch, ${wall}, black 6%))`,
            }
      }
    >
      {photo ? null : (
        <>
          {/* floor */}
          <div className="absolute inset-x-0 bottom-0 h-[16%] bg-[linear-gradient(180deg,#b48c66,#9c7553)]" />
          <div className="absolute inset-x-0 bottom-[16%] h-[1.2%] bg-black/10" />
          {/* sofa */}
          <div className="absolute bottom-[13%] left-1/2 h-[24%] w-[54%] -translate-x-1/2">
            <div className="absolute inset-x-[4%] top-0 h-[55%] rounded-t-[1.2rem] bg-[oklch(0.42_0.03_250)]" />
            <div className="absolute inset-x-0 bottom-[12%] h-[48%] rounded-[1rem] bg-[oklch(0.47_0.03_250)]" />
            <div className="absolute bottom-0 left-[6%] h-[14%] w-[2.5%] bg-neutral-800" />
            <div className="absolute right-[6%] bottom-0 h-[14%] w-[2.5%] bg-neutral-800" />
          </div>
          {/* plant */}
          <div className="absolute right-[9%] bottom-[14%] h-[10%] w-[6%] rounded-b-lg bg-[oklch(0.6_0.04_60)]" />
          <div className="absolute right-[6%] bottom-[23%] size-[13%] rounded-full bg-[oklch(0.5_0.09_150)] opacity-90" />
          <div className="absolute right-[10%] bottom-[29%] size-[9%] rounded-full bg-[oklch(0.56_0.1_145)]" />
        </>
      )}
      <div
        className="absolute top-[12%] left-1/2 -translate-x-1/2 transition-[width] duration-500"
        style={{ width: hangWidth[size] }}
      >
        {children}
      </div>
    </div>
  )
}

export { RoomScene }
