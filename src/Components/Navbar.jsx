import '../CSS/Navbar.css'



 const Navbar = ({setPage}) => {
  
  const shoppingCart = '\u{1F6D2}';


  return (

      <header className="mt-1a transition-all">
    <div className="header-inner">
      <div className='logo' className="text-white md:text-[35px]  text-3xl max-sm:text-[20px] font-bold font-[verdana]  cursor-pointer "
      onClick={() => setPage('home')}>Chow<em className="text-amber-600 not-italic  ">Now</em></div>

      <div className="search-wrap">
        <i className="fa-solid fa-magnifying-glass"></i>            
        <input type="text" placeholder="  Search  restaurants,  cuisines…" className="outline-0 w-50 text-1xl"/>
      </div>

      <div className="header-right">
        <button className="hdr-btn" aria-label="Notifications">
          <i className="fa-regular fa-bell"></i>
        </button>

        <button className="hdr-btn "aria-label="Profile" onClick={() => setPage('sign')}>
         <i className="fa-regular fa-user"></i>
        </button>

        <button className=" bg-amber-700 p-2 h-10 ml-3 text-white text-[15px] rounded-[5px] active:bg-white active:text-black font-bold w-25" onClick={() => setPage('cart')}>     
         
          {shoppingCart} Cart · 0
        </button>
      </div>
    </div>
  </header>

   
        )

        }

        export default Navbar