import { useDispatch, useSelector } from "react-redux"
import { addItem } from "./redux/slice"
import { removeItem } from "./redux/slice"
import { useEffect } from "react"
import { fetchproducts } from "./redux/productslice"

const Productcart = () => {

    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchproducts())
    }, [dispatch])
    const selector=useSelector((state)=>state.products.items)


    console.log(selector)

     const cardselector=useSelector((state)=>state.cart.item)
    console.log(cardselector.length);
    return (
        <div className="grid">
           {
            selector.length && selector.map((item)=>(
                <div className="product-card" key={item.id}>
                    <img src={item.thumbnail} alt="" />
                    <div className="content">
                        <div className="title">{item.title}</div>
                        <div className="price">{item.price}</div>
                        <div className="rating">{item.rating}</div>

                        {

                            cardselector.find((cartitem)=>cartitem.id===item.id)?
                             <button onClick={()=>dispatch(removeItem(item))}  className="btn btn-remove-cart ">Remove from cart</button>:
                              <button onClick={()=>dispatch(addItem(item))} className="btn">Add to cart</button>
                        }
                     </div>
                </div>
            ))
           }
        </div >
    )
}
export default Productcart