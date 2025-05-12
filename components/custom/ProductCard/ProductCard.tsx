import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { ShoppingCart, Search } from 'lucide-react';
import Link from 'next/link';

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
  return (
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
  );
};

export default ProductCard;