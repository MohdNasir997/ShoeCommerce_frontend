import Link from "next/link";
import { Instagram, Facebook, Linkedin } from "lucide-react";
import Image from "next/image";

export default function OurTeam() {

    return (
        <section>
        {/* Our team members section heading */}
        <div className="text-center w-1/2 flex flex-col justify-center items-center mx-auto p-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
            Our Members
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl  text-muted-foreground mt-4 md:mt-6 lg:mt-8 p-2  ">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 p-4">
          {/* team 1 */}
          <div className="flex flex-col  gap-4 p-4 relative w-full">
            <Image
              width={600}
              height={400}
              src="/images/ceo.jpg"
              alt="ceo"
              className="rounded-t-lg object-cover w-full"
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-t-lg">
              <div className="flex gap-2  ">
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Linkedin className="h-6 w-6" />
                </Link>
              </div>
            </div>
            <p className="text-3xl text-center font-bold font-serif">
              Tam Bradly
            </p>
            <h4 className="text-center text-2xl">CEO</h4>
          </div>
          {/* team 2 */}
          <div className="flex flex-col  gap-4 p-4 relative w-full">
            <Image
              width={600}
              height={400}
              src="/images/product_manager.jpg"
              alt="project_manager"
              className="rounded-t-lg object-cover w-full"
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-t-lg">
              <div className="flex gap-2">
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Linkedin className="h-6 w-6" />
                </Link>
              </div>
            </div>
            <p className="text-3xl text-center font-bold font-serif">
              Jose Woods
            </p>
            <h4 className="text-center text-2xl">Product Manager</h4>
          </div>
          {/* team 3 */}
          <div className="flex flex-col  gap-4 p-4 relative w-full">
            <Image
              width={600}
              height={400}
              src="/images/pr_manager.jpg"
              alt="pr_manager"
              className="rounded-t-lg object-cover w-full"
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-t-lg">
              <div className="flex gap-2">
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Instagram className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Facebook className="h-6 w-6" />
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-500 bg-amber-50 self-center p-2 rounded-lg"
                >
                  <Linkedin className="h-6 w-6" />
                </Link>
              </div>
            </div>
            <p className="text-3xl text-center font-bold font-serif">
              Jose Rose
            </p>
            <h4 className="text-center text-2xl">Pr Manager</h4>
          </div>
        </div>
      </section>
    )
}