import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
      <div className="relative w-16 h-16">
        <Image
          src="/images/logo-h.png"
          alt="HemostOD Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold text-primary-blue">HemostOD</h1>
        <p className="text-sm text-gray-600">Platelets On Demand</p>
      </div>
    </Link>
  )
}
