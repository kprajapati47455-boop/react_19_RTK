import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { allclearItem, removeItem } from "./redux/slice";
import { useNavigate } from "react-router-dom";

export default function Cartlist() {

    const dispatch = useDispatch()
    const navigate=useNavigate()

    const cartselector = useSelector((state) => state.cart.item)
    console.log(cartselector);
    const [cartitems, setcartitems] = useState(cartselector);

    useEffect(() => {
        setcartitems(cartselector)
    },[])

    const managequantity = (id, q) => {
        let quantity = parseInt(q) > 1 ? parseInt(q) : 1



        const carttempitem = cartitems.map((item) => {
            return item.id == id ?
                { ...item, quantity } : item
        })
        setcartitems(carttempitem);


    }
    const handleplaceorder=()=>{
        localStorage.clear();
        dispatch(allclearItem());
        alert("Order Placed")
        navigate("/")

    }
    return (
        <div className="cart-container">

            <div className="card-header">
                <h2>yaur cart items</h2>
                <span>{cartitems.length}items</span>
            </div>
            {
                cartitems.length > 0 ? cartitems.map((item) => (
                    <div key={item.id} className="cart-item">
                        <div className="item-info">
                            <img src={item.thumbnail} alt="" />
                            <div className="item-detail">
                                <h4>{item.title}</h4>
                                <p>{item.brand}</p>
                            </div>
                        </div>
                        <div className="item-action">
                            <div style={{ display: 'flex' }}>
                                <input value={item.quantity ? item.quantity : 1} onChange={(event) => managequantity(item.id, event.target.value)} style={{ margin: "15px" }} type="number" placeholder="Enter quantity" />
                                <div>
                                    <span className="price">$ {(item.quantity ? item.price * item.quantity : item.price).toFixed(2)}</span>
                                    <button onClick={() => dispatch(removeItem(item))} className="btn">Remove</button>

                                </div>
                            </div>
                        </div>



                    </div>
                )) : null
            }
            <div className="cart-footer">
                total: ${cartitems.reduce((sum, item) => item.quantity ? sum + item.price * item.quantity : sum + item.price, 0).toFixed(2)}
            </div>
            <button className="btn" onClick={handleplaceorder}>Place order</button>

        </div>


    )
}