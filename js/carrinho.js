import outsideclick from "./outside-click.js";

export default function carrinho() {
    const Carrinho = document.querySelector('[data-carrinho="carrinho"]');
    const ProdutosCarrinho = document.querySelector('[data-menu-carrinho="carrinho"]');
    const fechar = document.querySelector('[data-fechar-carrinho="fecharCarrinho"]');

    function abrirCarrinho(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        Carrinho.classList.add('ativo');
        ProdutosCarrinho.classList.add('ativo');
        outsideclick(ProdutosCarrinho, ['click', 'touchstart'], () => {
            fecharCarrinho();
        });
    }

    function fecharCarrinho() {
        Carrinho.classList.remove('ativo');
        ProdutosCarrinho.classList.remove('ativo');
        ProdutosCarrinho.removeAttribute('data-outside');
    }

    Carrinho.addEventListener('click', abrirCarrinho);
    fechar.addEventListener('click', fecharCarrinho);
    return abrirCarrinho
}