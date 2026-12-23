export default function efeitoImagem() {
    const produtos = document.querySelectorAll('.produto-img')


    produtos.forEach((produto) => {
        const imgcosta = produto.querySelector('img')
        const caminhoFrente = produto.getAttribute('data-frente')
        if (!caminhoFrente) {
            return
        }
        const imgfrente = document.createElement('img')
        imgfrente.setAttribute('src', caminhoFrente)
        imgfrente.addEventListener('error', () => {
            imgfrente.remove()
        })
        produto.appendChild(imgfrente)
        imgcosta.classList.add('camiseta-costa')
        imgfrente.classList.add('camiseta-frente')

        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
            produto.addEventListener('click', () => {
                produto.classList.toggle('mostrar-frente')
            })
        }
    })
}