import kidGraduation from "../assets/kid_graduation.png";
import avatarOne from "../assets/avatar1.png";
import avatarSnd from "../assets/avatar2.png";
import avatarTrd from "../assets/avatar3.png";

import "../styles/landing.css";

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="highlight-orange">MERGULHE</span> NA GRANDEZA DO{" "}
          <span className="highlight-green">APRENDIZADO</span>
        </h1>

        <p className="hero-subtitle">
          Plataforma educacional online para habilidades digitais onde alunos de 4
          a 15 anos realizam seus sonhos criando projetos reais.
        </p>

        <button className="btn-hero">Saiba Mais</button>

        <div className="avatares">
          <div className="circle-green">
            <img src={avatarOne} alt="Avatar" />
          </div>
          <div className="circle-yellow">
            <img src={avatarSnd} alt="Avatar" />
          </div>
          <div className="circle-blue">
            <img src={avatarTrd} alt="Avatar" />
          </div>
          <p className="subtitle-avatar">+ 10.000 Alunos Formados. <span className="highlight-orange">Fox </span> 
          <span className="highlight-green">Kids</span> Transforma Vidas</p>
        </div>
      </div>

      <div className="hero-image-wrapper">
        <div className="hero-shape">
          <img src={kidGraduation} alt="Aluno com chapéu de formatura" />
        </div>
      </div>
    </div>
  );
}

export default Hero;