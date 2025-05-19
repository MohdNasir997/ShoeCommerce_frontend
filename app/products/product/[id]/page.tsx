import ProductDetails from "@/components/custom/ProductDetail/product-details";

export default async function ProductPage( {  params }:  {  params: { id: string } }) {
    // Simulate a data fetching delay
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    const { id } = await params;

    return (
        <div>
           <ProductDetails />
        </div>
    );
}