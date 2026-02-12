import { MEMES, getImagePath } from "./constants.js";

const memesGallery = document.getElementById("memes-gallery");
if (memesGallery) {
  MEMES.forEach((meme) => {
    let likesCount = Math.floor(Math.random() * 100);
    const figure = document.createElement("figure");
    figure.classList.add("gallery__figure");
    figure.innerHTML = `
      <div class="gallery__image-wrapper">
        <img src="${getImagePath(meme.image)}" alt="${meme.title}" width="250" height="250" class="gallery__image">
      </div>
      <figcaption class="gallery__figcaption">${meme.title}</figcaption>
      <p class="gallery__description">${meme.description}</p>
      <p class="gallery__likes">Лайков: <span class="gallery__likes-count">${likesCount}</span></p>
      <button class="gallery__like-btn" type="button">❤</button>
    `;
    const likeBtn = figure.querySelector(".gallery__like-btn");
    const likesCountEl = figure.querySelector(".gallery__likes-count");
    likeBtn.addEventListener("click", () => {
      likesCount += 1;
      likesCountEl.textContent = likesCount;
    });
    memesGallery.appendChild(figure);
  });
}
