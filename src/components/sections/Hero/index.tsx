import Image from 'next/image'

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary-blue to-blue-700 text-white">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              We engineer
              <br />
              and manufacture
              <br />
              <span className="text-primary-yellow">platelets.</span>
            </h1>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative h-96 lg:h-[500px] bg-gradient-to-br from-primary-yellow/20 to-primary-yellow/40 rounded-lg flex items-center justify-center">
            <div className="text-center text-primary-blue">
              <div className="text-6xl mb-4">🧪</div>
              <p className="text-lg font-medium">Laboratory Equipment</p>
              <p className="text-sm opacity-70">Image placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
