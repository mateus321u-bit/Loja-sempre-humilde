export default function dropdownMenu() {
    const menuProdutos = document.querySelector('[data-menu-produtos="produtos"]')
    const menuLista = document.querySelector('[data-menu-lista="lista"]')

    function abrirMenu(event) {
        if (window.innerWidth <= 480) {
            event.preventDefault()
            menuProdutos.classList.toggle('ativo')
            menuLista.classList.toggle('ativo')
        }


    }



    menuProdutos.addEventListener('click', abrirMenu)
}