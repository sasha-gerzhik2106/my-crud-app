import { useState } from "react";
import Button from "./Button";
import BorderMenu from "../componets/BorderMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header>
      <Button onClick={toggleMenu} />
      {menuOpen && <BorderMenu />}
    </header>
  );
}