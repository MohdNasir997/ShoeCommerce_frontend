
export default async function ProductPage({ params }: { params: { id: string } }) {
    // Simulate a data fetching delay
    // await new Promise((resolve) => setTimeout(resolve, 1000));

    return (
        <div>
            <h1>Product {params.id}</h1>
            <p>This is the product page.</p>
        </div>
    );
}