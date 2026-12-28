// Número do cliente só com dígitos: 55 + DDD + telefone. Ex.: "5511900000000"
// Vazio (demonstração): o WhatsApp abre e pede para escolher um contato.
const WHATSAPP = "";

const linkWhatsApp = (mensagem) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

document.querySelectorAll("[data-whatsapp]").forEach((a) => {
  a.href = linkWhatsApp(a.dataset.whatsapp);
});

document.getElementById("formulario").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const d = new FormData(evento.target);
  const mensagem = `Olá! Meu nome é ${d.get("nome").trim()}. Gostaria de agendar uma consulta.\nMotivo: ${d.get("motivo")}\nMelhor período: ${d.get("periodo")}`;
  window.open(linkWhatsApp(mensagem), "_blank", "noopener");
});

// Desenha o dente-de-leão da abertura
(() => {
  const cx = 250, cy = 270, verde = "#173f35";
  const semente = (x, y, ang, comp) => {
    const px = x + Math.cos(ang) * comp, py = y + Math.sin(ang) * comp;
    let s = `<path d="M${x} ${y}L${px} ${py}" stroke="${verde}" stroke-width="1.6"/>`;
    for (let i = -3; i <= 3; i++) {
      const a = ang + i * 0.3;
      const fx = px + Math.cos(a) * 34, fy = py + Math.sin(a) * 34;
      s += `<path d="M${px} ${py}L${fx} ${fy}" stroke="#fff" stroke-width="2.4"/><circle cx="${fx}" cy="${fy}" r="2.6" fill="#fff"/>`;
    }
    return s + `<ellipse cx="${x}" cy="${y}" rx="7" ry="3" transform="rotate(${ang * 180 / Math.PI} ${x} ${y})" fill="${verde}"/>`;
  };
  let svg = `<path d="M${cx} ${cy}C262 400 236 500 262 640" stroke="#2c6654" stroke-width="9"/>`;
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    if (a > 5.2 && a < 6.1) continue; // espaço de onde as sementes saíram
    svg += semente(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34, a, i % 2 ? 150 : 98);
  }
  svg += `<circle cx="${cx}" cy="${cy}" r="36" fill="#f7c62f"/>`;
  [[395, 150, -0.9], [470, 235, -0.5], [455, 60, -1.1], [530, 120, -0.7]].forEach(([x, y, a], i) => {
    svg += `<g class="semente" style="animation-delay:${-i * 2.3}s;transform-origin:${x}px ${y}px">${semente(x, y, a, 52)}</g>`;
  });
  document.getElementById("flor").innerHTML = `<g fill="none" stroke-linecap="round">${svg}</g>`;
})();
