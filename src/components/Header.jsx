import reactLogo from "../assets/react.svg"
import './Header.css'

export default function Header() {
  return (
    <header>
      <nav className='container'>
        <img src={reactLogo} alt="react logo" width="40px" />
        <ul className='inline-list'>
          <li>Hello</li>
          <li>Contacts</li>
        </ul>
      </nav>
    </header>
  )
}
