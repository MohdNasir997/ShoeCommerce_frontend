import FooterComponent from "@/components/custom/Footer/Footer";
import MinimumHeroComponent from "@/components/custom/Hero/MinimumHero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";
import Socials from "@/components/custom/Socials/Socials";
import { Separator } from "@/components/ui/separator";

export default function CommunityPage() {

    return (
        <div>
            <NavbarComponent />
            <MinimumHeroComponent />
            <div className="flex flex-col gap-4">
            <h1 className="text-4xl text-center font-bold mt-4 p-12">Join Our Community</h1>
            <h1 className="text-4xl text-center p-12">Follow us on!</h1>
            </div>
            <Socials />
            <FooterComponent />
        </div>
    )
}