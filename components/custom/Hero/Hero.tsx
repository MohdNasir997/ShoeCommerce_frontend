import Image from "next/image"
import Link from "next/link"

export default function HeroComponent() {
  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center bg-gray-900">
      <Image
        src="/images/hero_item_image.jpg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        width="1600"
        height="800"
        style={{ aspectRatio: "1600/800", objectFit: "cover" }}
      />
      <div className="relative z-10 text-center space-y-4 px-4 md:px-6">
        <h1 className="text-4xl font-bold text-gray-50 sm:text-5xl md:text-6xl">Unleash Your Digital Potential</h1>
        <p className="text-lg text-gray-300 max-w-xl mx-auto md:text-xl">
          Discover our cutting-edge solutions and transform your business into a digital powerhouse.
        </p>
        <Link
          href="#"
          className="inline-flex h-10 items-center justify-center rounded-md bg-gray-50 px-8 text-sm font-medium text-gray-900 shadow transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-900 dark:text-gray-50 dark:hover:bg-gray-800 dark:focus-visible:ring-gray-300"
          prefetch={false}
        >
          Get Started
        </Link>
      </div>
    </section>
  )
}