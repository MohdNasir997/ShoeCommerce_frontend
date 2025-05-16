import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function OurStory() {

    return (
        <section className="bg-[#ffffff] xs:h-[200vh] md:h-[150vh] lg:h-[100vh] flex flex-col md:flex-row justify-center  items-baseline p-4 gap-8">
        {/* Our Story section */}
        <div className="w-full text-left">
          {/* heading */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
              Our Story
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl  text-muted-foreground mt-4 md:mt-6 lg:mt-8 p-2 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
          </div>
          {/* Accordion  */}
          <Accordion type="single" collapsible className="w-full p-4 text-2xl">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl">
                Is it accessible?
              </AccordionTrigger>
              <AccordionContent className="text-xl">
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl">
                Is it styled?
              </AccordionTrigger>
              <AccordionContent className="text-xl">
                Yes. It comes with default styles that matches the other
                components' aesthetic.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl">
                Is it animated?
              </AccordionTrigger>
              <AccordionContent className="text-xl">
                Yes. It's animated by default, but you can disable it if you
                prefer.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        {/* Who are we section */}
        <div className="w-full text-left">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black">
              Who Are We ?
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl  text-muted-foreground mt-4 md:mt-6 lg:mt-8 p-2 ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {/* Who are We Cards */}

          <div className="flex flex-col md:flex-row gap-4 p-4">
            {/* card 1 */}
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Our Mission</CardTitle>
                <CardDescription>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                  nesciunt iste dolore tempora velit accusantium cum natus
                  magnam
                </CardDescription>
              </CardHeader>
              <CardContent>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
                aspernatur eaque minus dolores aut placeat, eum, esse in
                sapiente deserunt exercitationem modi omnis error molestias
                beatae qui? Ex, dolores porro.
              </CardContent>
            </Card>
            {/* card 2 */}
            <Card className="w-full">
              <CardHeader>
                <CardTitle>Our Mission</CardTitle>
                <CardDescription>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit
                  nesciunt iste dolore tempora velit accusantium cum natus
                  magnam{" "}
                </CardDescription>
              </CardHeader>
              <CardContent>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
                aspernatur eaque minus dolores aut placeat, eum, esse in
                sapiente deserunt exercitationem modi omnis error molestias
                beatae qui? Ex, dolores porro.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
}