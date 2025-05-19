"use client"

import { useState } from "react"
import Image from "next/image"
import { MinusIcon, PlusIcon, ShoppingCart, Star } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProductDetails() {
  const [quantity, setQuantity] = useState(1)

  const incrementQuantity = () => {
    setQuantity(quantity + 1)
  }

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1)
    }
  }

  return (
    <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:gap-12">
      <div className="space-y-4">
        <Carousel className="w-full max-w-md md:max-w-xl mx-auto">
          <CarouselContent>
            {[1, 2, 3, 4, 5].map((_, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="overflow-hidden border-0">
                    <Image
                      src={`/placeholder.svg?height=600&width=600&text=Product Image ${index + 1}`}
                      alt={`Product image ${index + 1}`}
                      width={600}
                      height={600}
                      className="aspect-square object-cover"
                    />
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex items-center justify-center mt-4">
            <CarouselPrevious className="relative mr-2" />
            <CarouselNext className="relative ml-2" />
          </div>
        </Carousel>

        <div className="flex justify-center gap-2 mt-4 overflow-x-auto">
          {[1, 2, 3, 4, 5].map((_, index) => (
            <div key={index} className="w-16 h-16 border rounded cursor-pointer hover:border-primary">
              <Image
                src={`/placeholder.svg?height=64&width=64&text=${index + 1}`}
                alt={`Thumbnail ${index + 1}`}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Premium Wireless Headphones</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < 4 ? "fill-primary text-primary" : "fill-muted text-muted-foreground"}`}
                  />
                ))}
            </div>
            <span className="text-sm text-muted-foreground">128 reviews</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-bold">$299.99</span>
            <span className="text-sm text-muted-foreground line-through">$399.99</span>
            <span className="text-sm font-medium text-green-600">25% off</span>
          </div>
          <p className="text-sm text-muted-foreground">Free shipping on orders over $50</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-medium">Color</h3>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-black border-2 border-primary"></div>
              <div className="w-8 h-8 rounded-full bg-white border"></div>
              <div className="w-8 h-8 rounded-full bg-rose-500 border"></div>
              <div className="w-8 h-8 rounded-full bg-blue-500 border"></div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <h3 className="font-medium">Quantity</h3>
            <div className="flex items-center">
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-r-none" onClick={decrementQuantity}>
                <MinusIcon className="h-3 w-3" />
                <span className="sr-only">Decrease quantity</span>
              </Button>
              <div className="h-8 px-3 flex items-center justify-center border-y">{quantity}</div>
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-l-none" onClick={incrementQuantity}>
                <PlusIcon className="h-3 w-3" />
                <span className="sr-only">Increase quantity</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2 w-full">
          <Button className="w-full" size="lg">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
          <Button className="w-full" variant="outline" size="lg">
            Buy Now
          </Button>
        </div>

        <Tabs defaultValue="description" className="mt-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-4">
            <div className="space-y-4">
              <p>
                Experience premium sound quality with our wireless headphones. Designed for comfort and performance,
                these headphones deliver crystal-clear audio and deep bass for an immersive listening experience.
              </p>
              <p>
                With active noise cancellation technology, you can enjoy your music without distractions. The sleek and
                modern design makes these headphones a stylish accessory for any occasion.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="features" className="mt-4">
            <ul className="list-disc pl-5 space-y-2">
              <li>Active Noise Cancellation</li>
              <li>Bluetooth 5.2 connectivity</li>
              <li>40-hour battery life</li>
              <li>Quick charge (5 min charge = 2 hours playback)</li>
              <li>Built-in microphone for calls</li>
              <li>Touch controls</li>
              <li>Voice assistant compatible</li>
            </ul>
          </TabsContent>
          <TabsContent value="specifications" className="mt-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-sm font-medium">Driver Size</div>
              <div className="text-sm">40mm</div>
              <div className="text-sm font-medium">Frequency Response</div>
              <div className="text-sm">20Hz - 20kHz</div>
              <div className="text-sm font-medium">Impedance</div>
              <div className="text-sm">32 Ohms</div>
              <div className="text-sm font-medium">Weight</div>
              <div className="text-sm">250g</div>
              <div className="text-sm font-medium">Charging</div>
              <div className="text-sm">USB-C</div>
              <div className="text-sm font-medium">Warranty</div>
              <div className="text-sm">2 years</div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
