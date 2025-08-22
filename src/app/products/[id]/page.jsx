import dbconnect from "@/lib/dbconnect";
import { ObjectId } from "mongodb";

export default async function Page({ params }) {
  const productcollection = await dbconnect("products");

  // Fetch single product by ID
  const data = await productcollection.findOne({ _id: new ObjectId(params.id) });

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold text-red-500">Product Not Found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-8">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Product Image */}
        <div className="md:w-1/2">
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-auto rounded-lg object-cover shadow-md"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 flex flex-col gap-3">
          <h1 className="text-3xl font-bold text-gray-800">{data.name}</h1>
          <p className="text-gray-600 font-semibold">Brand: {data.brand}</p>
          <p className="text-gray-800">{data.description}</p>
          <p className="text-gray-700">Usage: {data.usage}</p>
          <p className="text-gray-700">Weight: {data.weight}</p>
          <p className="text-gray-700">
            Price: <span className="text-green-600 font-bold">${data.price}</span>
          </p>
          <p className="text-gray-500 text-sm">
            Manufactured: {data.manufactureDate} | Expires: {data.expiryDate}
          </p>

          {/* Ingredients */}
          <div>
            <h2 className="font-semibold text-gray-800 mt-2">Ingredients:</h2>
            <ul className="list-disc list-inside text-gray-700">
              {data.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
