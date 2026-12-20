"use client";

import { use } from "react";
import Link from "next/link";
import { cn } from "cn";
import { ProductResponseType } from "@/lib/product-type";
import { ProductCardComponent } from "../ProductCard";

export const ProductCategoryComponent = ({
    recommend,
}: {
    recommend: Promise<ProductResponseType[]>;
}) => {
    const products = use(recommend);

    if (!Array.isArray(products)) {
        console.error("Expected an array, got:", products);
        return null;
    }
    return (
        <section className={cn("py-16")}>
            <div className="container">
                <h2 className="mb-8 text-2xl font-bold">You may also like</h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/product/${product.id}`}
                            className="block"
                        >
                            <ProductCardComponent {...product} />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};