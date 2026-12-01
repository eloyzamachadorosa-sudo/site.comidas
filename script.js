
// BEYOND THE PLATE - INTERAÇÕES

document.addEventListener("DOMContentLoaded", () => {

    const cards = [...document.querySelectorAll(".card")];
    const container = document.querySelector(".cards");

    // Criar pesquisa
    const pesquisa = document.createElement("input");
    pesquisa.type = "search";
    pesquisa.placeholder = "Pesquisar comida ou país...";
    pesquisa.className = "pesquisa";

    container.parentElement.insertBefore(pesquisa, container);

    // Criar mensagem de resultado
    const mensagem = document.createElement("p");
    mensagem.className = "mensagem";
    mensagem.textContent = "Nenhuma história encontrada.";
    mensagem.hidden = true;

    container.after(mensagem);

    // Pesquisar pratos e países
    pesquisa.addEventListener("input", () => {
        const termo = pesquisa.value
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        let encontrados = 0;

        cards.forEach(card => {
            const texto = card.textContent
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

            const corresponde = texto.includes(termo);

            card.style.display = corresponde ? "" : "none";

            if (corresponde) encontrados++;
        });

        mensagem.hidden = encontrados !== 0;
    });

    // Animação dos cards
    const observador = new IntersectionObserver((itens) => {
        itens.forEach(item => {
            if (item.isIntersecting) {
                item.target.classList.add("aparecer");
                observador.unobserve(item.target);
            }
        });
    }, { threshold: 0.15 });

    cards.forEach(card => observador.observe(card));

    // Rolagem suave dos links
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", evento => {
            const destino = document.querySelector(link.getAttribute("href"));

            if (destino) {
                evento.preventDefault();
                destino.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
