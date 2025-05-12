'use client'

import ProductCard from "../ProductCard/ProductCard";
import ProductBar from "../ProductBar/ProductBar";
import ProductSideSection from "../ProductSideSection/ProductSideSection";
import React from "react";
import { Spinner } from "../Spinner/Spinner";
export default function AllProductSection() {
     const [isLoading, setIsLoading] = React.useState(true);
      const products = [
        { id: 1, name: 'Running shoes for men', price: 99, imageUrl: '/images/item_1.jpg' },
        { id: 2, name: 'Running shoes for men', price: 199, imageUrl: '/images/item_2.jpg' },
        { id: 3, name: 'Running shoes for men', price: 90, imageUrl: '/images/item_3.jpg' },
        { id: 4, name: 'Running shoes for men', price: 91, imageUrl: '/images/item_4.jpg' },
        { id: 5, name: 'Running shoes for men', price: 999, imageUrl: '/images/item_5.jpg' },
        { id: 6, name: 'Running shoes for men', price: 1999, imageUrl: '/images/item_6.jpg' },
      ];
    
      const [ProductsList, setProductsList] = React.useState(
        products.map((product) => ({ ...product, showIcons: false }))
      );
    
      React.useEffect(() => {
        setTimeout(() => {
          setIsLoading(false);
        }, 2000);
      }, []);
    return (
        <div>
            <ProductBar />
            <div className="flex self-end">
            
            {isLoading ? (
                 <div className="flex justify-center items-center h-screen">
                          <Spinner variant='circle-filled' className="mx-auto mt-10 mb-10" />
                        </div>
            ) : (  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {ProductsList.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                setProductsList={setProductsList}
                ProductsList={ProductsList}
              />
            ))}
          </div>)} 
          <ProductSideSection />
            </div>
        </div>
    )
}