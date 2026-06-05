import "../CSS/Footer.css";

const Footer = ({setPage}) => {


  return(
  <>
    <div className="footer-main">

      {/* <!-- Brand col --> */}
      <div className="footer-brand"  className="text-left">
        <span className='logo' className="text-white max-sm:text-[20px] sm:text-2xl font-bold font-[verdana] cursor-pointer " 
        onClick={() => setPage('home')}  >Chow<em className="text-amber-600 not-italic  ">Now</em></span>

        <p>Fast, fresh, and delivered right to your door. Serving Lagos one meal at a time from local faves to global cuisines.</p>
        <div className="social-row">
          <a className="social-btn" href="#" aria-label="Instagram">📸</a>
          <a className="social-btn" href="#" aria-label="Twitter / X">🐦</a>
          <a className="social-btn" href="#" aria-label="Facebook">📘</a>
          <a className="social-btn" href="#" aria-label="TikTok">🎵</a>
        </div>
        <div className="app-badges">
          <div className="app-badge">
            <span className="app-badge-icon">🍎</span>
            <div className="app-badge-text">
              Download on the<br/><strong>App Store</strong>
            </div>
          </div>
          <div className="app-badge">
            <span className="app-badge-icon">🤖</span>
            <div className="app-badge-text">
              Get it on<br/><strong>Google Play</strong>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Company col --> */}
      <div className="footer-col" className="text-left">
        <h4 className="font-bold mb-4">Company</h4>
        <ul className="transition-all delay-800">
          <li className="hover:translate-x-1"><a href="#" >About Us</a></li>
          <li className="hover:translate-x-1"><a href="#">Careers</a></li>
          <li className="hover:translate-x-1"><a href="#">Blog</a></li>
          <li className="hover:translate-x-1"><a href="#">Press</a></li>
          <li className="hover:translate-x-1"><a href="#">Investor Relations</a></li>
        </ul>
      </div>

      {/* <!-- For Restaurants col --> */}
      <div className="footer-col" className="text-left">
        <h4 className="font-bold mb-4 ">For Partners</h4>
        <ul className="transition-all delay-800">
          <li className="hover:translate-x-1"><a href="#">List Your Restaurant</a></li>
          <li className="hover:translate-x-1"><a href="#">Rider Programme</a></li>
          <li className="hover:translate-x-1"><a href="#">Pharmacy Partners</a></li>
          <li className="hover:translate-x-1"><a href="#">Business Account</a></li>
          <li className="hover:translate-x-1"><a href="#">Advertise</a></li>
        </ul>
      </div>

      {/* <!-- Support col --> */}
      <div className="footer-col" className="text-left">
        <h4 className="font-bold mb-4">Support</h4>
        <ul className="transition-all delay-800">
          <li className="hover:translate-x-1"><a href="#">Help Centre</a></li>
          <li className="hover:translate-x-1"><a href="#">Track My Order</a></li>
          <li className="hover:translate-x-1"><a href="#">Contact Us</a></li>
          <li className="hover:translate-x-1"><a href="#">Report a Problem</a></li>
          <li className="hover:translate-x-1"><a href="#">Safety</a></li>
        </ul>
      </div>

    </div>

    <div className="footer-bottom">
      <div className="footer-bottom-inner">
        <p>© 2025 <span>Gera Technologies Ltd.</span> · All rights reserved · Nigeria</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
      </div>
    </div>


  </>

  )


};


export default Footer;