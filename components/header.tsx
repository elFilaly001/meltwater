import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-black" />
              <div className="w-1.5 h-1.5 rounded-full bg-black" />
              <div className="w-1.5 h-1.5 rounded-full bg-black" />
            </div>
            <span className="text-xl font-semibold">Meltwater</span>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-sm text-gray-700 hover:text-black">
              Our Suite
            </a>
            <a href="#" className="text-sm text-gray-700 hover:text-black">
              By Need
            </a>
            <a href="#" className="text-sm text-gray-700 hover:text-black">
              Resources
            </a>
            <a href="#" className="text-sm text-gray-700 hover:text-black">
              Customers
            </a>
            <a href="#" className="text-sm text-gray-700 hover:text-black">
              About
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:inline text-sm text-gray-700 hover:text-black">
            Log In
          </a>
          <a href="#" className="hidden md:inline text-sm text-gray-700 hover:text-black">
            Pricing
          </a>
          <Button className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-6">REQUEST A DEMO</Button>
          <button className="lg:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
