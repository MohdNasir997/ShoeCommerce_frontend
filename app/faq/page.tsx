import FooterComponent from "@/components/custom/Footer/Footer";
import MinimumHeroComponent from "@/components/custom/Hero/MinimumHero";
import NavbarComponent from "@/components/custom/Navbar/Navbar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQPage() {

    return (
       <div>
        <NavbarComponent/>
        <MinimumHeroComponent />
        {/* Accordion for FAQ starts here! */}
          <div className="w-full max-w-3xl mx-auto py-12 md:py-20">
      <div className="space-y-6 px-4 md:px-0">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Get the answers you need to your most common questions.
          </p>
        </div>
        <Accordion type="single" collapsible>
          <AccordionItem value="what-is-this">
            <AccordionTrigger className="flex items-center justify-between">
              <h3 className="text-lg font-medium">What is this?</h3>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-gray-500 dark:text-gray-400">
                This is a frequently asked questions (FAQ) page that provides answers to common questions about our
                product or service.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="how-does-it-work">
            <AccordionTrigger className="flex items-center justify-between">
              <h3 className="text-lg font-medium">How does it work?</h3>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-gray-500 dark:text-gray-400">
                Our product or service works by providing a simple and intuitive interface that allows you to easily
                accomplish your tasks. We've designed it to be user-friendly and straightforward, so you can get the
                most out of it.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="what-are-the-features">
            <AccordionTrigger className="flex items-center justify-between">
              <h3 className="text-lg font-medium">What are the features?</h3>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                <li>
                  <span className="font-medium">Feature 1:</span> Lorem ipsum dolor sit amet, consectetur adipiscing
                  elit.
                </li>
                <li>
                  <span className="font-medium">Feature 2:</span> Sed do eiusmod tempor incididunt ut labore et dolore
                  magna aliqua.
                </li>
                <li>
                  <span className="font-medium">Feature 3:</span> Ut enim ad minim veniam, quis nostrud exercitation
                  ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="how-much-does-it-cost">
            <AccordionTrigger className="flex items-center justify-between">
              <h3 className="text-lg font-medium">How much does it cost?</h3>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-gray-500 dark:text-gray-400">
                Our product or service has a range of pricing options to fit your needs. You can check our pricing page
                for more details, or contact us if you have any specific questions.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="how-do-i-get-started">
            <AccordionTrigger className="flex items-center justify-between">
              <h3 className="text-lg font-medium">How do I get started?</h3>
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-gray-500 dark:text-gray-400">
                Getting started is easy! Simply sign up on our website and you'll be up and running in no time. If you
                have any questions or need assistance, our support team is here to help.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  
     <FooterComponent/>
       </div>
    )
}