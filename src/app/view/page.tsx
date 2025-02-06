import React from "react";
import Footer from "../components/Footer";
import ProductCarousel from "../components/ProductCarousel/ProductCarousel";
import Cart from "../components/Cart/Cart";

function Page() {
  return (
    <div>
      <header className="flex justify-end p-4">
        <Cart></Cart>
      </header>{" "}
      <Footer></Footer>
      <ProductCarousel></ProductCarousel>
    </div>
  );
}

export default Page;
