import { Link } from "react-router-dom"
import Addtocart from "./addtocart"
 

const Header = () => {
    return (

    <div>
 <header className="header">
            <div className="logo">MyShop</div>

            <nav className="nav">
                <ul>
                    <li><Link to='/'>Our Product</Link></li>

                </ul>
            </nav>
            
            <Addtocart />

        </header> 
         

    </div>

       

    )
}
export default Header
