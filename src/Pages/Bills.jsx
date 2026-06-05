import { useState } from "react";
import Bills from "../Data/Bills";

const BillsList = ({ setPage }) => {
  const rightArrow = "\u{2192}";
  const leftArrow = " ←";
  const [query, setQuery] = useState("");

  const filtered = Bills.filter((bill) =>
    [bill.name, bill.category, bill.description]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <>

    

      {/* HERO INTRODUCTION  */}
      <section className="relative text-center px-6 pt-16 pb-12 overflow-hidden bg-slate-950">
        <h2
          className="text-left pb-5 font-[cursive] font-extrabold"
          onClick={() => setPage("home")}
        >
          {" "}
          {leftArrow} Back
        </h2>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(99,102,241,0.18),transparent)]" />

        {/* Payment icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-indigo-600 text-white font-black text-2xl w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
            ₦
          </div>
        </div>

        <span className="inline-block text-[11px] font-medium tracking-[0.2em] uppercase text-indigo-300 bg-indigo-900/60 border border-indigo-700/50 rounded-full px-4 py-1 mb-5">
          💳 Fast & Secure Payments
        </span>

        <h1 className="font-serif text-4xl sm:text-5xl font-black leading-tight text-white mb-4">
          Pay All Your <span className="text-indigo-300 italic">Bills</span>
          <br />
          In One Place
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
          Seamlessly settle restaurant tabs, medical invoices, and everyday
          online payments fast, safe, and always confirmed.
        </p>

        <div>
          <h1 className="font-[verdana] mt-20 ">Coming Soon...!</h1>
        </div>

        {/* Stats */}
        <div className="hidden justify-center gap-10 flex-wrap mb-10">
          {[
            { num: "3+", label: "Bill Types" },
            { num: "100%", label: "Secure" },
            { num: "Instant", label: "Confirmation" },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-indigo-300 font-serif">
                {num}
              </div>
              <div className="text-[11px] tracking-widest uppercase text-indigo-500 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/*  SEARCH BAR  */}
        <div className="relative hidden max-w-lg mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none text-base">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search  payment  gateway"
            className="w-full bg-indigo-900/30 border border-indigo-700/50 rounded-full py-3 pl-11 pr-10
                       text-white placeholder-indigo-600 text-sm outline-none
                       focus:border-indigo-400 focus:bg-indigo-900/50 focus:ring-2 focus:ring-indigo-500/30
                       transition-all duration-200"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-400 bg-indigo-900/50
                         rounded-full w-6 h-6 flex items-center justify-center text-xs
                         hover:bg-indigo-800 transition"
            >
              ✕
            </button>
          )}
        </div>
      </section>

    <div className="hidden">

      {/*  DIVIDER  */}
      <div className="flex items-center gap-4 px-6 py-6 max-w-4xl mx-auto bg-slate-950">
        <div className="flex-1 h-px bg-indigo-900/60" />
        <span className="text-[11px] tracking-[0.18em] uppercase text-indigo-500">
          Your Bills
        </span>
        <div className="flex-1 h-px bg-indigo-900/60" />
      </div>

      {/*  NO RESULTS  */}
      {filtered.length === 0 && (
        <p className="text-center text-indigo-600 py-16 text-sm bg-slate-950">
          No bills match "<span className="text-indigo-400">{query}</span>"
        </p>
      )}

      {/*  CARD LIST  */}
      {filtered.map((bill) => (
        <div
          className="w-full max-w-3xl mx-auto mb-6 bg-slate-950 border border-indigo-900 rounded-3xl overflow-hidden shadow-xl group sm:flex sm:gap-6"
          key={bill.id}
        >
          <div className="sm:w-1/3">
            <div className="flex justify-between items-center gap-3 p-4">
              {/* Category badge — colour depends on bill type */}

              <span
                className={`p-1 rounded-2xl font-bold text-sm w-24 text-center
                  ${
                    bill.category === "Restaurant"
                      ? "bg-amber-100 text-amber-700"
                      : bill.category === "Medical"
                        ? "bg-green-100 text-green-700"
                        : "bg-indigo-100 text-indigo-700"
                  }`}
              >
                {bill.category === "Restaurant"
                  ? "🍽️ Resto"
                  : bill.category === "Medical"
                    ? "✚ Medical"
                    : "💳 Online"}
              </span>
              <span className="bg-slate-800 rounded-full ml-5 h-6 px-2 flex items-center">
                {bill.emoji}
              </span>
            </div>

            <div className="p-4">
              <img
                className="sm:group-hover:scale-y-105 transition-transform ease-in-out duration-200 w-full rounded-xl"
                src={bill.image}
                alt={bill.name}
                loading="lazy"
              />
            </div>
          </div>

          <div className="sm:w-2/3 p-6">
            <h3 className="text-indigo-400 text-left text-sm font-medium">
              {bill.category}
            </h3>
            <h2 className="font-bold text-3xl text-left text-white mt-2">
              {bill.name}
            </h2>
            <p className="text-left text-sm mb-4 text-slate-400 max-w-xl">
              {bill.description}
            </p>

            <hr className="border-slate-800 my-4" />

            <div className="flex justify-center m-auto gap-2 p-2">
              <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-5 rounded-lg text-sm transition-colors duration-150">
                Pay Now {rightArrow}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
    </>
  );
};

export default BillsList;
