// app/products/page.jsx

import dbconnect from '@/lib/dbconnect';
import Link from 'next/link';
import React from 'react';

export default async function Products() {
  const productcollection = await dbconnect("products");
  const data = await productcollection.find({}).toArray();

  // Show only first 8 products
  const displayData = data.slice(0, 8);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Our Super Soaps</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {displayData.map((product) => (
          <div key={product._id} className="card bg-base-100 shadow-md border h-full flex flex-col">
            <figure>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            </figure>
            <div className="card-body flex flex-col justify-between flex-grow">
              <div>
                <h2 className="card-title">{product.name}</h2>
              </div>
              <div className="mt-4">
                <Link href={`/products/${product._id}`}>
                  <button className="btn btn-sm btn-primary w-full">
                    Details
                  </button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
