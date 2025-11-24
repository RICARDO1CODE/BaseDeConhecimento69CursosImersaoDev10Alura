let cardContainer = document.querySelector(".card-container");
let campoBusca = document.getElementById("campo-busca"); // Usando ID para clareza
let dados = [];

/**
 * Busca os dados, filtra pelo termo de busca e renderiza os cards.
 */
async function iniciarBusca() {
    // 1. Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
            console.log(`Dados carregados: ${dados.length} cursos.`);
        } catch (error) {
            console.error("❌ Falha ao buscar dados (Verifique se data.json existe):", error);
            cardContainer.innerHTML = `<p style="color: var(--gemini-red);">Erro ao carregar os dados dos cursos.</p>`;
            return; 
        }
    }

    // 2. Filtra os dados com base no input
    const termoBusca = campoBusca.value.toLowerCase().trim();
    
    // Se o termo de busca estiver vazio, mostra todos os 69 cursos.
    // Se não, filtra por nome ou descrição.
    const dadosFiltrados = dados.filter(dado => 
        termoBusca === "" || 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    // 3. Renderiza os cards filtrados
    renderizarCards(dadosFiltrados);
}

/**
 * Cria e insere os blocos (cards) na página.
 * @param {Array<Object>} cursos - Lista de objetos de cursos a serem renderizados.
 */
function renderizarCards(cursos) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes
    
    if (cursos.length === 0) {
        cardContainer.innerHTML = `<p style="text-align: center; width: 100%; color: var(--tertiary-color);">Nenhum curso encontrado para o termo de busca.</p>`;
        return;
    }

    for (let dado of cursos) {
        let article = document.createElement("article");
        article.classList.add("card");
        
        // Todo o conteúdo do card é um link que abre em uma nova aba
        article.innerHTML = `
        <a href="${dado.link}" target="_blank" class="card-link">
            <h2>${dado.nome}</h2>
            <p class="data-criacao">Área: ${dado.data_criacao}</p>
            <p class="descricao">${dado.descricao}</p>
        </a>
        `
        cardContainer.appendChild(article);
    }
}

// 4. Chamada para carregar os cursos ao iniciar a página.
// Isso garante que todos os 69 cursos apareçam no index.html ao abrir.
document.addEventListener('DOMContentLoaded', iniciarBusca);