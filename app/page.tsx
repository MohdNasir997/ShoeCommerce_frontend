import BlogCardComponent from "@/components/custom/BlogCard/BlogCard";
import CTA_Two_Images from "@/components/custom/Cta/Cta_with_two_images";
import Hero_CTA_Component from "@/components/custom/Cta/Hero_Cta";
import FooterComponent from "@/components/custom/Footer/Footer";
import HeroComponent from "@/components/custom/Hero/Hero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";
import Trending from "@/components/custom/Trending/Trending";
import { Button } from "@/components/ui/button";
import { Feature } from "@/components/ui/feature-with-advantages";
import Link from "next/link";

export default function Home() {
  return (
   <div>
    <div className="">
    <NavbarComponent/>
    </div>
    <HeroComponent />
    <Feature />
    <CTA_Two_Images />
    <Trending />
    <Hero_CTA_Component />
    <div>
     <h1 className="text-3xl text-center font-bold mb-4 p-4 mt-4">Latest Blogs</h1>
     <div className="container grid gap-8 mx-auto py-10 md:grid-cols-2 lg:grid-cols-4">
      <BlogCardComponent className="hover:scale-105 transition-transform duration-200"/>
      <BlogCardComponent className="hover:scale-105 transition-transform duration-200"/>
      <BlogCardComponent className="hover:scale-105 transition-transform duration-200"/>
      <BlogCardComponent className="hover:scale-105 transition-transform duration-200"/>
    </div>
    <div className="flex xs:justify-center md:justify-center xs:mb-8 md:mb-4 ">
      <Button variant={"secondary"} size={"lg"} className="bg-black text-white">
        <Link href="/blogs" >More blogs</Link>
      </Button>
    </div>
    </div>
    <FooterComponent />
   
   </div>
  );
}
