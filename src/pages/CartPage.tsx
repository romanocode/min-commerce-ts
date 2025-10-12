import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";


export function CartPage () {
    const cartContext = useContext(CartContext);
        if (cartContext === undefined){
            throw new Error ('No hay contexto');
        }

        const { cart} = cartContext;
    return (

    <div>
                 <h1 className='text-5xl'>Min Commerce</h1>
                  <h2 className='text-3xl'>Productos</h2> 
                  <hr />
                  <ul>
                    {cart && cart.map ((cartItem, index) =>(
                        <li key={index}>
                            {cartItem.product.name} x {cartItem.quantity}

                        </li>
                    ))}
                  </ul>
    </div>
    )
}