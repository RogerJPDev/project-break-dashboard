import { backgroundImages } from './data/backgroundImagesFiles.js';

let imagesNotUsed = backgroundImages;

function changeBackgroundPicture() {
   if (imagesNotUsed.length === 0){
      imagesNotUsed = backgroundImages
   }
   const imageNumber = Math.floor(Math.random() * imagesNotUsed.length);
   const imageBackground = imagesNotUsed[imageNumber];
   document.body.style.backgroundImage = `url(${imageBackground})`;

   imagesNotUsed = imagesNotUsed.filter((image) => image !== imageBackground);
}

export function initRandomImage() {
   changeBackgroundPicture();
   setInterval(changeBackgroundPicture, 15000);
}

