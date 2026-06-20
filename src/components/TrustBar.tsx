export default function TrustBar() {
  return (
    <div className="bg-white border-y border-border py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          <span className="text-xs font-semibold text-muted uppercase tracking-wider">As Featured In:</span>
          <div className="flex flex-wrap items-center gap-6 md:gap-10">
            {['CEO Times', 'USA News', 'BizWeekly'].map((publication) => (
              <span
                key={publication}
                className="text-sm font-bold text-primary-dark tracking-tight whitespace-nowrap"
              >
                {publication}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
