import { Link } from 'react-router-dom'
import Logo from '../assets/images/Logo.png'

const Navbar = () => {
  return (
    <div>
      <div className='flex m-3 p-10 items-center justify-between'>

        <div className='flex items-center'>
          <Link to='/'><img className='h-8 w-8 mr-2' src={Logo} alt="Logo" /></Link>
          <h1 className='font-bold'>Mercury</h1>
        </div>

        <div className='flex'>
          <ul className='flex space-x-6 list-none'>
            <Link to='/product' className='cursor-pointer hover:text-blue-500'>Product</Link>
            <Link to='/price' className='cursor-pointer hover:text-blue-500'>Price</Link>
            <Link to='/about' className='cursor-pointer hover:text-blue-500'>About</Link>
            <Link to='/contact' className='cursor-pointer hover:text-blue-500'>Contact</Link>
          </ul>
        </div>

        <div className='flex gap-5'>
          <button className='flex items-center space-x-2 bg-black text-white rounded-4xl p-2'>
            <span>Login</span>
            <span>→</span>
          </button>
          <button className='flex items-center space-x-2 bg-black text-white rounded-4xl p-2'>
            <span>Let's Talk</span>
            <span>→</span>
          </button>
        </div>

      </div>
    </div>
  )
}

export default Navbar