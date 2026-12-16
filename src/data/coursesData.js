import kidBooks from "../assets/kid_books.png";
import teenLaptop from "../assets/teen_laptop.png";
import mentorLaptop from "../assets/mentor-laptop.png";

export const coursesData = [
  {
    id: 1,
    age: "4 a 7 anos",
    title: "Pequenos Exploradores",
    description:
      "Introdução lúdica à lógica, resolução de problemas e criatividade digital com atividades interativas.",
    image: kidBooks,
    shapeColor: "card-shape--green",
    badgeColor: "badge--green",
  },
  {
    id: 2,
    age: "8 a 11 anos",
    title: "Criadores de Jogos",
    description:
      "Desenvolvimento de jogos, histórias animadas e projetos reais enquanto aprendem programação por blocos e código.",
    image: teenLaptop,
    shapeColor: "card-shape--orange",
    badgeColor: "badge--orange",
  },
  {
    id: 3,
    age: "12 a 15 anos",
    title: "Jovens Devs & Mentoria",
    description:
      "Criação de sites e aplicações modernas com acompanhamento próximo de mentores especialistas.",
    image: mentorLaptop,
    shapeColor: "card-shape--yellow",
    badgeColor: "badge--yellow",
  },
];