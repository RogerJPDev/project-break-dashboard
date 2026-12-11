import { backgroundImages } from './data/backgroundImagesFiles.js';

let imagesNotUsed = backgroundImages;
let nextImage;

function selectBackgroundImage() {
   if (imagesNotUsed.length === 0) {
      imagesNotUsed = backgroundImages;
   }
   const imageNumber = Math.floor(Math.random() * imagesNotUsed.length);
   const imageBackground = imagesNotUsed[imageNumber];
   imagesNotUsed = imagesNotUsed.filter((image) => image !== imageBackground);
   return imageBackground;
}

function preLoadImage(imageUrl) {
   const upcomingImage = new Image();
   upcomingImage.src = imageUrl;
}

function changeBackgroundPicture() {
   document.body.style.backgroundImage = `url(${nextImage})`;
   nextImage = selectBackgroundImage();
   preLoadImage(nextImage);
}

export function initRandomImage() {
   nextImage = selectBackgroundImage();
   changeBackgroundPicture();
   setInterval(changeBackgroundPicture, 15000);
}

