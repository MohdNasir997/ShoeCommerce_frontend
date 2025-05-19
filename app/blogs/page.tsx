import BlogCardComponent from "@/components/custom/BlogCard/BlogCard";
import MinimumHeroComponent from "@/components/custom/Hero/MinimumHero";
import ProductBar from "@/components/custom/ProductBar/ProductBar";

export default function BlogPages() {

    return (
        <div className="flex flex-col gap-12 lg:grid lg:grid-cols-[3fr,1fr] lg:gap-16">
            <div>
            <MinimumHeroComponent />
            <ProductBar />
            </div>
            <div className="grid gap-6 sm:grid-cols-1 sm: place-items-center md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" /> 
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            <BlogCardComponent className="hover:scale-105 transition-transform duration-200" />
            </div>
        </div>
    )
}