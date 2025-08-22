import Sidebar from "./sidebar/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-600">
      {/* Sidebar 30% */}
      <Sidebar />

      {/* Main Content 70% */}
      <main className="flex-1 p-6 overflow-auto">
        {children}
      </main>
    </div>
  );
}
