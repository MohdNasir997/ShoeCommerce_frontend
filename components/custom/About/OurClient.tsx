import Image from "next/image";

export default function OurClient() {

    return (
        <section className="w-full p-2 ">
        {/* Our Clients Section heading */}
        <h2 className="text-center text-6xl font-bold m-8">
          What Our Clients Say
        </h2>
        <div className="flex flex-col md:flex-row">
          {/* client 1 */}
          <div className="flex w-full md:w-1/2 gap-4 mx-auto p-4">
            <div className="w-full p-2">
              <Image
                src="/images/customer_1.jpg"
                height={200}
                width={200}
                alt="client1"
                className="rounded-full w-32 h-32 object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
            </div>
            <div>
              <p>12/05/2025 , 11.25pm</p>
              <p className="text-2xl font-bold">Rose Wood</p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Voluptatibus, aliquid? Quod et minima aliquam repellat nulla
                tenetur dignissimos itaque. Accusantium, delectus est ex ipsum
                blanditiis dolore aut provident quos laudantium!
              </p>
            </div>
          </div>
          {/* client 2 */}
          <div className="flex w-full md:w-1/2 gap-2 mx-auto p-4">
            <div className="w-full p-2">
              <Image
                src="/images/customer_2.jpg"
                height={200}
                width={200}
                alt="client1"
                className="rounded-full w-32 h-32 object-cover"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
              />
            </div>
            <div>
              <p>12/05/2025 , 11.25pm</p>
              <p className="text-2xl font-bold">Cathy Wood</p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Voluptatibus, aliquid? Quod et minima aliquam repellat nulla
                tenetur dignissimos itaque. Accusantium, delectus est ex ipsum
                blanditiis dolore aut provident quos laudantium!
              </p>
            </div>
          </div>
        </div>
      </section>
    )
}