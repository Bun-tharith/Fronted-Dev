'use client';

import { use} from "react";
import { ProductResponseType } from "@/lib/product-type";
import { ProductCardComponent } from "./ProductCard";
import Link from "next/link";

export default function ProductCardListComponent({
    // ============Use hook or React's API for fetching data =================
product
}:{
product:Promise<ProductResponseType[]>
}){
    const products = use(product)
    return (
        <section className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 p-8 mx-auto">
            {products.map(({ images, title, description, price, id ,category }) => (
                <Link key={id} href={`/product/${id}`} className="block transition-opacity hover:opacity-80">
                    <ProductCardComponent
                        category={category}
                        id={id}
                        images={images}
                        title={title}
                        description={description}
                        price={price}
                    />
                </Link>
            ))}
        </section>
    );

}

    