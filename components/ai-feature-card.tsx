import { Button } from "@/components/ui/button"

export function AIFeatureCard() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-12 relative overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <div className="inline-block bg-gray-800 text-white text-xs font-semibold px-3 py-1 rounded-full mb-6">
                MELTWATER AI
              </div>

              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-teal-400 bg-clip-text text-transparent">
                Your Brand Through the Lens of AI
              </h2>

              <p className="text-gray-300 leading-relaxed mb-8">
                Say hello to Mio—your AI teammate that cuts the busywork, leaving more time to do what you do best:
                analyze how trends impact your brand, and delivers everything from media briefs to reports in seconds.
              </p>

              <Button className="bg-white hover:bg-gray-100 text-black rounded-full px-6">
                <span className="mr-2">◆</span> EXPLORE
              </Button>
            </div>

            <div className="relative">
              <div className="bg-white rounded-lg shadow-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm font-semibold">Mio's Results</div>
                  <div className="flex gap-2 text-xs text-gray-500">
                    <span>⏱ 2 mins</span>
                    <span>📊 3 sources</span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-teal-500 rounded flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                    <div className="text-sm">Latest trends</div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-teal-500 rounded flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                    <div className="text-sm">
                      Top 10 most influential journalists for technology in your market along with their contact info
                      and recent articles
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-teal-500 rounded flex items-center justify-center text-white text-xs">
                      ✓
                    </div>
                    <div className="text-sm">Media list</div>
                  </div>
                </div>

                <div className="bg-teal-50 rounded-lg p-3 mb-3">
                  <div className="text-xs font-semibold mb-1">Trending Blog About Products by Joe Finnie</div>
                  <div className="text-xs text-gray-600">Recommended approach</div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-orange-400 rounded-full" />
                  <div className="text-xs">
                    <div className="font-semibold">Mio Assistant</div>
                    <div className="text-gray-500">Ready for next task</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
