'use client';

import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ShoppingCart, Search } from 'lucide-react';
import Link from 'next/link';
import { Spinner } from '../Spinner/Spinner';

const Trending = () => {
  const [isLoading, setIsLoading] = React.useState(true);
  const products = [
    { id: 1, name: 'Running shoes for men', price: 99, imageUrl: '/images/item_1.jpg' },
    { id: 2, name: 'Running shoes for men', price: 199, imageUrl: '/images/item_2.jpg' },
    { id: 3, name: 'Running shoes for men', price: 90, imageUrl: '/images/item_3.jpg' },
    { id: 4, name: 'Running shoes for men', price: 91, imageUrl: '/images/item_4.jpg' },
    { id: 5, name: 'Running shoes for men', price: 999, imageUrl: '/images/item_5.jpg' },
    { id: 6, name: 'Running shoes for men', price: 1999, imageUrl: '/images/item_6.jpg' },
  ];

  const [trendingProducts, setTrendingProducts] = React.useState(
    products.map((product) => ({ ...product, showIcons: false }))
  );

  React.useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  return (
  <>
      {isLoading ? (
        <div className="flex justify-center items-center h-screen">
          <Spinner variant='circle-filled' className="mx-auto mt-10 mb-10" />
        </div>
      ) : (
        <div className="container mx-auto py-10">
          <h2 className="text-3xl text-center font-bold mb-4">Trending Products</h2>
          <div className="flex justify-center space-x-4 mb-4">
            <Link href="#" className="text-gray-600 hover:text-gray-800">Featured</Link>
            <Link href="#" className="text-gray-600 hover:text-gray-800">Latest</Link>
            <Link href="#" className="text-gray-600 hover:text-gray-800">Best Seller</Link>
            <Link href="#" className="text-gray-600 hover:text-gray-800">Sale Products</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {trendingProducts.map((product) => (
              <Card
                key={product.id}
                className="relative overflow-hidden group"
                onClick={() => {
                  setTrendingProducts(
                    trendingProducts.map((p) =>
                      p.id === product.id ? { ...p, showIcons: !p.showIcons } : p
                    )
                  );
                }}
              >
                <CardContent className="p-2">
                  <div className="relative">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      width={600}
                      height={700}
                      className="object-cover rounded-md"
                    />
                    <div className={`absolute inset-0 bg-black ${product.showIcons ? 'opacity-40' : 'opacity-0'} transition-opacity duration-300 flex items-center justify-center space-x-4`}>
                      <Link href="#" className="text-white hover:text-gray-300">
                        <ShoppingCart className="h-6 w-6" />
                      </Link>
                      <Link href="#" className="text-white hover:text-gray-300">
                        <Search className="h-6 w-6" />
                      </Link>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm">{product.name}</p>
                    <p className="text-sm font-semibold">${product.price}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
</>
  );
};

export default Trending;