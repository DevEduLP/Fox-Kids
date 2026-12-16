function CourseCard({ age, title, description, image, shapeColor, badgeColor }) {
  return (
    <article className="course-card">
      <div className={`course-card__media ${shapeColor}`}>
        <img src={image} alt={title} className="course-card__img" />
      </div>

      <div className="course-card__body">
        <span className={`course-card__badge ${badgeColor}`}>{age}</span>
        <h3 className="course-card__title">{title}</h3>
        <p className="course-card__description">{description}</p>
        <button className="course-card__btn">Conhecer Trilha</button>
      </div>
    </article>
  );
}

export default CourseCard;