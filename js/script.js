// galeria de imagens antigas 

const galeriaAntiga = [
"imagem/antigas/img1.png",
"imagem/antigas/img2.png",
"imagem/antigas/img3.png",
"imagem/antigas/img4.png", 
"imagem/antigas/img5.png",
];

const galeriaHistorica = document.querySelector(".gallery-grid-historica");

if (galeriaHistorica) {
galeriaAntiga.forEach((antiga,index) => { 
    galeriaHistorica.innerHTML += `  
    
    <figure class="gallery-card gallery-card-${index + 1}">
            <button class="gallery-photo gallery-image-button" type="button" data-lightbox-image="${antiga}" data-lightbox-alt="Igreja histórica em luz dourada" aria-label="Ampliar imagem: Igreja histórica em luz dourada">
            <img src="${antiga}" alt="Igreja histórica em luz dourada">
            </button>
            <figcaption><span>Templo e comunidade</span><strong>A Igreja Matriz</strong><b aria-hidden="true">↗</b></figcaption>
          </figure>

          `;
});
}
// galeria de imagens configuração 

const galeria = [
  
   
   
     
   "imagem/imagem5.jpg",  
   "imagem/imagem6.jpeg",
   "imagem/imagem7.jpeg",  
   "imagem/imagem8.jpeg", 
   "imagem/imagem9.jpeg",


]


const galleryGrid = document.querySelector(".gallery-grid-atual");

if (galleryGrid) {
galeria.forEach((imagem,index) => { 
    galleryGrid.innerHTML += `  
    
    <figure class="gallery-card gallery-card-${index + 1}">
            <button class="gallery-photo gallery-image-button" type="button" data-lightbox-image="${imagem}" data-lightbox-alt="Igreja histórica em luz dourada" aria-label="Ampliar imagem: Igreja histórica em luz dourada">
            <img src="${imagem}" alt="Igreja histórica em luz dourada">
            </button>
            <figcaption><span>Templo e comunidade</span><strong>A Igreja Matriz</strong><b aria-hidden="true">↗</b></figcaption>
          </figure>

          `;
});
}




// zoom das imagens configuração

const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');

if (lightbox && lightboxImage) {
  document.querySelectorAll('[data-lightbox-image]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      lightboxImage.src = trigger.dataset.lightboxImage;
      lightboxImage.alt = trigger.dataset.lightboxAlt || '';
      lightbox.showModal();
    });
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}

const data = new Date();
const year = data.getFullYear();
const footerData = document.querySelector('.footer-note');
if (footerData) {
    footerData.textContent = `© ${year} Irmandade do Santíssimo Sacramento. Todos os direitos reservados.`;
}