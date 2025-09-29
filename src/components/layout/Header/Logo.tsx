import Image from 'next/image'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
      <div className="relative w-16 h-16">
        <div className="w-full h-full bg-primary-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
          H
        </div>
      </div>
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold text-primary-blue">HemostOD</h1>
        <p className="text-sm text-gray-600">Platelets On Demand</p>
      </div>
    </Link>
  )
}
