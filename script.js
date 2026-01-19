



const images = [
    './public/image 11.jpg',
    './public/image 01.jpg',
    './public/IMAGE2.webp',
    './public/IMAGE4.webp',
    './public/IMAGE3.webp',
];

let index = 0;
const slider = document.getElementById('bg-slider');

function nextImage() {
    // 1. Agli image ka path set karein
    const nextImg = `url('${images[index]}')`;

    // 2. Slider ki image badlein
    slider.style.backgroundImage = nextImg;

    // 3. FIX: Body ki image ko background mein update karein 
    // taaki jab loop khatam ho ya agli image aaye to peeche gap na dikhe
    setTimeout(() => {
        document.body.style.backgroundImage = nextImg;
    }, 1000); // Transition ke khatam hone par peeche wali image update karein

    index++;
    if (index >= images.length) {
        index = 0;
    }
}

// Start karein
nextImage();

// 3.5 seconds ka wait taaki image araam se dikhe
setInterval(nextImage, 3000);

