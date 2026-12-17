import { useState } from "react";
import logo from "../assets/logo-fox_kids.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar">
      <div className="logo">
        <img src={logo} alt="Logo Fox Kids" />
      </div>

      {}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir ou fechar menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Links + botão Matricule-se Já */}
      <div className={`links ${menuOpen ? "open" : ""}`}>
        <a href="#navbar" onClick={closeMenu}>
          Início
        </a>
        <a href="#ensino" onClick={closeMenu}>
          Ensino
        </a>
        <a href="#depoimentos" onClick={closeMenu}>
          Depoimentos
        </a>
        <a href="#contato" onClick={closeMenu}>
          Contato
        </a>
        <button className="btn-header" onClick={closeMenu}>
          Matricule-se Já
        </button>
      </div>
    </nav>
  );
}

export default Navbar;