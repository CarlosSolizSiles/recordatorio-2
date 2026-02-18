import { Calendar, Home, Plus } from "lucide-react";
import Link from "next/link";

const MenuBar = () => {
  return (
    <nav
      className="fixed bottom-0 backdrop-blur-xl w-full p-2"
      aria-label="Navegación inferior"
    >
      <ul className="bg-[#1e293b]/70 backdrop-blur-xl shadow-xl rounded-xl h-14 grid grid-cols-3 w-full">
        <li className="flex justify-center items-center h-14">
          <Link
            href="/"
            aria-label="Opción 1"
            className="w-full h-full flex justify-center items-center"
          >
            <Home className="text-blue-700" />
          </Link>
        </li>

        <li className="flex justify-center items-center h-14 relative">
          <Link
            href="/add"
            aria-label="Agregar"
            className="flex justify-center items-center"
          >
            <span className="bg-linear-to-br from-[#0f172a] via-[#111827] to-[#0b1120] size-20 -translate-y-6 rounded-full p-2 flex items-center justify-center">
              <Plus
                aria-hidden="true"
                className="size-full bg-blue-700 rounded-full p-4"
              />
            </span>
          </Link>
        </li>

        <li className="flex justify-center items-center h-14">
          <Link
            href="/calendar"
            aria-label="Opción 2"
            className="w-full h-full flex justify-center items-center"
          >
            <Calendar className="text-blue-700" />
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default MenuBar;
