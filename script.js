const projects = [
  {
    title: "Landing Page — LR Studio Car",
    category: "Landing Page",
    description: "Apresentação de uma empresa ou negócio, com informações, serviços e formas de contato.",
    image: "imagens/LR.png",
    link: "https://arthur-soares-ramos.github.io/LR-Studio-Car/",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    title: "Site de Gerência - Padaria Saboreal",
    category: "Site para a Gerência",
    description: "Página criada para a Gerência da empesa, onde possui sistema de abrir e fechar caixa, além de um fluxo de caixa e cadastro de produtos.",
    image: "imagens/Saboreal.png",
    link: "https://github.com/lucasfbsdev8/Saboreal---Fluxo-de-Caixa",
    tags: ["HTML", "CSS", "JavaScript", "Python", "SQL"]
  },
  {
    title: "Meu Portfólio",
    category: "Portfólio",
    description: "Com os conhecimentos adquiridos, criei este portfólio para exibir meus projetos",
    image: "imagens/Portfolio.png",
    link: "https://arthur-soares-ramos.github.io/portfolio_ArthurRamos",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  
  {
    title: "Currículo em Python",
    category: "Currículo",
    description: "Durante o 2º período do curso de Sistemas de Informação, desenvolvi esse currículo automatizado em Python. Onde, ao escrever as informações, gera-se automaticamente o currículo",
    image: "imagens/Curriculo.png",
    link: "https://github.com/ArthurSoares08/Curriculo.Python",
    tags: ["Python"]
  },
  {
    title: "Calculadora em Python",
    category: "Calculadora",
    description: "Estudando um pouco mais sobre Python, criei essa calculadora inspirada na calculadora do Windons",
    image: "imagens/Calculadora.png",
    link: "https://github.com/Arthur-Soares-Ramos/Calculadora",
    tags: ["Python"]
  },
];

const grid = document.getElementById("projectGrid");
const selectedProjects = projects.slice(0, 10);

grid.innerHTML = selectedProjects.map((project, index) => {
  const imageMarkup = project.image
    ? `<img src="${project.image}" alt="Prévia do ${project.title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
    : "";
  const placeholderDisplay = project.image ? "none" : "flex";
  const safeLink = project.link && project.link !== "#" ? project.link : null;
  const linkMarkup = safeLink
    ? `<a class="project-link" href="${safeLink}" target="_blank" rel="noopener noreferrer">Ver projeto ↗</a>`
    : `<span class="project-link">Adicione o link ↗</span>`;

  return `
    <article class="project-card">
      <div class="project-preview">
        ${imageMarkup}
        <div class="preview-placeholder" style="display:${placeholderDisplay}">
          <span>Projeto ${String(index + 1).padStart(2, "0")}</span>
          <small>PRÉ-VISUALIZAÇÃO DO SITE</small>
        </div>
      </div>
      <div class="project-info">
        <span class="project-type">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-bottom">
          <div class="tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
          ${linkMarkup}
        </div>
      </div>
    </article>
  `;
}).join("");

document.getElementById("year").textContent = new Date().getFullYear();

// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));
