import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ShoppingCart, X, Search ,Info} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import CartComponent from '../Cart/Cart';

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
    showIcons: boolean;
  };
  setProductsList?: React.Dispatch<React.SetStateAction<any[]>>;
  ProductsList: any[];
}

const ProductCard: React.FC<ProductCardProps> = ({ product, setProductsList, ProductsList }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false)

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };
  
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen)
  }

  const closeCart = () => {
    setIsCartOpen(false)
  }
  return (
    <>
      <Card
        key={product.id}
        className="relative overflow-hidden group"
        onClick={() => {
          setProductsList && setProductsList(
            ProductsList.map((p) =>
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
              <ShoppingCart className="h-6 w-6" onClick={toggleCart} />
            </Link>
            <Link href="#" className="text-white hover:text-gray-300">
              <Info className="h-6 w-6 cursor-pointer" onClick={toggleModal} />
            </Link>
          <Link href="/products/product/1" className="text-white hover:text-gray-300">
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-4 w-96">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Running Shoes For Men</h2>
              <Button onClick={closeModal} className="focus:outline-none" title="Close">
                <X className="h-6 w-6" />
              </Button>
            </div>
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={600}
              height={700}
              className="object-cover rounded-md mb-2"
            />
            <p className="text-sm font-semibold">${product.price}</p>
            <p className="text-sm">Buy good shoes and a good mattress, because when you're not in one you're in the other. With four pairs of shoes, I can travel the world.</p>
            <ul className="list-disc pl-5 my-2">
              <li className="text-sm">Colour Shown: Red, White, Black</li>
              <li className="text-sm">Style: SM3018-100</li>
            </ul>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button className="px-3 py-1 bg-gray-200 rounded">-</button>
                <span>1</span>
                <button className="px-3 py-1 bg-gray-200 rounded">+</button>
              </div>
              <button className="bg-black text-white px-4 py-2 rounded">Add to cart</button>
            </div>
            <p className="text-xs mt-2">Categories: Clothing, Men's Clothes, Tops & T-Shirts</p>
          </div>  
        </div>
       
      )}
      {/* Cart */}
       {isCartOpen && (
          <CartComponent closeCart={closeCart} />
        )}
    </>
  );
};

export default ProductCard;