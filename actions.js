// Esta função troca a página que está sendo mostrada no portfólio
function mostrarPagina(paginaId) {

    // Lista com os nomes das seções existentes no site
    const paginas = ['home', 'sobre', 'projetos'];

    // Para cada item da lista, escondemos a seção correspondente
    paginas.forEach(id => {
        const sec = document.getElementById(id); // pega a seção pelo id
        if (sec) {
            sec.classList.add('hidden'); // adiciona a classe que esconde a seção
        }
    });

    // Aqui pegamos a seção que queremos mostrar
    const mostrar = document.getElementById(paginaId);

    // Se a seção existir, removemos a classe que a esconde
    if (mostrar) {
        mostrar.classList.remove('hidden');
    } else {
        // Se o id não existir, mostramos um aviso no console
        console.warn(`Página ${paginaId} não encontrada.`);
    }
}


// Função que abre o currículo em uma nova aba do navegador
function abrirCurriculo() {
    window.open('curriculo.html', '_blank'); // "_blank" significa nova aba
}


// Quando o site terminar de carregar, essa função é executada automaticamente
document.addEventListener('DOMContentLoaded', () => {
    mostrarPagina('home'); // mostra a página inicial automaticamente
    console.log('Página inicial exibida'); // mensagem apenas para conferência
});
