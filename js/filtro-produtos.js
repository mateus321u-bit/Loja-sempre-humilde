export default function filtroProdutos() {

    const seletores = document.querySelectorAll('.filtros a, .submenu a')
    const categorias = document.querySelectorAll('.categoria01')
    const categoriaInicial = window.location.hash
    const categoriaID = categoriaInicial.slice(1)
    if (categorias.length === 0) {
        return
    }

    seletores.forEach((seletor) => {
        seletor.addEventListener('click', (event) => {
            event.preventDefault()
            const categoriaSelecionada = seletor.getAttribute('href').split('#')[1]
            filtraCategorias(categoriaSelecionada)

        })
    })

    function filtraCategorias(categoriaSelecionada) {
        categorias.forEach((categoria) => {
            const produtos = categoria.nextElementSibling
            if (categoria.id === categoriaSelecionada || categoriaSelecionada === 'todos') {
                produtos.style.display = ''
                categoria.style.display = ''

            } else {
                produtos.style.display = 'none'
                categoria.style.display = 'none'
            }
        })
    }
    if (categoriaID) {
        filtraCategorias(categoriaID)
    }else{
        filtraCategorias('todos')
    }

}