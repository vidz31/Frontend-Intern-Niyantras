import  type { HeaderProps } from "../types"

function Header({title, description}: HeaderProps) {
  return (
    <>
        <header className="text-center px-6 py-8 sm:px-20 sm:py-16 mb-5">
            <h2 className="text-xl sm:text-3xl font-bold mb-2">{title}</h2>
            <p className="text-sm sm:text-base text-slate-600 font-light max-w-2xl mx-auto">{description}</p>
        </header>
    </>
  )
}

export default Header