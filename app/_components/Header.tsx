import Image from "next/image";
import React from "react";

function Header() {
  return (
    <div>
      {/* Logo x */}
      <div className="flex gap-2 items-center">
        <Image src="/logo.svg" alt="logo" width={35} height={35} />
        <h2>AI Website Generator</h2>
      </div>
      {/* Menu Options */}

      {/* Get Started Button */}
    </div>
  );
}

export default Header;
