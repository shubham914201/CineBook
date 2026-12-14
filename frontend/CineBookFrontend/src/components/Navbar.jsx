import './Navbar.css'
const  Navbar= ({search, setSearch}) => {
  return (
    <nav className='navbar'>
        <h2 className='logo'>Cine<span>Book</span></h2>
        <div className='location'>Bangalore</div>
        <input type="text" placeholder='searching a movie' className='search' 
        value={search} onChange={(e)=>(setSearch(e.target.value))}/>
        <button  className='login-btn'>
            login
        </button>
    </nav>
  )
}

export default Navbar