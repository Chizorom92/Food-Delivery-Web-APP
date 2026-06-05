import { useState } from 'react'
import './App.css'
import Footer from './Components/Footer'
import Navbar  from './Components/Navbar'
import Featured from './Components/Feature';
import Cart from './Pages/Cart';
// import Stores from './Pages/Stores';
import Pharmacy from './Pages/Pharmacy';
// import Bills from './Pages/Bills';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import BizList from './Pages/BizList';
import BillsList from './Pages/Bills';






const renderPage = (page, setPage) => {

  switch (page) {
    case "home":
    return(
    <Featured setPage = {setPage}/>
    
  );

  case "cart":
    return(
      <Cart setPage ={setPage}/>
    );

    case "stores":
      return(
        <BizList setPage = {setPage}/>
      );

      case "health":
       return (
        <Pharmacy setPage = {setPage}/>
       );
      case "bills":
       return (
       
        <BillsList setPage = {setPage}/>
       );

      case "login":
       return (
        <Login setPage ={setPage}/>
       );

       case "sign":
        return (
          <Signup/>
        );

        default :
        return (
          <Featured setPage = {setPage}/>

        )

      
  };
};



function App() {
  const [page, setPage] = useState('home')

  return (

    <div> 
    <Navbar page = {page} setPage = {setPage} />
     
{/* renderpage is called here to veiw each page content when clicked */}
    <div> {renderPage (page, setPage)}</div>
    

    
    <Footer setPage = {setPage}/>

    

    </div>


  
  );
};

export default App









