export const MEMES = [
  {
    title: "картинка со звуком",
    description: "мне скоро 22, а я верстаю сайт про мемы",
    image: "xp.JPG",
  },
  {
    title: "Вы как будто в первый раз живёте.",
    description: "честное слово",
    image: "buddah.jpg",
  },
  {
    title: "Работай мой родненький",
    description: "курсорчик",
    image: "chatgpt.jpg",
  },
  {
    title: "чувак",
    description: "это чувашия...",
    image: "chuvak.jpg",
  },
  {
    title: "котики",
    description: "они русские...",
    image: "kittens.jpg",
  },
  {
    title: "лакальная сеть",
    description: "я тоже хочу такую",
    image: "local.jpg",
  },
  {
    title: "всё будет хорошо, но это будет сложно",
    description: "кому-то, возможно, это кажется смешным, но не мне",
    image: "notfunny.jpg",
  },
  {
    title: "он хотел понтануться",
    description: "но он не знал, что это будет так сложно",
    image: "pont.jpg",
  },
];

export const getImagePath = (imageName) => {
  const isInPages = window.location.pathname.includes("pages");
  return isInPages ? `../img/${imageName}` : `img/${imageName}`;
};
