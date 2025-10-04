export function LogoStrip() {
  return (
    <section className="py-12 px-6 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-12 lg:gap-16 opacity-60">
          <div className="text-sm font-semibold">
            Western
            <br />
            Union
          </div>
          <div className="text-sm font-serif italic">SHISEIDO</div>
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-2 gap-0.5">
              <div className="w-2 h-2 bg-gray-400" />
              <div className="w-2 h-2 bg-gray-400" />
              <div className="w-2 h-2 bg-gray-400" />
              <div className="w-2 h-2 bg-gray-400" />
            </div>
            <span className="text-sm font-semibold">Microsoft</span>
          </div>
          <div className="text-sm font-semibold">
            HAVAS <span className="text-red-500">Red</span>
          </div>
          <div className="text-sm">
            <div className="font-serif italic">Pernod Ricard</div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-pink-400 rounded-full" />
            <span className="text-sm font-semibold">asana</span>
          </div>
        </div>
      </div>
    </section>
  )
}
