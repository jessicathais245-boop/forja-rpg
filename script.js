const player = document.getElementById("player");
const dialogo = document.getElementById("dialogo");

let x = 396;
let y = 606;

let moedas = 0;
let bauAberto = false;
let inventario = [];

const numeroWhatsApp = "5562998549701";

const zonas = [
  { nome:"NPC", x:356, y:526, msg:" Bem-vinda à Forja Geek! Explore o mapa e ache o baú com recompensas" },

  { nome:"Baú", x:56, y:54, tipo:"bau" },

  {
    nome:"Forja",
    x:260,
    y:230,
    tipo:"loja",
    produtos:[
      { nome:"Personagem personalizado", img:"produtos/forja-personagem.jpg", preco:70 },
      { nome:"Funko personalizado", img:"produtos/forja-funko.jpg", preco:150 },
      { nome:"Miniatura", img:"produtos/forja-miniatura.jpg", preco:30 }
    ]
  },

  {
    nome:"Canecas",
    x:556,
    y:230,
    tipo:"loja",
    produtos:[
      { nome:"Caneca Anime", img:"produtos/caneca-anime.jpg", preco:30 },
      { nome:"Caneca Idols", img:"produtos/caneca-bts.jpg", preco:30 }
    ]
  },

  {
    nome:"Comidas",
    x:404,
    y:230,
    tipo:"loja",
    produtos:[
      { nome:"Doces Geek", preco:0 },
      { nome:"Lamen", preco:0 },
      { nome:"Bebidas", preco:0 }
    ]
  },

  {
    nome:"Camisas",
    x:252,
    y:462,
    tipo:"loja",
    produtos:[
      { nome:"Camisa Anime", img:"produtos/camisa-anime.jpg", preco:60 },
      { nome:"Camisa Idols", img:"produtos/camisa-idols.jpg", preco:60 },
      { nome:"Camisa Personalizada", img:"produtos/camisa-personalizada.jpg", preco:75 }
    ]
  },

  {
    nome:"Chaveiros",
    x:404,
    y:462,
    tipo:"loja",
    produtos:[
      { nome:"Chaveiro Anime", img:"produtos/chaveiro-anime.jpg", preco:10 },
      { nome:"Chaveiro Personalizado", img:"produtos/chaveiro-personalizado.jpg", preco:15 },
      { nome:"Marca-páginas Geek", img:"produtos/marca-paginas.jpg", preco:15 }
    ]
  },

  {
    nome:"Ecobags",
    x:564,
    y:462,
    tipo:"loja",
    produtos:[
      { nome:"Ecobag Anime", img:"produtos/ecobag-anime.jpg", preco:30 },
      { nome:"Ecobag Idols", img:"produtos/ecobag-idols.jpg", preco:35 },
      { nome:"Ecobag Personalizada", img:"produtos/ecobag-personalizada.jpg", preco:40 }
    ]
  }
];

function atualizarMoedas(){
  const hud = document.getElementById("moedasHUD");
  if(hud){
    hud.innerText = "💰 " + moedas;
  }
}

function atualizarPlayer(){
  player.style.left = x + "px";
  player.style.top = y + "px";
}

function falar(texto){
  dialogo.innerText = texto;
  dialogo.style.display = "block";

  setTimeout(() => {
    dialogo.style.display = "none";
  }, 2500);
}

function detectarZona(){
  for(let zona of zonas){
    let dentroX = x > zona.x - 30 && x < zona.x + 30;
    let dentroY = y > zona.y - 30 && y < zona.y + 30;

    if(dentroX && dentroY){
      return zona;
    }
  }

  return null;
}

document.addEventListener("keydown", (e) => {
  const tecla = e.key.toLowerCase();

  if(tecla === "w" || e.key === "ArrowUp") y -= 8;
  if(tecla === "s" || e.key === "ArrowDown") y += 8;
  if(tecla === "a" || e.key === "ArrowLeft") x -= 8;
  if(tecla === "d" || e.key === "ArrowRight") x += 8;

  if(x < 0) x = 0;
  if(y < 0) y = 0;
  if(x > 930) x = 930;
  if(y > 630) y = 630;

  if(tecla === "e"){
    const zona = detectarZona();

    if(zona){
      if(zona.tipo === "loja"){
        abrirLoja(zona);
      }else if(zona.tipo === "bau"){
        abrirBau();
      }else{
        falar(zona.msg);
      }
    }else{
      falar("Nenhuma banca por perto.");
    }
  }

  if(tecla === "p"){
    falar("X: " + x + " | Y: " + y);
  }

  atualizarPlayer();
});

function abrirBau(){
  if(!bauAberto){
    moedas += 200;
    bauAberto = true;
    atualizarMoedas();
    falar("🎁 Você abriu o baú e ganhou +200 moedas!");
  }else{
    falar("🪙 Esse baú já foi aberto.");
  }
}

function abrirLoja(zona){
  const menu = document.getElementById("menuLoja");
  const titulo = document.getElementById("tituloLoja");
  const opcoes = document.getElementById("opcoesLoja");

  titulo.innerText = "🏪 " + zona.nome;
  opcoes.innerHTML = "";

  zona.produtos.forEach(produto => {
    const botao = document.createElement("button");
    botao.className = "opcao-produto";

    if(produto.img){
      botao.innerHTML = `
        <img src="${produto.img}" class="icone-produto">
        <span>${produto.nome} - 💰 ${produto.preco}</span>
      `;
    }else{
      botao.innerHTML = `
        <span>${produto.nome} - 💰 ${produto.preco}</span>
      `;
    }

    botao.onclick = () => {
      if(produto.preco > moedas){
        falar("💸 Moedas insuficientes!");
        return;
      }

      moedas -= produto.preco;
      atualizarMoedas();

      inventario.push(produto);
      atualizarInventario();

      falar("✅ Adicionado ao inventário: " + produto.nome);

      if(produto.img){
        mostrarProduto(produto);
      }
    };

    opcoes.appendChild(botao);
  });

  menu.style.display = "block";
}

