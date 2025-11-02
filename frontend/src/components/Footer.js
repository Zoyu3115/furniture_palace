// src/components/Footer.js
import React from "react";

export default function Footer(){
  return (
    <footer className="bg-light text-center py-3 mt-5">
      © {new Date().getFullYear()} Furniture Palace. All Rights Reserved.
    </footer>
  );
}
