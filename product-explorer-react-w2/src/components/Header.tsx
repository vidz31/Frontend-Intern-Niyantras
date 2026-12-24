import  type { HeaderProps } from "../types"

function Header({title, description}: HeaderProps) {
  return (
    <>
        <header className="header">
            <h2>{title}</h2>
            <p>{description}</p>
        </header>
    </>
  )
}

export default Header