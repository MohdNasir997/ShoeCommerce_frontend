import AllProductSection from "@/components/custom/AllProductSection/AllProductSection"
import MinimumHeroComponent from "@/components/custom/Hero/MinimumHero"


export default async function ProductsPage() {
    // Simulate a data fetching delay
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    
    return (
        <div>
        <MinimumHeroComponent />
        <AllProductSection />
        </div>
    );
    }