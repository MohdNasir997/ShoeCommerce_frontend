import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { PhoneCall, Mail,MapPinHouse } from "lucide-react";
import Link from "next/link";


export default function ContactInfoComponent() {

    return (
        <Card className="">
          <CardHeader>
            <h3 className="text-2xl font-bold">Contact Details</h3>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Avatar className="w-4 h-4" >
                <AvatarFallback  >
                    <MapPinHouse  />
                </AvatarFallback>
                </Avatar>
                <span>1234 Street, City, State, 56789</span>
              </div>
              <div className="flex items-center space-x-2">
                <Avatar  className="w-4 h-4" >
                <AvatarFallback  >
                    <PhoneCall  />
                </AvatarFallback>
                </Avatar>
                <span>(123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Avatar  className="w-4 h-4" >
                <AvatarFallback  >
                    <Mail  />
                </AvatarFallback>
                </Avatar>
                <Link href="#" prefetch={false}>
                  info@example.com
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
    )
}
// }    