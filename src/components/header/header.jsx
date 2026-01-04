import React from "react";
import Nav from "../nav/nav";
import headerImg from "../../assets/header.png"

function Header() {
  return (
    <>
      <Nav />

      <div>
        <div className="relative w-full max-w-md overflow-hidden rounded-lg">
          {/* Rasm */}
          <img
            src={headerImg}
            alt="News"
            className="w-full h-60 object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Matn */}
          <div className="absolute bottom-0 p-4">
            <h3 className="text-white text-sm font-semibold leading-snug">
              Ekologik farmon: qurilishlar va korxonalar ustidan qat’iy nazorat,
              sun’iy ko‘llar, transport harakatidagi cheklovlar
            </h3>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
