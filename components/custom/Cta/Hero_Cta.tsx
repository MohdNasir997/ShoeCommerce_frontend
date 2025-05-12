import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Hero_CTA_Component() {
  return (
    <section className="relative w-full min-h-[400px] flex items-center overflow-hidden">
      <Image
        src="/images/single-full-image1.jpg"
        width="1440"
        height="400"
        alt="Hero"
        className="absolute inset-0 z-[-1] object-cover w-full h-full"
        style={{ aspectRatio: "1440/400", objectFit: "cover" }}
      />
      <div className="container flex flex-1 flex-col items-center justify-center space-y-8 px-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex flex-1 flex-col items-center space-y-2 text-center">
          <h1 className="text-sm sm:text-lg md:text-xl lg:text-2xl tracking-tighter text-gray-50 dark:text-gray-50">
            Grab these shoes on special prices
          </h1>
          <p className="w-full sm:w-[500px] md:w-[600px] font-bold text-white text-lg md:text-2xl lg:text-4xl dark:text-gray-400">
           Items on sale for a limited time only. Don't miss out on these amazing deals!
          </p>
          <Button className="bg-transparent text-black hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700 mt-2" variant={"outline"} size={"lg"}>
            Buy Now
          </Button>
        </div>
      </div>
    </section>
  )
}