import React from "react"
import ReactDOM from "react-dom/client"
import "./style.css"

import one from "./perfume1/images/images1.jpg" 
import two from "./perfume1/images/image2.png" 
import three from "./perfume1/images/image.png" 
   

const root =ReactDOM.createRoot(document.getElementById("root"))

//creating navbarcom
function Navbar(){
  return(<nav>
    <h1>Perfumy</h1>
    <ul>
      <li>Home |</li>
      <li>Products |</li>
      <li>About |</li>
      <li>Contact |</li>
    </ul>
    </nav>)
  
}
// creating searchbar component
function Search(){
  return(<div className="searchbar">
    <input type="text" placeholder="Search"></input>
  </div>)

}

//creating product component 
function Product(){
  return(<>
  <div className="products">
  <div className="box">
    <img src={one} alt="venila caramel"></img>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis illo quis aspernatur ipsum et, nobis, facilis eos voluptate deleniti ut repellendus odio a quo officia commodi ad! Neque, necessitatibus commodi?

    </p>
    </div>
      <div className="box">
     <img src={two} alt="Blue ocean"></img>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis illo quis aspernatur ipsum et, nobis, facilis eos voluptate deleniti ut repellendus odio a quo officia commodi ad! Neque, necessitatibus commodi?
      
    </p>
    </div>
      <div className="box">
      <img src={three} alt="venila rish"></img>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis illo quis aspernatur ipsum et, nobis, facilis eos voluptate deleniti ut repellendus odio a quo officia commodi ad! Neque, necessitatibus commodi?
      
    </p>

  </div>
  </div></>)
}

//creating about section 
function About(){
  return(<><div className="about">
    <h2>About Us</h2>
    <p>Welcome to Perfumy, your one-stop shop for all things fragrance!</p>
  </div></>)
}

//creating footer section
function Footer(){
  return(<footer><div className="contact">
    <h1>Contact Us</h1>
    <p>Email: info@perfumy.com</p>
    <p>Phone: +1 (123) 456-7890</p>
    <p>© 2024 Perfumy. All rights reserved.</p>
  </div></footer>)
}

root.render(<div>
  <Navbar></Navbar>
  <Search></Search>
  <Product></Product>
  <About></About>
  <Footer></Footer>
</div>
)
