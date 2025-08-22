import dbconnect from "@/lib/dbconnect";

export async function POST(req) {
  try {
    const body = await req.json();
    const collection = await dbconnect("products");
    const result = await collection.insertOne(body);

    return new Response(JSON.stringify(result), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to add product" }), { status: 500 });
  }
}