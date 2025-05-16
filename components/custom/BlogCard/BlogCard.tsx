import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface BlogCardProps {
  className?: string;
}

export default function BlogCardComponent({ className }: BlogCardProps) {
  return (
    <Card key="1" className={`w-full max-w-md ${className}`}>
      <div className="relative">
        <img
          alt="Blog Post Image"
          className="rounded-t-lg object-cover w-full aspect-[3/2]"
          height={400}
          src="/images/banner-image5.jpg"
          width={600}
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-blue-500 text-white px-3 py-1 rounded-full" variant="outline">
            Published
          </Badge>
        </div>
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold">Unlocking the Secrets of Productivity</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Discover the proven strategies and tools that will help you achieve more in less time. Learn how to optimize
            your workflow and conquer your to-do list.
          </p>
        </div>
        <Link className="inline-flex items-center font-medium text-primary hover:underline" href="/blogs/blog/1" prefetch={false}>
          Read More
          <ChevronRightIcon className="ml-1 w-4 h-4" />
        </Link>
      </CardContent>
    </Card>
  )
}

function ChevronRightIcon(props : any) {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}