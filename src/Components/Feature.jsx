import { useState } from "react";
import Banner from "./Banner";
import Hero from "./Hero";
import { Eateries } from "../Data/Eateries";
import { Food } from "../Data/Eateries";
// import Featurelg from "./Featurelg";

const Featured = ({ setPage }) => {
  const rightArrow = "\u{2192}";
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const openOrderMenu = (food) => {
    setSelectedFood(food);
    setQuantity(1);
    setShowOrderModal(true);
  };

  const closeOrderMenu = () => {
    setShowOrderModal(false);
    setSelectedFood(null);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (selectedFood) {
      console.log(`Added ${quantity} x ${selectedFood.name} to cart`);
      // Add to cart logic here
      closeOrderMenu();
    }
  };

  return (
    <>
      <Hero setPage={setPage} />
      <Banner setPage={setPage} />
      {/* <Featurelg/> */}

      {/* Card for small screens */}
      <div className="  transition-all    ">
        <div className="flex justify-between p-4">
          <h2 className="">Featured Restaurants</h2>
          <span
            className="text-orange-700 cursor-pointer"
            onClick={() => setPage("stores")}
          >
            See all <i className="fa-solid fa-angle-right"></i>
          </span>
        </div>

        {Eateries.map((eatery) => (
          <div
            className="max-sm:flex max-sm:flex-col jmax-sm:justify-center  max-sm:border rounded-2xl max-sm:border-amber-700  md:w-120 max-sm:w-100 max-sm:ml-3
              sm:flex sm:justify-around sm:align-center sm:border sm:border-amber-700  sm:rounded-2xl  sm:w-full sm:gap- group  "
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
                className="sm:group-hover:scale-y-105 transition-transform  ease-in-out duration-200 sm:p-4 sm:w-full  max-sm:w-100  "
                src={eatery.image}
                alt={eatery.name}
                loading="lazy"
              />
            </div>

            {/* <br /> */}

            <div className="sm:w-full">
              <br />
              <h3 className="text-amber-500 text-left ml-2 ">{eatery.meal}</h3>
              <h2 className="font-bold text-3xl text-left ml-2 ">
                {eatery.name}
              </h2>
              <p className="text-left w-90 text-sm mb-4 ml-2 text-gray-400 ">
                {eatery.description}
              </p>

              <div className="p font-[cursive] flex justify-around w-100 gap-2 mb-2  ">
                <span className="bg-amber-900 text-white p-2 rounded-2xl font-bold text-[12px]  ">
                  {eatery.timeicon} {eatery.time}
                </span>

                <span className="bg-green-900 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                  {eatery.ridericon}
                  {eatery.delivery}
                </span>

                <span className="bg-blue-900 text-white p-2 rounded-2xl font-bold text-[12px] w-30 ">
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
                  <button className="bg-amber-800 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded text-sm w-35">
                    Open {rightArrow}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Various food displayed from different eateries */}

        <div
          className="mt-20 flex flex-col gap-5 
        
        sm:flex-row flex-wrap justify-center"
        >
          <h2 className="text-3xl font-extrabold text-left">Hot Picks</h2>
          {Food.map((foods) => (
            <div
              className="group flex flex-col    justify-center  border rounded-2xl border-amber-700  md:w-120 max-sm:w-100 ml-5 w-100 "
              key={foods.id}
            >
              <div>
                <div className=" flex justify-between gap-60 p-2 absolute  ml-2 z-2">
                  <span className="bg-black font-extrabold  rounded-2xl font-[cursive] text-orange-400 w-15">
                    ★{foods.rating}
                  </span>
                  <span className=" bg-black rounded-full ml-6 h-6">
                    {" "}
                    {foods.emoji}{" "}
                  </span>
                </div>

                <img
                  className="group-hover:scale-[1.01] delay-100  transition-transform  ease-in-out rounded-t-2xl duration-500"
                  src={foods.image}
                  alt={foods.name}
                  width="100%"
                  loading="lazy"
                />
              </div>

              {/* <br /> */}

              <div className="">
                <br />
                <h3 className="text-amber-600 text-left ml-2 font-extrabold ">
                  {foods.meal}
                </h3>
                <h2
                  className="font text-2xl text-left ml-2 text-gray-300 
              text-shadow-sm text-shadow-gray-300"
                >
                  {foods.name}
                </h2>
                {/* <p className="text-left w-90 text-sm mb-4 ml-2 text-gray-400 ">{eatery.description}</p> */}

                <div className=" font-[cursive] flex justify-around w-100 gap mb-2  ">
                  <span className="bg-amber-900 text-white p-2 rounded-2xl font-bold text-[12px]  ">
                    {foods.timeicon} {foods.time}
                  </span>

                  <span className="bg-gray-800 text-white p-2 rounded-2xl font-bold text-[12px] w-30">
                    {foods.ridericon}
                    {foods.delivery}
                  </span>

                  <span className="bg-blue-900 text-white p-2 rounded-2xl font-bold text-[12px] w-30 ">
                    {foods.currency}
                    {foods.fee} min
                  </span>
                </div>

                <hr className="w-99" />
                <div className="flex justify-around text-align m-auto gap-2 p-2">
                  <div className="p-2">
                    <span className="text-orange-500 font-extrabold">
                      ★{foods.rating}
                      <span className="text-gray-400 ">({foods.reviews}) </span>
                    </span>{" "}
                    <br />
                  </div>

                  <div>
                    <button
                      onClick={() => openOrderMenu(foods)}
                      className="bg-amber-800 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded text-sm w-35"
                    >
                      Order Now {rightArrow}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Modal */}
      {showOrderModal && selectedFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-900 rounded-2xl p-6 max-w-sm w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white">
                {selectedFood.name}
              </h2>
              <button
                onClick={closeOrderMenu}
                className="text-gray-400 hover:text-white text-2xl font-bold"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedFood.image}
              alt={selectedFood.name}
              className="w-full rounded-lg mb-4 h-48 object-cover"
            />

            <div className="mb-4">
              <p className="text-gray-300 text-sm mb-2">{selectedFood.meal}</p>
              {/* <div className="flex gap-2 text-xs">
                <span className="bg-amber-900 text-white p-1 rounded">
                  ⏰ {selectedFood.time}
                </span>
                <span className="bg-green-900 text-white p-1 rounded">
                  🚚 {selectedFood.delivery}
                </span>
              </div> */}
            </div>

            <div className="mb-4">
              <p className="text-orange-400 font-bold text-lg mb-2">
                {selectedFood.currency} {(parseInt(selectedFood.fee.replace(/,/g, '')) * quantity).toLocaleString()}
              </p>
              <p className="text-gray-400 text-sm">
                Rating: ★{selectedFood.rating}
              </p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <label className="text-white font-semibold">Quantity:</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="bg-amber-700 hover:bg-amber-600 text-white w-8 h-8 rounded"
                >
                  −
                </button>
                <span className="text-white font-bold w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="bg-amber-700 hover:bg-amber-600 text-white w-8 h-8 rounded"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={closeOrderMenu}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-amber-800 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Featured;
