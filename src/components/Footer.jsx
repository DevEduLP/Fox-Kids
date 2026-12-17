import logo from '../assets/logo-fox_kids.png';

function Footer() {
    return (
        <footer id="contato" className="footer">
            <div className="footer-content">
                <div className="footer-brand">
                    <img src={logo} alt="Logo Fox Kids" className="footer-logo"/>
                    <p>Transformando crianças e jovens em profissionais da tecnologia com projetos reais.</p>
                </div>

                <div className="footer-nav">
                    <h4>Navegação</h4>
                    <a href="#navbar">Início</a>
                    <a href="#ensino">Ensino</a>
                    <a href="#depoimentos">Depoimentos</a>
                </div>

                <div className="footer-contact">
                    <h4>Contato</h4>
                    <p>contato@foxkids.com.br</p>
                    <p>Atendimento online para todo o Brasil</p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2026 Fox Kids. Projeto desenvolvido por Eduardo Livi para portfólio</p>
            </div>
        </footer>
    )
}

export default Footer;