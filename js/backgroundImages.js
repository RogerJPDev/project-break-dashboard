import { backgroundImages } from './data/backgroundImagesFiles.js';

let imagesNotUsed = backgroundImages;
let nextImage;
let frameOne;
let frameTwo;
let frontFrame = null;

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
   const hiddenFrame = frontFrame === frameOne ? frameTwo : frameOne;

   hiddenFrame.style.backgroundImage = `url(${nextImage})`;
   hiddenFrame.classList.add('frontLayer');

   if (frontFrame) {
      frontFrame.classList.remove('frontLayer');
   }

   frontFrame = hiddenFrame;

   nextImage = selectBackgroundImage();
   preLoadImage(nextImage);
}

export function initRandomImage() {

   frameOne = document.createElement('div');
   frameOne.classList.add('backgroundLayer');

   frameTwo = document.createElement('div');
   frameTwo.classList.add('backgroundLayer');

   document.body.appendChild(frameOne);
   document.body.appendChild(frameTwo);

   nextImage = selectBackgroundImage();
   changeBackgroundPicture();
   setInterval(changeBackgroundPicture, 15000);
}

