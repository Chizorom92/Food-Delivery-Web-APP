import "../CSS/Banner.css"

const Banner = ({setPage}) => {
const handle = () => {
    setPage('stores')
  }

  return(
  <>

  <div className=" max-sm:hidden">


   <div className="promo-banner" >
      <div>
        <span className="promo-tag">🔥 Limited Offer</span>
        <h2>Get <span>30% off</span> your<br/>first order today</h2>
        <p>Use code <strong>GERA290</strong> at checkout. New users only.</p>
        <button className="promo-btn">
          Order Now
          <span><i className="fa-solid fa-square-up-right"></i></span>
        </button>
      </div>
      <div className="promo-visual">🍕</div>
    </div>

    </div>
    
   
   <div className="sm:hidden "> 
   <div className="promo-banner"  >
      <div>
        <span className="promo-tag">🔥 Limited Offer</span>
        <h2 className="text-white">Get <span>30% off</span> your<br/>first order today</h2>
        <p>Use code <strong>GERA290</strong> at checkout. New users only.</p>

        <button className="promo-btn" onClick={handle}>
          Order Now
          <span><i className="fa-solid fa-square-up-right"></i></span>
        </button>
      </div>
      <div className="promo-visual">🍕</div>
    </div>

    </div>
  
  
  
  
  
  </>


  )
  
}






export default Banner;