import { Coffee, Heart } from "lucide-react";

interface FooterProps {
  author: string;
  /** Copyright year at build time; a script in BaseLayout.astro keeps it current. */
  year: number;
}

const Footer = ({ author, year }: FooterProps) => (
  <footer className="border-t border-gray-300 dark:border-gray-700 text-center py-7 mt-11">
    <div className="container mx-auto px-4">
      <p className="font-heading text-lg font-semibold flex justify-center items-center gap-2">
        Made with
        <span className="flex items-center gap-1 font-bold text-rose-500">
          <Heart className="w-5 h-5 animate-pulse motion-reduce:animate-none" />
          Love
        </span>
        and
        <span className="flex items-center gap-1 font-bold text-[#794028] dark:text-[#d0956f]">
          <Coffee className="w-5 h-5 animate-bounce motion-reduce:animate-none" />
          Coffee
        </span>
      </p>

      <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
        © <span data-current-year>{year}</span> {author}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
