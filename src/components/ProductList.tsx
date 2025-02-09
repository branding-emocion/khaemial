"use client";
import { useState, useEffect } from "react";
import { ProductCart } from "@/types/productCart";
import ProductCard from "./ProductCard";

function ProductList() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("/products.json")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      });
    console.log(products);
  }, []);
  return (
    <div>
      ProductList
      <div className="grid grid-cols-3 w-[80%] mx-auto gap-4 p-4">
        {products.map((product: ProductCart) => {
          return <ProductCard key={product.id} product={product} />;
        })}
      </div>
    </div>
  );
}

export default ProductList;
