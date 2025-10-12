import type { Product } from "../types";
import { useContext } from "react"
import { CartContext } from "../contexts/CartContext";


export function ProductCard(product : Product){
   
   const cartContext = useContext(CartContext);
        if (cartContext === undefined){
            throw new Error ('No hay contexto');
        }

        const { addToCart} = cartContext;

        function handleAddButton(product : Product){
            addToCart(product);
        }

   return  <div className="p-6 border border-slate-400 rounded-lg">
                <h2>{product.name}</h2>
                <img src={product.imageUrl} alt= {product.name} />
                {product.onSale && <p className="text-rose-200 font font-extrabold text-lg">Remate</p>}

                {product.salePrice ? (
                    <p className="text-rose-300 text-xl font-extrabold">{product.salePrice}</p>
                ) : (

                    <p className ="text-green-300 text-xl font-extrabold"> (product.price)</p>
                )
            
            }
            <hr />

            <button onClick={() =>handleAddButton(product)} className="px-10 py-4 text-xl font-semibold text-center" >Agregar</button>
            </div>
}