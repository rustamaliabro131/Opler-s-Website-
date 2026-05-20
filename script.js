const html = document.documentElement;
const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");
const scrollContainer = document.querySelector('.container');

const frameCount = 232;
const currentFrame = index => (
  `./assets/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
);

const preloadImages = () => {
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
  }
};

const img = new Image();
img.src = currentFrame(1);

img.onload = function() {
    canvas.width = img.width;
    canvas.height = img.height;
    context.drawImage(img, 0, 0);
}

const updateImage = index => {
  img.src = currentFrame(index);
  context.drawImage(img, 0, 0);
}

const contentEl = document.querySelector('.content');
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {  
  const scrollTop = html.scrollTop;
  const maxScrollTop = scrollContainer.offsetHeight - window.innerHeight;
  
  if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.classList.add('hidden-nav');
  } else {
      navbar.classList.remove('hidden-nav');
  }
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

  if (scrollTop > 50) {
      navbar.classList.add('scrolled');
  } else {
      navbar.classList.remove('scrolled');
  }

  const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScrollTop));
  
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(scrollFraction * frameCount)
  );
  
  // Fade out text over the first 30% of the scroll animation section
  const fadeEnd = 0.3;
  let opacity = 1;
  if (scrollFraction <= fadeEnd) {
    opacity = 1 - (scrollFraction / fadeEnd);
  } else {
    opacity = 0;
  }
  contentEl.style.opacity = opacity;
  
  requestAnimationFrame(() => updateImage(frameIndex + 1));
});

preloadImages();
