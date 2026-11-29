export function BrandWordmark() {
  return (
    <span className="relative inline-block pb-3 font-brand text-brand font-extrabold text-foreground">
      SharpQuote
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 220 20"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-4 w-full fill-brand-underline"
      >
        <path d="M2 7C53 20 101 0 218 4C146 0 79 29 2 7Z" />
      </svg>
    </span>
  )
}
