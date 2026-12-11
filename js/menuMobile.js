export default function menuMobile() {
    const menu = document.querySelector('[ data-hamburger="hamburger"]')
    const lista = document.querySelector('[data-lista="lista"]')
    const fechar = document.querySelector('[data-fechar="fechar"]')
    function abrirMenu() {
        menu.classList.add('ativo')
        lista.classList.add('ativo')
    }
    function fecharMenu() {
        menu.classList.remove('ativo')
        lista.classList.remove('ativo')
    }


    menu.addEventListener('click', abrirMenu)
    fechar.addEventListener('click', fecharMenu)

}