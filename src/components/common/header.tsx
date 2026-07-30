import { NavLink } from "react-router";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 h-auto py-3 sm:h-16 sm:py-0">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-lg sm:text-xl font-bold text-pink-900">
              CASANDRA
            </NavLink>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6 lg:gap-8">
            <NavLink to="/" className="text-sm font-medium text-pink-600 hover:text-pink-900 transition-colors">Home</NavLink>
            <NavLink to="/about" className="text-sm font-medium text-pink-600 hover:text-pink-900 transition-colors">About</NavLink>

            <NavLink to="/contact">
              <Button>Contact</Button>
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
}