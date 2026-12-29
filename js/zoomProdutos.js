export default function zoomProdutos() {
    const img = document.querySelectorAll('[data-galeria] img')
    const botao = document.querySelector('[data-botao-zoom]')
    const galeria = document.querySelector('[data-galeria]')
    let modoZoom = false
    if (!botao || !galeria) {
        return

    }
    img.forEach((imagem) => {
        let zoomAtivo = false
        let dimensao
        imagem.addEventListener('pointermove', (event) => {
            if (zoomAtivo) {
                let X = event.clientX - dimensao.left
                let Y = event.clientY - dimensao.top

                let porcentagemX = (X / dimensao.width) * 100
                let porcentagemY = (Y / dimensao.height) * 100
                imagem.style.transformOrigin = `${porcentagemX}% ${porcentagemY}%`
            }
        })
        imagem.addEventListener('pointerdown', (event) => {
            if (!modoZoom) {
                return
            }
            dimensao = imagem.getBoundingClientRect()
            imagem.setPointerCapture(event.pointerId)
            imagem.style.transform = `scale(3)`
            zoomAtivo = true
        })

        imagem.addEventListener('pointerup', (event) => {
            desativarZoom()
        })

        imagem.addEventListener('pointercancel', () => {
            desativarZoom()
        })
        imagem.addEventListener('contextmenu', (event) => {
            if (modoZoom) {
                event.preventDefault()
            }
        })
        function desativarZoom() {
            imagem.style.transform = `scale(1)`
            zoomAtivo = false
        }

    })
    botao.addEventListener('click', () => {
        modoZoom = !modoZoom
        galeria.classList.toggle('modo-zoom', modoZoom)
        botao.classList.toggle('ativo', modoZoom)
    })
}