import { useState } from "react";
import Biz from "../Data/Biz";

const BizList = ({ setPage }) => {
  const rightArrow = "\u{2192}";
  const leftArrow =  '←';
  const [query, setQuery] = useState("");
  const [chosenEatery, setChosenEatery] = useState (null);

  const filtered = Biz.filter((eatery) =>
    [eatery.meal, eatery.name, eatery.description]
      .join()
      .toLowerCase()

      .includes(query.toLowerCase()),
  );


  if(chosenEatery){
    return(
      console.log(chosenEatery),

      <div>

        <button onClick={() => setChosenEatery(null)} className="bg-amber-800 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded text-sm w-35 mb-5">
           ← Back to restaurants
        </button>
        <span>{chosenEatery.banner}</span>

        <div>

          <span>{chosenEatery.logo}{chosenEatery.name}</span>
          <div>
            <h1> {chosenEatery.name}</h1>
            <p>{chosenEatery.meal}</p>
            <p>{chosenEatery.description}</p>
          </div>
        </div>

        {/* food grid display */}

        <h2>Available Foods</h2>
        <div>
          {chosenEatery.foods?.map((food) => (
            <div key={food.name}>
              <span>{food.emoji}</span>
              <p>{food.name}</p>
              <p>{food.price}</p>
              <button>Add to Cart</button>

            </div>
          ))}
        </div>

      </div>
    )
  }

  return (
    <>
      {/*  HERO INTRODUCTION  */}
      <section className="relative text-center px-6 pt-16 pb-12 overflow-hidden">

        <h2 className="text-left pb-5 font-[cursive] font-extrabold" onClick={() => setPage('home')}> {leftArrow}  Back</h2>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_10%,rgba(217,119,6,0.18),transparent)]" />

        

        <span className="inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-amber-400 bg-amber-900/30 border border-amber-700/40 rounded-full px-4 py-1 mb-5">
          🍽️ Now Delivering Near You
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl font-black leading-tight text-white mb-4">
          Discover the <span className="text-amber-300 italic">Best Bites</span>
          <br />
          in Your City
        </h1>

        <p className="text-gray-400 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
          From hidden gems to crowd favourites explore top-rated restaurants,
          track delivery times, and order with confidence.
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-10 flex-wrap mb-10">
          {[
            { num: "500+", label: "Restaurants" },
            { num: "4.5★", label: "Avg Rating" },
            { num: "20 min", label: "Fast Delivery" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-amber-300 font-serif">
                {num}
              </div>
              <div className="text-[11px] tracking-widest uppercase text-gray-300 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/*  SEARCH BAR  */}
        <div className="relative max-w-lg mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search restaurants, cuisines, dishes…"
            className="w-full bg-white/5 border border-amber-700/40 rounded-full py-3 pl-11 pr-10
                       text-white placeholder-gray-500 text-sm outline-none
                       focus:border-amber-500 focus:bg-amber-900/10 focus:ring-2 focus:ring-amber-500/20
                       transition-all duration-200"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500 bg-amber-900/30
                         rounded-full w-5 h-5 flex items-center justify-content-center text-xs
                         hover:bg-amber-900/60 transition"
            >
              ✕
            </button>
          )}
        </div>
      </section>

      {/*  NO RESULTS MESSAGE  */}
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 py-16 text-sm">
          No restaurants match "<span className="text-amber-400">{query}</span>"
        </p>
      )}

      {/*  ORIGINAL CARD LIST (unchanged)  */}
      <div>
        {filtered.map((eatery) => (
          <div
            className="max-sm:flex max-sm:flex-col jmax-sm:justify-center max-sm:border rounded-2xl max-sm:border-amber-700 md:w-120 max-sm:w-100 max-sm:ml-3
            sm:flex sm:justify-around sm:align-center sm:border sm:border-amber-700 sm:rounded-2xl sm:w-full sm:gap- group"
            key={eatery.id}
          >
            <div>
              <div className="flex justify-around gap-50 sticky z-20 top-0 w-100 mt-2 mb-2 sm:">
                <span className="bg-white p-1 rounded-2xl font-bold text-orange-400 w-20">
                  Popular
                </span>
                <span className=" bg-black rounded-full ml-5 h-6">
                  {" "}
                  {eatery.emoji}{" "}
                </span>
              </div>

              <img
                className="sm:group-hover:scale-y-105 transition-transform ease-in-out duration-200 sm:p-4 sm:w-full max-sm:w-100"
                src={eatery.image}
                alt={eatery.name}
                loading="lazy"
              />
            </div>

            <div className="sm:w-full">
              <br />
              <h3 className="text-amber-500 text-left ml-2">{eatery.meal}</h3>
              <h2 className="font-bold text-3xl text-left ml-2">
                {eatery.name}
              </h2>
              <p className="text-left w-90 text-sm mb-4 ml-2 text-gray-400">
                {eatery.description}
              </p>

              <div className="p font-[cursive] flex justify-around w-100 gap-2 mb-2">
                <span className="bg-amber-900 text-white p-2 rounded-2xl font-bold text-[12px]">
                  {eatery.timeicon} {eatery.time}
                </span>
                <span className="bg-green-900 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                  {eatery.ridericon}
                  {eatery.delivery}
                </span>
                <span className="bg-blue-900 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                  {eatery.currency}
                  {eatery.fee} min
                </span>
              </div>

              <hr className="w-99" />
              <div className="flex justify-around text-align m-auto gap-2 p-2">
                <div>
                  <span className="text-orange-500 font-bold p-2">
                    ★{eatery.rating}
                    <span className="text-gray-400">({eatery.reviews}) </span>
                  </span>{" "}
                  <br />
                </div>
                <div>
                  <button className="bg-amber-800 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded text-sm w-35" onClick={() => setChosenEatery(eatery)}>
                    Open Now {rightArrow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BizList;
