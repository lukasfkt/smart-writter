import { PenTool } from "lucide-react";

export function Header() {
  return (
    <header className="w-full max-w-6xl mb-8 flex justify-center lg:justify-start">
      <div className="flex items-center gap-3">
        <div className="bg-navy-800 text-white p-2.5 rounded-lg shadow-md">
          <PenTool className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-bold text-navy-900 tracking-tight">
          SmartWriter{" "}
          <span className="text-gray-500 font-normal">Corporativo</span>
        </h1>
      </div>
    </header>
  );
}
