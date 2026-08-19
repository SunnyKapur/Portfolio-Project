interface ProgressDotsProps {
  total: number
  activeIndex: number
}

export function ProgressDots({ total, activeIndex }: ProgressDotsProps) {
  return (
    <div className="absolute right-8 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 md:flex lg:right-16">
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          className={`rounded-full transition-all duration-300 ${
            index === activeIndex ? 'h-3 w-3 bg-accent' : 'h-1.5 w-1.5 bg-text-muted/50'
          }`}
        />
      ))}
    </div>
  )
}
