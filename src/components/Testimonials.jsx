import { testimonialsData } from '../data/testimonialsData';

function Testimonials() {
    return (
        <section id="depoimentos" className="testimonials-section">
            <div className="testimonials-header">
                <h2 className="testimonials-title">
                    O QUE OS <span className="highlight-orange">PAIS</span> ESTÃO {" "}
                    <span className="highlight-green">DIZENDO</span>
                </h2>
                <p className="testimonials-subtitle">
                    Histórias reais de famílias que acompanham a evolução dos filhos
                    na Fox Kids.
                </p>
            </div>

            <div className="testimonials-grid">
                {testimonialsData.map((item) => (
                    <article key={item.id} className="testimonial-card">
                        <div className="testimonial-rating">{item.rating}</div>

                        <p className="testimonial-text">"{item.text}"</p>

                        <div className="testimonial-author">
                            <div className={`testimonial-avatar ${item.bgColor}`}>
                                <img src={item.avatar} alt={item.name} />
                            </div>

                            <div className="testimonial-info">
                                <strong className="testimonial-name">{item.name}</strong>
                                <span className="testimonial-role">{item.role}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Testimonials;