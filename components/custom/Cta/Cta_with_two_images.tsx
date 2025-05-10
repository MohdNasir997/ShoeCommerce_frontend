import Image from "next/image";
import Link from "next/link";

export default function CTA_Two_Images() {
    return (
        <div className="flex flex-col md:flex-row justfiy-evenly gap-10 md:gap-20 p-4 md:p-12 lg:p-16">
    {/* first image */}
        <section className="relative w-full md:w-1/2 h-[40vh] md:h-[80vh] flex items-center justify-center rounded-xl bg-gray-900 ">
      <Image
        src="/images/card_banner_1.jpg"
        alt="Card Banner"
        className="absolute inset-0 w-full h-full object-cover opacity-50 rounded-xl "
        width="1600"
        height="800"
        style={{ aspectRatio: "1600/800", objectFit: "cover" }}
      />
      <div className="relative z-10 text-center space-y-4 px-4 md:px-6">
        <h1 className="text-xl font-bold text-gray-50 sm:text-3xl md:text-2xl lg:text-4xl">Unleash Your Full Potential</h1>
        <p className="text-sm text-gray-300 max-w-xl mx-auto md:text-xl">
            Join us on a journey of self-discovery and growth. Our platform offers a wide range of resources and tools to help you unlock your true potential. Whether you're looking to enhance your skills, explore new interests, or connect with like-minded individuals, we have something for everyone.
        </p>
        <Link
          href="#"
          className="inline-flex h-10 items-center justify-center rounded-md bg-black Card Banner px-4 sm:px-8 text-sm font-medium text-white shadow transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-900 dark:text-gray-50 dark:hover:bg-gray-800 dark:focus-visible:ring-gray-300 whitespace-nowrap overflow-hidden text-ellipsis"
          prefetch={false}
        >
         discover
        </Link>
      </div>
    </section>
    {/* second image */}
    <section className="relative w-full md:w-1/2 h-[40vh] md:h-[80vh] flex items-center justify-center bg-gray-900 rounded-xl">
      <Image
        src="/images/card_banner_2.jpg"
        alt="Card Banner"
        className="absolute inset-0 w-full h-full object-cover opacity-50 rounded-xl"
        width="1600"
        height="800"
        style={{ aspectRatio: "1600/800", objectFit: "cover" }}
      />
      <div className="relative z-10 text-center space-y-4 px-4 md:px-6">
        <h1 className="text-xl font-bold text-gray-50 sm:text-3xl md:text-2xl lg:text-4xl">Unleash Your Full Potential</h1>
        <p className="text-sm text-gray-300 max-w-xl mx-auto md:text-xl">
              Join us on a journey of self-discovery and growth. Our platform offers a wide range of resources and tools to help you unlock your true potential. Whether you're looking to enhance your skills, explore new interests, or connect with like-minded individuals, we have something for everyone.
        </p>
        <Link
          href="#"
          className="inline-flex h-10 items-center justify-center rounded-md bg-black px-4 sm:px-8 text-sm font-medium text-white shadow transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-900 dark:text-gray-50 dark:hover:bg-gray-800 dark:focus-visible:ring-gray-300 whitespace-nowrap overflow-hidden text-ellipsis"
          prefetch={false}
        >
            discover
        </Link>
      </div>
    </section>
        </div>
    )
}