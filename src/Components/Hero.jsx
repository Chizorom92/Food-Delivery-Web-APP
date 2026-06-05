import "../CSS/Hero.css";

 const Hero = ({setPage}) => {
  const locationIcon = "\u{1F4CD}";

  return (
    <>
      {/* // <!-- Location --> */}
      <div className="location-row">
        {locationIcon} Delivering to &nbsp;
        <strong className="text-white">Surulerre, Lagos </strong>
        <span className="change">
          Change <i className="fa-solid fa-right-from-bracket"></i>
        </span>
      </div>

      {/* <!-- Nav Section Label --> */}
      <p className="eyebrow">What can we get you?</p>

      {/* // <!-- Nav Grid --> */}
      <div className="max-sm:hidden">
        <div className="nav-grid">
          <button className="nav-card active" aria-pressed="true"
          onClick={() => setPage('stores')}>
            <div className="nav-icon-wrap food">🍔</div>
            <div>
              <div className="nav-card-label">Restaurants</div>
              <div className="nav-card-sub">240+ places near you</div>
            </div>
            <span className="nav-badge orange" onClick={() => setPage('stores')}>Open Now</span>
          </button>

          <button className="nav-card" aria-pressed="false"
          onClick={() => setPage('health')}>
            <div className="nav-icon-wrap pharma">💊</div>
            <div>
              <div className="nav-card-label">Pharmacies</div>
              <div className="nav-card-sub">Meds &amp; wellness items</div>
            </div>
            <span className="nav-badge blue">80+ stores</span>
          </button>

          <button className="nav-card" aria-pressed="false"
          onClick={() => setPage('bills')}>
            <div className="nav-icon-wrap bills">📋</div>
            <div>
              <div className="nav-card-label">Bills</div>
              <div className="nav-card-sub">Pay utilities &amp; airtime</div>
            </div>
            <span className="nav-badge green">Instant Pay</span>
          </button>
        </div>
      </div>

      {/* // <!-- Grid for small screens --> */}

      <div className=" sm:hidden grid grid-cols-3 p-5  transition-all duration-500 ease-in-out ">
        <div className="group " >

          <button className=" group-hover:border-orange-700  rounded-2xl    duration-400 ease-in-out p-2 shadow-2xl border-2 border-orange-900 shadow-amber-900 -ml-1 cursor-pointer"
          onClick={() => setPage('stores')}>

            <div className="group-hover:bg-orange-500 text-2xl bg-white p-2 w-25 rounded-[5px] border-none">
              🍔
            </div>

            <div>
              <div className="group-hover:text-orange-500 text-[15px] text-white ">
                Restaurants
              </div>
              <div className="group-hover:text-white text-[9px]">
                240+ places near you.
              </div>
            </div>
            <span className="text-[10px] bg-orange-900 text-white p-2 rounded-2xl  font-[verdana] font-bold group-hover:bg-orange-600" onClick={() => setPage('stores')}>
              Open Now
            </span>
          </button>
        </div>

        <div className="group">
          <button className=" group-hover:border-green-700 border border-green-900 rounded-2xl p-2 duration-400 ease-in-out shadow-2xl  shadow-green-900 cursor-pointer" 
          onClick={() => setPage('health')}>
            <div className="group-hover:bg-green-700 text-2xl bg-white w-25 p-2 rounded-[5px] border-none ">
              💊
            </div>
            <div>
              <div className="group-hover:text-green-400 text-[15px] text-white">
                Pharmacies
              </div>
              <div className="group-hover:text-white text-[9px]">
                Meds &amp; wellness items
              </div>
            </div>
            <span className="text-[10px] bg-green-900 text-white p-2 rounded-2xl  font-[verdana] font-bold group-hover:bg-green-700">
              80+ stores
            </span>
          </button>
        </div>

        <div className="group">
          <button className=" group-hover:border-blue-700 border border-blue-900 rounded-2xl p-2  duration-400 ease-in-out shadow-2xl shadow-blue-900 cursor-pointer"
          onClick={() => setPage('bills')}>
            <div className="group-hover:bg-blue-700 text-2xl bg-white p-2 w-25  rounded-[5px] border-none">
              📋
            </div>
            <div>
              <div className="group-hover:text-blue-400 contai text-[18px] text-white ">
                Bills
              </div>
              <div className="group-hover:text-white text-[9px]">
                Pay utilities &amp; airtime
              </div>
            </div>
            <span className="text-[10px] bg-blue-900 text-white p-2 rounded-2xl group-hover:bg-blue-700 font-[verdana] font-bold">
              Instant Pay
            </span>
          </button>
        </div>
      </div>
    </>
  );
};


export default Hero;