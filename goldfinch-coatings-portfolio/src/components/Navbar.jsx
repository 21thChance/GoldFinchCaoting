import * as React from "react";
import { Link, useLocation } from "react-router-dom"; 
import { Menu, X } from "lucide-react";


const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/applications", label: "Applications" },
  
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();
  const pathname = location.pathname;

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/50  bg-background/95 backdrop-blur">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="\images\GoldfinchNewlogoreBg.png"
                alt="Goldfinch Coatings Logo"
                className="h-18 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm font-semibold transition-colors hover:text-brand-blue ${
                    pathname === link.href ? "text-brand-blue" : "text-slate-600"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Manual Button Styling (Standard Tailwind v4) */}
              <Link 
                to="/contact" 
                className="bg-brand-gold hover:bg-brand-gold-dark text-slate-800 font-bold py-2 px-4 rounded-md transition-colors"
              >
                Get Consultation
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden ${isOpen ? "block" : "hidden"}`}>
        <div className="space-y-1 px-2 pt-2 pb-3 sm:px-3 border-t bg-white">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
                pathname === link.href
                  ? "bg-brand-blue text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-brand-blue"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 pb-2 px-3">
             <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="block w-full text-center bg-brand-gold hover:bg-brand-gold-dark text-slate-900 font-bold py-3 rounded-md transition-colors"
              >
                Get Consultation
              </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}