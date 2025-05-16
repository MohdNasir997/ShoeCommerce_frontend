import ContactFormComponent from "@/components/custom/Contact/Contact_form";
import ContactInfoComponent from "@/components/custom/Contact/Contact_info";
import FooterComponent from "@/components/custom/Footer/Footer";
import MinimumHeroComponent from "@/components/custom/Hero/MinimumHero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";

export default function ContactPage() {
  return (
    <div className="flex h-screen w-full flex-col  space-y-8 ">
        <NavbarComponent />
      <MinimumHeroComponent />
      <div className="flex flex-col w-full px-4 md:px-6 gap-8">
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold">Get in touch</h2>
            <p className="text-gray-500 dark:text-gray-400">
              Feel free to leave any enquiries below, or give us a call to speak
              with our helpful sales team.
            </p>
          </div>
          <ContactInfoComponent />
        </div>
        <ContactFormComponent />
      </div>
      <FooterComponent />
    </div>
  );
}
