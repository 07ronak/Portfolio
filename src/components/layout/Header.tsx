import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { NavLink } from "../../data/site";
import ThemeToggle from "../ui/ThemeToggle";

const linkClassName =
  "text-base leading-normal font-normal text-black dark:text-gray-100 relative transition-all duration-300 after:content-[''] after:block after:w-0 after:h-[1px] after:bg-black dark:after:bg-gray-100 after:transition-all after:duration-300 after:absolute after:left-0 after:bottom-[-2px] hover:after:w-full";

const newTabProps = (link: NavLink) =>
  link.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

const Header = ({ links }: { links: NavLink[] }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Escape closes the open mobile menu
  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <header className="flex justify-between items-center max-w-7xl w-full mx-auto px-24 max-sm:px-5 py-6 sm:py-8 md:pt-12">
        <ThemeToggle />

        {/* Desktop Navigation */}
        <nav className="md:flex hidden">
          <ul className="flex gap-x-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...newTabProps(link)}
                  className={
                    link.emphasized
                      ? `${linkClassName} font-semibold`
                      : linkClassName
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          onClick={toggleMenu}
          className="md:hidden"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? (
            <X
              size={24}
              strokeWidth={2}
              className="w-6 h-6 text-black dark:text-gray-100"
            />
          ) : (
            <Menu
              size={24}
              strokeWidth={2}
              className="w-6 h-6 text-black dark:text-gray-100"
            />
          )}
        </button>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-white dark:bg-gray-950 flex flex-col items-center justify-center space-y-6 z-50"
          onClick={toggleMenu}
        >
          <nav
            className="flex flex-col items-center space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...newTabProps(link)}
                className="text-base leading-normal font-normal text-black dark:text-gray-100 hover:text-gray-600 dark:hover:text-gray-400 transition-colors duration-300"
                onClick={toggleMenu}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
