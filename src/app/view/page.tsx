import React from "react";
import Footer from "../components/Footer";
import ProductCarousel from "../components/ProductCarousel/ProductCarousel";
import Cart from "../components/Cart/Cart";
import ProductList from "../components/ProductList";

function Page() {
  return (
    <div>
      <header className="flex justify-end p-4">
        <Cart></Cart>
      </header>{" "}
      <Footer></Footer>
      <ProductCarousel></ProductCarousel>
      <ProductList></ProductList>
    </div>
  );
}

export default Page;
