"use client"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { X } from "lucide-react"

export default function CartComponent({closeCart } : {closeCart : () => void}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="absolute top-4 left-4">
        <Button variant="outline" size="icon" onClick={closeCart} title="Close">
          <X className="h-6 w-6 bg-white" />
        </Button>
      </div>
      <div className="w-full max-w-md md:max-w-xl">
        <Card>
          <CardHeader className="border-b p-4">
            <div className="flex items-center gap-4">
              {/* <ShoppingCartIcon className="h-6 w-6" /> */}
              <CardTitle>Your Shopping Cart</CardTitle>
              <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full">3</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid gap-6">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/item_3.jpg"
                  alt="Product image"
                  className="rounded-md object-cover w-16 h-16"
                  width="64"
                  height="64"
                  style={{ aspectRatio: "64/64", objectFit: "cover" }}
                />
                <div className="grid gap-1">
                  <h3 className="font-medium">Product Title</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Description of the product.</p>
                </div>
                <div className="flex flex-col items-end ml-auto">
               
                  <div className="flex items-center space-x-2">
                    <Button size="sm">+</Button>
                    <span>1</span>
                    <Button size="sm">-</Button>
                  </div>
                  <h4 className="font-semibold self-center space-y-2">$29.99</h4>
                </div>
                {/* <h4 className="font-semibold ml-auto">$19.99</h4> */}
              </div>
              <div className="flex items-center gap-4">
                <Image
                  src="/images/item_1.jpg"
                  alt="Product image"
                  className="rounded-md object-cover w-16 h-16"
                  width="64"
                  height="64"
                  style={{ aspectRatio: "64/64", objectFit: "cover" }}
                />
                <div className="grid gap-1">
                  <h3 className="font-medium">Product Title</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Description of the product.</p>
                </div>
                <div className="flex flex-col items-end ml-auto">
                  
                  <div className="flex items-center space-x-2">
                    <Button size="sm">+</Button>
                    <span>1</span>
                    <Button size="sm">-</Button>
                  </div>
                  <h4 className="font-semibold self-center space-y-2">$29.99</h4>
                </div>
                {/* <h4 className="font-semibold ml-auto">$29.99</h4> */}
              </div>
              <div className="flex items-center gap-4">
                <Image
                  src="/images/item_2.jpg"
                  alt="Product image"
                  className="rounded-md object-cover w-16 h-16"
                  width="64"
                  height="64"
                  style={{ aspectRatio: "64/64", objectFit: "cover" }}
                />
                <div className="grid gap-1">
                  <h3 className="font-medium">Product Title</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Description of the product.</p>
                </div>
                <div className="flex flex-col items-end ml-auto">
                  <div className="flex items-center space-x-2">
                    <Button size="sm">+</Button>
                    <span>1</span>
                    <Button size="sm">-</Button>
                  </div>
                  <h4 className="font-semibold self-center space-y-2">$29.99</h4>
                </div>
                {/* <h4 className="font-semibold ml-auto">$49.99</h4> */}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t p-4">
            <Button size="lg" className="w-full" onClick={closeCart}>
             <ShoppingCartIcon />   Checkout
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

function ShoppingCartIcon(props : any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </svg>
  )
}