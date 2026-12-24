
const galerias = {
  pinturas: {
    prefixo: "pintura",
    obras: [
      ["Te amo até essas flores morrerem", '<i>Acrílica sobre tela 15x7cm, 2024</i>'],
      ["Raposa", "<i>Acrílica sobre tela 10x10cm, 2026</i>"],
      ["Boiadeiro", "<i>Acrílica sobre tela 40x30cm, 2025</i>"],
      ["Selvagem", "<i>Acrílica sobre tela 60x50cm, 2025</i>"],
      ["Noite Chuvosa", "<i>Acrílica sobre tela 15x7cm, 2025</i>"],
      ["Arte com Latidos", "<i>Acrílica sobre tela 30x20cm, 2026</i>"],
      ["Caravela", "<i>Acrílica sobre tela 50x40cm, 2025</i>"],
    ],
  },
  grafite: {
    prefixo: "grafite",
    obras: [
      ["Jesus Cristo", "Estudo de luz e sombra."],
      ["Bigodes", "Estudo de retrato."],
      ["Cavalo", "Estudo de anatomia e textura."],
      ["Ellie — The Last of Us", "Estudo de expressão e sombra."],
      ["Aristóteles", "Estudo de volume e traço."],
      ["Justiça", "Estudo de alto contraste."],
      ["Crânio", "Estudo de cor e degradê."],
      ["Morango com Chocolate", "Estudo de brilho e textura."],
    ],
  },
  ceramica: {
    prefixo: "ceramica",
    obras: [
      ["Peça 1", "Stranger Things: Demogorgon, 2026"],
      ["Peça 2", "Monstrinho em Lata, 2026"],
      ["Peça 3", "Deathtrap Dungeon, 2026"],
    ],
  },
};

function marcarFalta(img) {
  const trocar = () => {
    img.classList.add("falta");
    img.alt = "Coloque a imagem: " + img.getAttribute("src");
  };
  img.addEventListener("error", trocar);
  if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) trocar();
}
document.querySelectorAll("img").forEach(marcarFalta);

const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".carrossel").forEach((el) => {
  const categoria = el.dataset.categoria;
  const { prefixo, obras } = galerias[categoria];
  const caminho = (i, extensao = "png") => `assets/img/artes/${categoria}/${prefixo}${i + 1}.${extensao}`;
  function carregarImagem(img, i) {
    img.dataset.formato = "png";
    img.src = caminho(i);
    img.onerror = () => {
      if (img.dataset.formato === "png") {
        img.dataset.formato = "jpeg";
        img.src = caminho(i, "jpeg");
      } else {
        marcarFalta(img);
      }
    };
  }

  el.innerHTML = `
    <div class="palco"><figure>
      <div class="moldura"><img alt=""></div>
      <figcaption aria-live="off"><strong></strong><span></span></figcaption>
    </figure></div>
    <div class="controles">
      <button type="button" aria-label="Imagem anterior">‹</button>
      <span class="contador"></span>
      <button type="button" aria-label="Próxima imagem">›</button>
    </div>
    <div class="miniaturas"></div>`;

  const moldura = el.querySelector(".moldura");
  const [anterior, proxima] = el.querySelectorAll(".controles button");
  let atual = 0;

  const miniaturas = obras.map(([titulo], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", titulo);
    b.innerHTML = `<img alt="">`;
    carregarImagem(b.firstChild, i);
    b.onclick = () => mostrar(i);
    el.querySelector(".miniaturas").append(b);
    return b;
  });

  function mostrar(i) {
    atual = (i + obras.length) % obras.length;
    const [titulo, legenda] = obras[atual];
    const img = document.createElement("img");
    img.alt = titulo;
    carregarImagem(img, atual);
    moldura.replaceChildren(img);
    el.querySelector("strong").textContent = titulo;
    el.querySelector("figcaption span").innerHTML = legenda;
    el.querySelector(".contador").textContent = `${atual + 1} de ${obras.length}`;
    miniaturas.forEach((m, n) => m.setAttribute("aria-current", n === atual));
  }

  anterior.onclick = () => mostrar(atual - 1);
  proxima.onclick = () => mostrar(atual + 1);

  if (!semMovimento) {
    setInterval(() => {
      if (!el.matches(":hover, :focus-within")) mostrar(atual + 1);
    }, 6000);
  }
  mostrar(0);
});
