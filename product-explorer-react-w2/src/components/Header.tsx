import type { HeaderProps } from "../types";

function Header({ title, description }: HeaderProps) {
  return (
    <>
      <header className="text-center px-6 py-2 sm:px-10 sm:py-8 mb-5">
        <h1 className="text-xl sm:text-3xl font-bold mb-2">{title}</h1>
        <p className="text-sm sm:text-base text-slate-600 font-light max-w-2xl mx-auto">
          {description}
        </p>
      </header>
    </>
  );
}

export default Header;
