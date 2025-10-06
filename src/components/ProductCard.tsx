import type { Product } from "../types";



export function ProductCard(product : Product){
    return  <div className="p-6 border border-slate-400 rounded-lg">
                <h2>{product.name}</h2>
                <img src={product.imageUrl} alt= {product.name} />
            </div>
}