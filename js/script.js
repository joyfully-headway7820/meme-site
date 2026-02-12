import { MEMES, getImagePath } from "./constants.js";

const randomFiveMemes = () => {
  const memes = [...MEMES].sort(() => Math.random() - 0.5);
  return memes.slice(0, 5);
};

const memesList = document.getElementById("memes-list");
if (memesList) {
  randomFiveMemes().forEach((meme) => {
    const memeItem = document.createElement("li");
    memeItem.classList.add("meme-item");
    memeItem.innerHTML = `
      <div class="main__list__card">
        <img src="${getImagePath(meme.image)}" alt="${meme.title}" width="200" height="200" class="main__list__card__image">
        <h3 class="main__list__card__title">${meme.title}</h3>
        <p class="main__list__card__description">${meme.description}</p>
      </div>
    `;
    memesList.appendChild(memeItem);
  });
}
