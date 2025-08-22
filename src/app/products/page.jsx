import dbconnect from "@/lib/dbconnect";
import Link from "next/link";

export default async function ProductsPage() {

  const productcollection = await dbconnect("products");
  const data = await productcollection.find({}).toArray();

  console.log(data)

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Our Super Soaps</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((product) => (
          <div key={product._id} className="card bg-base-100 shadow-md border">
            <figure>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="card-body">
              <h2 className="card-title">{product.name}</h2>
              <p className="text-sm text-gray-600">{product.description}</p>
              <p className="font-semibold">Price: ${product.price.toFixed(2)}</p>
              <p className="text-sm">Brand: {product.brand}</p>
              <p className="text-sm">Weight: {product.weight}</p>

              <Link href={`/products/${product._id}`}>
                <button className="btn btn-sm btn-primary">Details</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
