import shawarma from "../../public/shawarma.jpg";
import chicken from "../../public/chicken.jpg";
import Chickwizz from "../../public/Chickwizz.png";
import pizza from "../../public/pizza.jpeg";
import spagethi from "../../public/spagethi.jpg";
import rice from "../../public/rice.jpg";
import eateryimg from "../../public/rest1.jpg";

 
 const heart = "\u{1F90D}";
 const time = '⏰';
 const delivery =  '🚚';
 const naira = '₦';
 
 
 export const  Eateries = [

  {
    id: 1,
    image: eateryimg,
    rating: 3.7,
    reviews: '1k reviews',
    emoji: heart,
    // meal: 'American BBQ',
    name: 'Lavida Food Palace',
    description: 'From the heart of the kitchen to your table — La Vida Food Palace serves up rich, soulful dishes crafted to bring people together.',
    timeicon: time,
    time: '20 - 30 min',
    ridericon: delivery,
    delivery: 'Free Delivery',
    currency: naira,
    fee: `2,500` 

  }
  


]

//  export default Eateries;




// FOOD DISPLAYED IN THE FEATURE COMPONENT

 export const Food = [
    {
    id: 1,
    image: shawarma,
    rating: 3.7,
    reviews: '1k reviews',
    emoji: heart,
    meal: 'Shawarma',
    name: 'Chicken Republic.',
    timeicon: time,
    time: '20 - 30 min',
    ridericon: delivery,
    delivery: 'Free Delivery',
    currency: naira,
    fee: `4,600` 

  },

    {
    id: 2,
    image: pizza,
    rating: 4.2,
    reviews: '345 reviews',
    emoji: heart,
    meal: 'Pepperoni Pizza',
    name: 'Dominos Pizza',
    timeicon: time,
    time: '15 - 30 min',
    ridericon: delivery,
    delivery: 'From ₦900',
    currency: naira,
    fee: `11,600` 

  },

    {
    id: 3,
    image: spagethi,
    rating: 3.9,
    reviews: '230 reviews',
    emoji: heart,
    meal: 'Spaghetti Bolognese',
    name: 'Mega Chicken',
    timeicon: time,
    time: '5 - 10 min',
    ridericon: delivery,
    delivery: 'From ₦600',
    currency: naira,
    fee: `2,800` 

  },

    {
    id: 4,
    image: chicken,
    rating: 4.8,
    reviews: '128 reviews',
    emoji: heart,
    meal: 'Fried Chicken',
    name: 'Chicken Republic.',
    timeicon: time,
    time: '10 - 25 min',
    ridericon: delivery,
    delivery: 'Free Delivery',
    currency: naira,
    fee: `3,400` 

  },

    {
    id: 5,
    image: Chickwizz,
    rating: 4.7,
    reviews: '2k reviews',
    emoji: heart,
    meal: 'ChickWizz',
    name: 'Chicken Republic.',
    timeicon: time,
    time: '10 - 40 min',
    ridericon: delivery,
    delivery: 'Free Delivery',
    currency: naira,
    fee: `4,600` 

  },

    {
    id: 6,
    image: rice,
    rating: 3.5,
    reviews: '25 reviews',
    emoji: heart,
    meal: 'Basmatic Asun Rice & Plantain',
    name: 'The Place',
    timeicon: time,
    time: '20 - 30 min',
    ridericon: delivery,
    delivery: 'From ₦700',
    currency: naira,
    fee: `6,200` 

  }
  
 ]