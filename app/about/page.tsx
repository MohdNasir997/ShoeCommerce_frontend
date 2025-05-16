import Image from "next/image";


import BlogCardComponent from "@/components/custom/BlogCard/BlogCard";
import OurStory from "@/components/custom/About/OurStory";
import OurTeam from "@/components/custom/About/OurTeam";
import OurClient from "@/components/custom/About/OurClient";

export default function AboutPage() {
  return (
    <div>
      {/* header */}
      <section className="bg-[#ffffff] h-[50vh] flex flex-col justify-center items-center text-center p-4">
        <h1 className="text-4xl xs:text-2xl md:text-5xl lg:text-6xl font-bold text-black">
          About Us
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl  text-muted-foreground mt-4 md:mt-6 lg:mt-8 p-2 ">
          Happy feet make for happy campers. And runners, and hikers, and
          paddlers, and… you get the idea.
        </p>
      </section>
      {/* header image */}
      <div className=" w-full  xs:h-[50vh] p-4 mb-8">
        <Image
          src="/images/about_us_image_collection.jpg"
          alt="about_us_image_collection"
          className=" inset-0 w-full h-full object-cover "
          width={1600}
          height={800}
          style={{ aspectRatio: "1600/800", objectFit: "cover" }}
        />
      </div>
      {/* Our Story and Who Are We section */}
      <OurStory />
      {/* Our team members section */}
      <OurTeam />
      {/* Our Clients Section */}
      <OurClient />
      {/* blogs section */}
      <div>
        {/* blogs section heading */}
        <h1 className="text-3xl text-center font-bold mb-4 p-4 mt-4">
          Latest Blogs
        </h1>
        <div className="container grid gap-8 mx-auto py-10 md:grid-cols-2 lg:grid-cols-4">
          <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
          <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
          <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
          <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
        </div>
      </div>
    </div>
  );
}
