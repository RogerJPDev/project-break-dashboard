import { backgroundImages } from './data/backgroundImagesFiles.js';

let imagesNotUsed = backgroundImages;
let nextImage;
let frameOne;
let frameTwo;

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

   frameOne = document.createElement('div');
   frameOne.classList.add('backgroundLayer');

   frameTwo = document.createElement('div');
   frameTwo.classList.add('backgroundLayer');

   body.appendChild(frameOne);
   body.appendChild(frameTwo);

   nextImage = selectBackgroundImage();
   changeBackgroundPicture();
   setInterval(changeBackgroundPicture, 15000);
}

