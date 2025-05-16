import SearchComponent from "../SearchBar/SearchBar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem,  DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDownIcon } from "lucide-react";

export default function ProductBar() {

    return (
        <div className="flex items-center justify-around w-full  space-x-2 rounded-lg border border-gray-300 bg-gray-50 dark:bg-gray-900 px-3.5 py-2">
            <SearchComponent />
           
             <DropdownMenu  > 
            <DropdownMenuTrigger asChild >
            <Button variant="outline" className="border-gray-500 bg-gray-50 dark:bg-gray-900 dark:border-gray-200 px-3.5 py-2">
            Sort by
            <ChevronDownIcon
              className="-me-1 ms-2 opacity-60"
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              />
          </Button>
            </DropdownMenuTrigger>
           <DropdownMenuContent>
             <DropdownMenuItem>Most Popular</DropdownMenuItem>
            <DropdownMenuItem>Latest</DropdownMenuItem>
            <DropdownMenuItem>Highest Rated</DropdownMenuItem>
           </DropdownMenuContent>
        </DropdownMenu>
       
        </div>
    )
}