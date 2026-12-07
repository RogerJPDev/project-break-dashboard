import { backgroundImages } from './data/backgroundImagesFiles.js';

let imagesNotUsed = backgroundImages;

function changeBackgroundPicture() {
   const imageNumber = Math.floor(Math.random() * imagesNotUsed.length);
   const imageBackground = imagesNotUsed[imageNumber];
   document.body.style.backgroundImage = `url(${imageBackground})`;

   imagesNotUsed = imagesNotUsed.filter((image) => image !== imageBackground);
   console.log(imagesNotUsed.length);
}

export function initRandomImage() {
   changeBackgroundPicture();
   setInterval(changeBackgroundPicture, 1000);
}

