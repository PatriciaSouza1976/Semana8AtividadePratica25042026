// ===== B.1 - Dados =====
const catalogo = [
  { id: 1, titulo: "Como Eu Era Antes de Você", tipo: "filme", ano: 2016, generos: ["romance","drama"], nota: 8.0, assistido: true },
  { id: 2, titulo: "Um Sonho de Liberdade", tipo: "filme", ano: 1994, generos: ["drama"], nota: 9.5, assistido: true },
  { id: 3, titulo: "Ainda Estou Aqui", tipo: "filme", ano: 2024, generos: ["drama"], nota: 8.5, assistido: false },
  { id: 4, titulo: "Yellowstone", tipo: "serie", ano: 2018, generos: ["drama","western"], nota: 8.7, assistido: true },
  { id: 5, titulo: "Game of Thrones", tipo: "serie", ano: 2011, generos: ["fantasia","drama"], nota: 9.3, assistido: true },
  { id: 6, titulo: "Outlander", tipo: "serie", ano: 2014, generos: ["romance","drama"], nota: 8.4, assistido: false }
];

console.log("TESTE");
console.log(catalogo);

// ===== B.2 - Acesso =====
console.log("Primeiro título:", catalogo[0].titulo);
console.log("Ano do último item:", catalogo[catalogo.length - 1].ano);

if (catalogo[2].generos.length > 1) {
  console.log("Segundo gênero:", catalogo[2].generos[1]);
} else {
  console.log("O terceiro item tem apenas um gênero");
}

// ===== B.3 - Iterators =====

// forEach
catalogo.forEach(item => {
  console.log(`[${item.tipo}] ${item.titulo} (${item.ano})`);
});

// map
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log("Títulos em caixa alta:", titulosEmCaixaAlta);

// filter
const naoAssistidos = catalogo.filter(item => !item.assistido);
console.log("Quantidade de não assistidos:", naoAssistidos.length);

// find
const itemNotaAlta = catalogo.find(item => item.nota >= 9);
if (itemNotaAlta) {
  console.log("Item com nota alta:", itemNotaAlta.titulo, "-", itemNotaAlta.nota);
} else {
  console.log("Nenhum item com nota >= 9 encontrado");
}

// reduce
const soma = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = soma / catalogo.length;
console.log("Média geral:", mediaGeral.toFixed(2));

const assistidos = catalogo.filter(item => item.assistido);
const somaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0);
const mediaAssistidos = somaAssistidos / assistidos.length;
console.log("Média dos assistidos:", mediaAssistidos.toFixed(2));

// some / every
console.log("Existe item antes de 2000?", catalogo.some(item => item.ano < 2000));
console.log("Todos têm pelo menos um gênero?", catalogo.every(item => item.generos.length > 0));

// ===== B.4 - SAÍDA NA TELA =====
const total = catalogo.length;
const filmes = catalogo.filter(item => item.tipo === "filme").length;
const series = catalogo.filter(item => item.tipo === "serie").length;

const ranking = [...catalogo]
  .sort((a, b) => b.nota - a.nota)
  .slice(0, 3);

let html = `
  <h2>Resumo do Catálogo</h2>
  <p>Total: ${total}</p>
  <p>Filmes: ${filmes}</p>
  <p>Séries: ${series}</p>
  <p>Não assistidos: ${naoAssistidos.length}</p>
  <p>Média geral: ${mediaGeral.toFixed(2)}</p>

  <h3>Top 3</h3>
  <ul>
`;

ranking.forEach(item => {
  html += `<li>${item.titulo} - ${item.nota}</li>`;
});

html += `</ul>`;

document.getElementById("output").innerHTML = html;