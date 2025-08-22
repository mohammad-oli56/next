import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-[30%] bg-black shadow-md p-6 flex flex-col">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <nav className="flex flex-col gap-4">
        <Link href="/">Home</Link>
         <Link href="/dashboard/create">Add product</Link>
      
        
      
      </nav>
    </aside>
  );
}
