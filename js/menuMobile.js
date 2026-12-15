import outsideclick from "./outside-click.js";
export default function menuMobile() {
    const menu = document.querySelector('[ data-hamburger="hamburger"]')
    const lista = document.querySelector('[data-lista="lista"]')
    const fechar = document.querySelector('[data-fechar="fechar"]')
    function abrirMenu(event) {
        menu.classList.add('ativo')
        lista.classList.add('ativo')
        outsideclick(lista, ['click', 'touchstart'], () => {
            fecharMenu()
        })
    }
    function fecharMenu() {
        menu.classList.remove('ativo')
        lista.classList.remove('ativo')
        lista.removeAttribute('data-outside')
    }


    menu.addEventListener('click', abrirMenu)
    fechar.addEventListener('click', fecharMenu)

}