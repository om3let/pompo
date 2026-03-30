const imagens = [
    './img/img1.jpg',
    './img/img2.webp',
    './img/img3.webp',
    './img/img4.png',
    './img/img5.webp',
    './img/img6.png'
]

const slides = document.getElementById('slides');

const dotsContainer = document.getElementById('dots');

let currentIndex = 0;

// ShowSlide
imagens.forEach((src, index) => {
    
    const divSlide = document.createElement('div');
    divSlide.classList.add('slide');

    const img = document.createElement('img');
    img.src = src;

    divSlide.appendChild(img)
    slides.appendChild(divSlide)

    const dot = document.createElement('span')
    dot.classList.add('dot');

    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);

});

// Dots slide

const dots = document.querySelectorAll('.dot');

function updateSlider(){
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

function goToSlide(index){
    currentIndex = index;
    updateSlider();
}

// Move o slideshow através dos botões direito e esquerdo

//next
function nextSlide(){
    currentIndex = (currentIndex + 1) % imagens.length;
    updateSlider();
}
//prev
function prevSlide(){
    currentIndex = (currentIndex - 1 + imagens.length) % imagens.length;
    updateSlider();
}
//eventos
const next = document.querySelector('.next')
next.addEventListener('click', nextSlide)

const prev = document.querySelector('.prev')
prev.addEventListener('click', prevSlide)

// AutoPlay

setInterval(nextSlide, 4000);

// Teclado
document.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowRight') nextSlide();
    if(e.key === 'ArrowLeft') Slide();
})
