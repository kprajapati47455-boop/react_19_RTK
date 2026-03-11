import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Addtocart=()=>{
    const cardselector=useSelector((state)=>state.cart.item)
    console.log(cardselector.length);
    return(
 
 



  <div className="cart">
    
      <Link to='/cart'>
      🛒 Cart <span className="count">{cardselector.length?cardselector.length:0}</span>
      </Link> 
    
    
  </div>


 
    )
}
export default Addtocart;