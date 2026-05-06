import logo from '../assets/LOGOHeladeria.jpg'

const Header = () => {
  return (
    <header className="flex fixed w-full items-center p-4 text-white bg-[#59023B]  shadow-lg gap-3">
        <img 
        className='rounded h-auto w-13'
        src={logo} 
        alt="Logo heladeria" />
        
        <h1 className="text-3xl font-[Open_Sans]">Login Administrador</h1>
    </header>
  )
}

export default Header