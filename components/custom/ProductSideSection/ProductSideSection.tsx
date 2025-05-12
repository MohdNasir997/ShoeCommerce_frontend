import Link from "next/link";

export default function ProductSideSection() {

    return (
        <div className="container flex flex-col items-center justify-start w-full max-w-xs space-x-2 space-y-8 border-2 border-black xs:hidden md:hidden lg:block">
            <div className="flex flex-col items-center justify-center space-y-2 mt-2">
                <p className="text-xl font-bold font-serif underline">Categories</p>
                <Link href="#" className="group">Men
                 <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Women                
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
               </Link>
                <Link href="#" className="group">
                Sports                
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Child               
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
            </div>
           <div className="flex flex-col items-center justify-center space-y-2">
                <p className="text-xl font-bold font-serif underline">Brands</p>
                <Link href="#" className="group">
                Nike
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>    
                </Link>
                <Link href="#" className="group">
                Puma                 
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Jaguar                
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Adidas               
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
            </div>
           <div className="flex flex-col items-center justify-center space-y-2">
                <p className="text-xl font-bold font-serif   underline">Filter by price</p>
                <Link href="#" className="group ">
                Highest
                 <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Lowest
                 <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Below $200
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div>
                </Link>
                <Link href="#" className="group">
                Below $100               
                <div className="bg-teal-500 h-[2px] w-0 group-hover:w-full transition-all duration-500"></div> 
                </Link>
            </div>
        </div>   
        
    )
}
