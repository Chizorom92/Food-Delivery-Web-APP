import { useState } from "react";
import Med from "../Data/Med";

const Pharmacy = ({ setPage }) => {
  const rightArrow = "\u{2192}";
   const leftArrow = " ←";
  const [query, setQuery] = useState("");

  const filtered = Med.filter((medicine) =>
    [medicine.name, medicine.description]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <>
      {/*  HERO INTRODUCTION  */}
      <section className="relative text-center px-6 pt-16 pb-12 overflow-hidden bg-green-950">
        <h2
          className="text-left pb-5 font-[cursive] font-extrabold"
          onClick={() => setPage("home")}
        >
          {" "}
          {leftArrow} Back
        </h2>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(22,163,74,0.2),transparent)]" />

        {/* Cross / Medical icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-green-700 text-white font-black text-2xl w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
            ✚
          </div>
        </div>

        <span className="inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-green-300 bg-green-900/60 border border-green-700/50 rounded-full px-4 py-1 mb-5">
          🏥 Trusted Pharmacy Near You
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl font-black leading-tight text-white mb-4">
          Your Health,{" "}
          <span className="text-green-300 italic">Our Priority</span>
        </h1>

        <p className="text-green-200/70 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
          Browse certified medications, wellness products, and healthcare
          essentials — delivered safely to your door with care and speed.
        </p>

        {/* Stats */}
        <div className="flex justify-center gap-10 flex-wrap mb-10">
          {[
            { num: "500+", label: "Products" },
            { num: "NAFDAC", label: "Certified" },
            { num: "30 min", label: "Fast Delivery" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-green-300 font-serif">
                {num}
              </div>
              <div className="text-[11px] tracking-widest uppercase text-green-500 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/*  SEARCH BAR  */}
        <div className="relative max-w-lg mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 pointer-events-none text-base">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search medicines, vitamins, products…"
            className="w-full bg-green-900/40 border border-green-700/50 rounded-full py-3 pl-11 pr-10
                       text-white placeholder-green-600 text-sm outline-none
                       focus:border-green-400 focus:bg-green-900/60 focus:ring-2 focus:ring-green-500/30
                       transition-all duration-200"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 bg-green-900/50
                         rounded-full w-6 h-6 flex items-center justify-center text-xs
                         hover:bg-green-800 transition"
            >
              ✕
            </button>
          )}
        </div>
      </section>

      {/*  DIVIDER  */}
      <div className="flex items-center gap-4 px-6 py-6 max-w-4xl mx-auto bg-green-950">
        <div className="flex-1 h-px bg-green-800/60" />
        <span className="text-[11px] tracking-[0.18em] uppercase text-green-500">
          Available Products
        </span>
        <div className="flex-1 h-px bg-green-800/60" />
      </div>

      {/*  NO RESULTS  */}
      {filtered.length === 0 && (
        <p className="text-center text-green-200 py-16 text-sm bg-green-950">
          No products match "<span className="text-green-300">{query}</span>"
        </p>
      )}

      {/*  CARD LIST  */}
      <div className=" max-w-4xl mx-auto space-y-6">
        {filtered.map((medicine) => (
          <div
            className="max-sm:flex max-sm:flex-col max-sm:justify-center max-sm:border rounded-2xl max-sm:border-green-700 md:w-120 max-sm:w-100 max-sm:ml-3
            sm:flex sm:justify-around sm:items-center sm:border sm:border-green-700 sm:rounded-2xl sm:w-full sm:gap- group"
            key={medicine.id}
          >
            <div>
              <div className="flex justify-around gap-50 sticky z-20 top-0 w-100 mt-2 mb-2 sm:">
                <span className="bg-white p rounded-2xl font-bold text-green-600 w-22">
                  Pharmacy
                </span>
                <span className="bg-black rounded-full ml-5 h-6 w-10 flex items-center justify-center text-lg text-white">
                  {medicine.emoji}
                </span>
              </div>

              <div className="sm:p-4 sm:w-full max-sm:w-100 bg-green-950" />
            </div>

            <div className="sm:w-full">
              <br />
              <h3 className="text-green-300 text-left ml-2 text-sm font-medium">
                {medicine.delivery}
              </h3>
              <h2 className="font-bold text-3xl text-left ml-2 text-white">
                {medicine.name}
              </h2>
              <p className="text-left w-90 text-sm mb-4 ml-2 text-green-200/60">
                {medicine.description}
              </p>

              <div className="p font-[cursive] flex justify-around w-100 gap-2 mb-2">
                <span className="bg-green-900 text-white p-2 rounded-2xl font-bold text-[12px]">
                  {medicine.timeicon} {medicine.time}
                </span>
                <span className="bg-green-800 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                  {medicine.ridericon}
                  {medicine.delivery}
                </span>
                <span className="bg-green-700 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                  {medicine.currency}
                  {medicine.fee}
                </span>
              </div>

              <hr className="w-99" />
              <div className="flex justify-around text-align m-auto gap-2 p-2">
                <div>
                  <span className="text-green-400 font-bold p-2">
                    ★{medicine.rating}
                    <span className="text-green-200">
                      ({medicine.reviews}){" "}
                    </span>
                  </span>
                  <br />
                </div>
                <div>
                  <button className="bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-4 rounded text-sm w-35">
                    Order Now {rightArrow}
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

export default Pharmacy;
