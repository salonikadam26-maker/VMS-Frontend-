import Navbar from './Navbar'
import Product from'./Product'
import { Link } from 'react-router-dom';
function Header() {

  
  
  const name= "Saloni";
    let a = 5;
    let b = 15;
    let c = a+b;
    let isloggedin = false;


    let menus = ["Home","About","Service","Contact","Book my Show"];

    

    let product = [
      {pname:"Vivo", price:2000,cat:"Mobile"   },
      {pname:"Oppo F23", price:2500, cat:"Mobile" },
      {pname:"MI", price:3000, cat:"Mobile" },
      {pname:"Samsung", price:4000, cat:"Mobile" },

];
    
    return (
      <>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <a href="dashboard.html">Home</a>
        </li>
        <li>
          <a href="aboutus.html">Aboutus</a>
        </li>
        <li>
          <a href="login.html">Login</a>
        </li>
        <li>
          <a href="visitors.html">Add Visitor</a>
        </li>
        <li>
          <a href="managementvisitor.html" class="active">
            Management Visitor
          </a>
        </li>
        <li>
          <a href="printreport.html">Print Report</a>
        </li>
        <li>
          <a href="index.html">Logout</a>
        </li>
        {isloggedin ? <h1>Welcome to {name}</h1> : <h1>Please Login</h1>}

        {product.map((products, index) => (
          <Product
            key={index}
            pname={products.pname}
            price={products.price}
            cat={products.cat}
          />
        ))}
        {a == b ? "Equal Number" : "Not Equal"}
        <h1>
          Wel come to {name} your age is {c}
        </h1>

        <Navbar menu={menus}></Navbar>
      </>
    );
}


  


export default Header ;