function fecharLoja(){
  document.getElementById("menuLoja").style.display = "none";
  document.getElementById("produtoPreview").style.display = "none";
  document.getElementById("imagemProduto").src = "";
}

function mostrarProduto(produto){
  document.getElementById("produtoPreview").style.display = "block";
  document.getElementById("nomeProduto").innerText = produto.nome;
  document.getElementById("imagemProduto").src = produto.img;
}

function atualizarInventario(){
  const lista = document.getElementById("listaInventario");

  if(!lista) return;

  lista.innerHTML = "";

  if(inventario.length === 0){
    lista.innerHTML = "<p>Seu inventário está vazio.</p>";
    return;
  }

  let total = 0;

  inventario.forEach((item, index) => {
    total += item.preco || 0;

    const div = document.createElement("div");
    div.className = "item-inventario";

    if(item.img){
      div.innerHTML = `
        <img src="${item.img}">
        <span>${item.nome}</span>
        <strong>💰 ${item.preco}</strong>
        <button class="remover-item">❌</button>
      `;
    }else{
      div.innerHTML = `
        <span>${item.nome}</span>
        <strong>💰 ${item.preco}</strong>
        <button class="remover-item">❌</button>
      `;
    }

    div.querySelector(".remover-item").onclick = () => {
      moedas += item.preco || 0;
      atualizarMoedas();

      inventario.splice(index, 1);
      atualizarInventario();

      falar("🪙 Item removido e moedas devolvidas!");
    };

    lista.appendChild(div);
  });

  // 🔥 TOTAL AQUI
  const totalDiv = document.createElement("div");
  totalDiv.style.marginTop = "10px";
  totalDiv.style.fontWeight = "bold";
  totalDiv.style.color = "#ffd700";
  totalDiv.innerText = "💰 Total: " + total + " moedas";

  lista.appendChild(totalDiv);
}

function abrirInventario(){
  atualizarInventario();
  document.getElementById("inventarioBox").style.display = "block";
}

function fecharInventario(){
  document.getElementById("inventarioBox").style.display = "none";
}

function enviarPedidoWhatsApp(){
  if(inventario.length === 0){
    falar("🎒 Seu inventário está vazio.");
    return;
  }

  let total = 0;

  let mensagem = "Olá! Vim pela Forja Geek ⚒️🎮%0A%0A";
  mensagem += "Quero fazer um pedido com os itens que escolhi no site:%0A%0A";

  inventario.forEach((item, index) => {
    mensagem += (index + 1) + ". " + item.nome;

    if(item.preco){
      mensagem += " - " + item.preco + " moedas";
      total += item.preco;
    }

    mensagem += "%0A";
  });

  mensagem += "%0A💰 Total: " + total + " moedas";
  mensagem += "%0A%0A📦 Pode me passar valores, prazo e formas de pagamento?";
  mensagem += "%0A%0AObrigada!";

  window.open("https://wa.me/" + numeroWhatsApp + "?text=" + mensagem, "_blank");
}

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape"){
    fecharLoja();
    fecharInventario();
  }
});

const inventarioHUD = document.getElementById("inventarioHUD");
if(inventarioHUD){
  inventarioHUD.onclick = abrirInventario;
}

atualizarPlayer();
atualizarMoedas();
atualizarInventario();

function entrarJogo(){
  document.getElementById("telaInicial").style.display = "none";
  falar("👺 Bem-vinda à Forja Geek! Abra o baú e explore as bancas!");
}

function moverMobile(direcao){
  if(direcao === "up") y -= 8;
  if(direcao === "down") y += 8;
  if(direcao === "left") x -= 8;
  if(direcao === "right") x += 8;

  if(x < 0) x = 0;
  if(y < 0) y = 0;
  if(x > 930) x = 930;
  if(y > 630) y = 630;

  atualizarPlayer();
}

function interagirMobile(){
  const zona = detectarZona();

  if(zona){
    if(zona.tipo === "loja"){
      abrirLoja(zona);
    }else if(zona.tipo === "bau"){
      abrirBau();
    }else{
      falar(zona.msg);
    }
  }else{
    falar("Nenhuma banca por perto.");
  }
}

let intervaloMovimento;

document.querySelectorAll(".btnMove").forEach(botao => {
  botao.addEventListener("touchstart", () => {
    const direcao = botao.dataset.move;
    intervaloMovimento = setInterval(() => {
      moverMobile(direcao);
    }, 80);
  });

  botao.addEventListener("touchend", () => {
    clearInterval(intervaloMovimento);
  });

  botao.addEventListener("click", () => {
    moverMobile(botao.dataset.move);
  });
});

document.getElementById("btnInteragir").onclick = interagirMobile;

const btnEntrar = document.getElementById("btnEntrar");

if(btnEntrar){
  btnEntrar.addEventListener("click", entrarJogo);
  btnEntrar.addEventListener("touchstart", entrarJogo);
}
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loading").style.display = "none";
  }, 800);
});