import { Button } from "@/components/ui/button"

export function ProductSuite() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Meet the Meltwater Suite</h2>
          <p className="text-xl text-gray-600 mb-8">Where smart AI meets human expertise</p>

          <Button className="bg-black hover:bg-gray-800 text-white rounded-full px-6">
            <span className="mr-2">◆</span> MELTWATER AI
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Decorative shapes */}
          <div className="absolute -top-12 right-12 w-32 h-32 bg-yellow-200 rounded-full opacity-60 -z-0" />
          <div className="absolute top-1/3 -left-8 w-24 h-24 bg-teal-200 rounded-full opacity-60 -z-0" />
          <div className="absolute bottom-12 right-1/4 w-28 h-28 bg-pink-300 rounded-full opacity-60 -z-0" />
          <div className="absolute bottom-0 right-0 w-36 h-36 bg-cyan-200 rounded-full opacity-60 -z-0" />

          <ProductCard
            icon="📊"
            title="Media Intelligence"
            subtitle="Monitor your brand"
            description="Explore insights and trends"
            color="from-pink-100 to-pink-50"
          />

          <ProductCard
            icon="📰"
            title="Media Relations"
            subtitle="Reach key journalists"
            description="Build meaningful connections"
            color="from-orange-100 to-orange-50"
          />

          <ProductCard
            icon="📈"
            title="Social Listening & Analytics"
            subtitle="Explore insights and trends"
            description="Understand your audience"
            color="from-blue-100 to-blue-50"
          />

          <ProductCard
            icon="💬"
            title="Social Media Management"
            subtitle="Manage all channels"
            description="Streamline your workflow"
            color="from-purple-100 to-purple-50"
          />

          <ProductCard
            icon="👥"
            title="Consumer Intelligence"
            subtitle="Understand your audience"
            description="Make data-driven decisions"
            color="from-teal-100 to-teal-50"
          />

          <ProductCard
            icon="⭐"
            title="Influencer Marketing"
            subtitle="Connect with creators"
            description="Amplify your message"
            color="from-pink-100 to-pink-50"
          />
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  icon,
  title,
  subtitle,
  description,
  color,
}: {
  icon: string
  title: string
  subtitle: string
  description: string
  color: string
}) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-2xl p-8 hover:shadow-lg transition-shadow relative z-10`}>
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-1">{subtitle}</p>
      <p className="text-sm text-gray-500 mb-6">{description}</p>
      <a href="#" className="text-teal-600 hover:text-teal-700 font-semibold text-sm">
        Learn More →
      </a>
    </div>
  )
}
