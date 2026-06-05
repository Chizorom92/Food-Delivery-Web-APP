// import "../CSS/Feature.css";

// import FeatureLg from "../Data/FeatureLg"




// const Featurelg = () => {
//   return (
//     <>


//     <div className="max-sm:hidden">
//       <div className="section-head">
//         <h2>Featured Restaurants</h2>
//         <a href="#">See all &nbsp;›</a>
//       </div>

//       {/* <!-- Restaurant Grid --> */}

//       <div className="resto-grid">
//         {/* <!-- ── Card 1 (Featured Hero) ── --> */}
        
//         {FeatureLg.map((Bigeatery) => (

//           <article className="resto-card">
//           <div className="card-img-wrap">
//             <img
//               src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=720&q=80"
//               alt="Ember & Co. restaurant interior"
//               loading="eager" id="img"
//             />
//             <div className="card-top-badge">★ &nbsp;{Bigeatery.rating} · Editor's Pick</div>
//             <div className="card-fav">{Bigeatery.emoji}</div>
//           </div>

//           <div className="card-body">
//             <p className="card-cuisine">{Bigeatery.meal}</p>
//             <h3 className="card-name">{Bigeatery.name}</h3>
//             <p className="card-desc">
//               {Bigeatery.description}
//             </p>

//             <div className="card-meta">
//               <span className="meta-pill delivery">
//                 {Bigeatery.timeicon}
//                 {Bigeatery.time}
//               </span>
//               <span className="meta-pill free">
//                {Bigeatery.ridericon}
//                 Free Delivery
//               </span>
//               <span className="meta-pill-time"> {Bigeatery.currency} {Bigeatery.fee} min</span>
//             </div>

//             <div className="card-divider"> </div>

//             <div className="card-footer-row">
//               <div className="card-rating">
//                 {Bigeatery.rating} <span>({Bigeatery.reviews})</span>
//               </div>
//               <button className="card-order-btn">
//                 Order Now
                
//               </button>
//             </div>  
            
//           </div>
          
//         </article>

//         ))}
        

//         {/* <!-- ── Card 2 ── --> */}
//         <article className="resto-card">
//           <div className="card-img-wrap">
//             <img
//               src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80"
//               alt="Sachi Omakase sushi platter"
//               loading="lazy"
//             />
//             <div className="card-top-badge">★ &nbsp;4.8</div>
//             <div className="card-fav">🤍</div>
//           </div>
//           <div className="card-body">
//             <p className="card-cuisine">Japanese · Sushi</p>
//             <h3 className="card-name">Sachi Omakase</h3>
//             <p></p>
//             <div className="card-meta">
//               <span className="meta-pill delivery">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <circle cx="12" cy="12" r="10" />
//                   <polyline points="12 6 12 12 16 14" />
//                 </svg>
//                 35 - 45 min
//               </span>
//               <span className="meta-pill">₦ 3,000 min</span>
//             </div>
//             <div className="card-divider"></div>
//             <div className="card-footer-row">
//               <div className="card-rating">
//                 ★ 4.8 <span>(874 reviews)</span>
//               </div>
//               <button className="card-order-btn">
//                 Order{" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.5"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <line x1="5" y1="12" x2="19" y2="12" />
//                   <polyline points="12 5 19 12 12 19" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </article>

//         {/* <!-- ── Card 3 ── --> */}
//         <article className="resto-card">
//           <div className="card-img-wrap">
//             <img
//               src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80"
//               alt="La Piazza margherita pizza"
//               loading="lazy"
//             />
//             <div className="card-top-badge">★ &nbsp;4.7</div>
//             <div className="card-fav">🤍</div>
//           </div>
//           <div className="card-body">
//             <p className="card-cuisine">Italian · Pizza</p>
//             <h3 className="card-name">La Piazza</h3>
//             <div className="card-meta">
//               <span className="meta-pill delivery">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <circle cx="12" cy="12" r="10" />
//                   <polyline points="12 6 12 12 16 14" />
//                 </svg>
//                 25 - 35 min
//               </span>
//               <span className="meta-pill free">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <polyline points="20 12 20 22 4 22 4 12" />
//                   <rect x="2" y="7" width="20" height="5" />
//                 </svg>
//                 Free Delivery
//               </span>
//             </div>
//             <div className="card-divider"></div>
//             <div className="card-footer-row">
//               <div className="card-rating">
//                 ★ 4.7 <span>(631 reviews)</span>
//               </div>
//               <button className="card-order-btn">
//                 Order{" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.5"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <line x1="5" y1="12" x2="19" y2="12" />
//                   <polyline points="12 5 19 12 12 19" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </article>

//         {/* <!-- ── Card 4 ── --> */}
//         <article className="resto-card">
//           <div className="card-img-wrap">
//             <img
//               src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80"
//               alt="Spice Route Indian curry dishes"
//               loading="lazy"
//             />
//             <div className="card-top-badge">★ &nbsp;4.6</div>
//             <div className="card-fav">🤍</div>
//           </div>
//           <div className="card-body">
//             <p className="card-cuisine">Indian · Curries</p>
//             <h3 className="card-name">Spice Route</h3>
//             <div className="card-meta">
//               <span className="meta-pill delivery">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <circle cx="12" cy="12" r="10" />
//                   <polyline points="12 6 12 12 16 14" />
//                 </svg>
//                 30 – 40 min
//               </span>
//               <span className="meta-pill">₦ 1,800 min</span>
//             </div>
//             <div className="card-divider"></div>
//             <div className="card-footer-row">
//               <div className="card-rating">
//                 ★ 4.6 <span>(509 reviews)</span>
//               </div>
//               <button className="card-order-btn">
//                 Order{" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.5"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <line x1="5" y1="12" x2="19" y2="12" />
//                   <polyline points="12 5 19 12 12 19" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </article>

//         {/* <!-- ── Card 5 ── --> */}
//         <article className="resto-card">
//           <div className="card-img-wrap">
//             <img
//               src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"
//               alt="The Green Plate healthy salad bowl"
//               loading="lazy"
//             />
//             <div className="card-top-badge">★ &nbsp;4.8</div>
//             <div className="card-fav">🤍</div>
//           </div>
//           <div className="card-body">
//             <p className="card-cuisine">Healthy · Vegan</p>
//             <h3 className="card-name">The Green Plate</h3>
//             <div className="card-meta">
//               <span className="meta-pill delivery">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <circle cx="12" cy="12" r="10" />
//                   <polyline points="12 6 12 12 16 14" />
//                 </svg>
//                 15 – 25 min
//               </span>
//               <span className="meta-pill free">
//                 <svg
//                   width="13"
//                   height="13"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.2"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <polyline points="20 12 20 22 4 22 4 12" />
//                   <rect x="2" y="7" width="20" height="5" />
//                 </svg>
//                 Free Delivery
//               </span>
//             </div>
//             <div className="card-divider"></div>
//             <div className="card-footer-row">
//               <div className="card-rating">
//                 ★ 4.8 <span>(718 reviews)</span>
//               </div>
//               <button className="card-order-btn">
//                 Order{" "}
//                 <svg
//                   width="12"
//                   height="12"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   stroke-width="2.5"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 >
//                   <line x1="5" y1="12" x2="19" y2="12" />
//                   <polyline points="12 5 19 12 12 19" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </article>
//       </div>
//       </div>
//       {/* <!-- /resto-grid --> */}
//     </>
//   );
// };

// export default Featurelg;
