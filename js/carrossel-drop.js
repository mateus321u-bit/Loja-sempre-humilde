export default function inicioCarrosselDrop() {
    const carrossel = document.querySelector('#carrosselDrop')
    if (carrossel == null) {
        return
    }
    const slide = document.querySelectorAll('.slide-colecao')
    const bolinhas = document.querySelector('#dropBolinhas')
    let indice = 0
    let intervalo

    slide.forEach((_, index) => {
        const botao = document.createElement('button')
        if (index === 0) {
            botao.classList.add('ativa')
        }
        botao.addEventListener('click', () => {
            mudarSlide(index)
            clearInterval(intervalo)
            iniciar()
        })
        bolinhas.appendChild(botao)
    })
    const listaBolinhas = bolinhas.querySelectorAll('button')

    function mudarSlide(novoIndice) {
        slide[indice].classList.remove('ativa')
        listaBolinhas[indice].classList.remove('ativa')
        indice = (novoIndice + slide.length) % slide.length
        slide[indice].classList.add('ativa')
        listaBolinhas[indice].classList.add('ativa')
    }

    function iniciar() {
        intervalo = setInterval(() => {
            mudarSlide(indice + 1)
        }, 6000);
    }
    carrossel.addEventListener('mouseenter', ()=>{
        clearInterval(intervalo)

    })
    carrossel.addEventListener('mouseleave', ()=>{
        iniciar()
    })
    iniciar()
}