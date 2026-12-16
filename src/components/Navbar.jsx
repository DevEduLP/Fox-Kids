import logo from "../assets/logo-fox_kids.png";
import '../styles/landing.css'

function Navbar() {
  return (
    <nav id="navbar">
      <div className="logo">
        <img src={logo} alt="Logo Fox Kids" />
      </div>

      <div className="links">
        <a href="#">Início</a>
        <a href="#">Ensino</a>
        <a href="#">Depoimentos</a>
        <a href="#">Contato</a>
        <button className="btn-header">
            Matricule-se Já
        </button>
      </div>
    </nav>
  );
}

export default Navbar;