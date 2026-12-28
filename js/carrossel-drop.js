export default function inicioCarrosselDrop() {
    const carrossel = document.querySelector('[data-carrossel]')
    if (!carrossel) {
        return
    }
    const trilho = carrossel.querySelector('[data-trilho]')
    if (!trilho) {
        return
    }
    const imgs = trilho.querySelectorAll('img')
    const totalImgs = imgs.length
    if (totalImgs === 0) {
        return
    }
    const containerBolinhas = carrossel.querySelector('[data-bolinha]')
    if (!containerBolinhas) {
        return
    }
    let indiceAtual = 0
    let inicioArrasto = 0
    let fimArrasto = 0
    let arrastando = false



    function atualizarCarrossel() {
        let posicao = indiceAtual * 100
        trilho.style.transform = `translateX(${-posicao}%)`
        let estiloBolinha = carrossel.querySelectorAll('.bolinha-carrossel')
        estiloBolinha.forEach((bolinha, index) => {
            if (indiceAtual === index) {
                bolinha.classList.add('ativo')
            } else {
                bolinha.classList.remove('ativo')
            }
        })
    }
    function proximaImagem() {
        if (arrastando) {
            return
        }
        indiceAtual++
        if (indiceAtual >= totalImgs) {
            indiceAtual = 0

        }
        atualizarCarrossel()
    }
    function imagemAnterior() {
        indiceAtual--
        if (indiceAtual < 0) {
            indiceAtual = totalImgs - 1

        }
        atualizarCarrossel()
    }
    function iniciarIntervalo() {
        clearInterval(intervaloCarrossel)
        intervaloCarrossel = setInterval(proximaImagem, 4000)
    }
    carrossel.addEventListener('pointerdown', (event) => {
        inicioArrasto = event.clientX
        fimArrasto = inicioArrasto
        carrossel.setPointerCapture(event.pointerId)
        arrastando = true
        clearInterval(intervaloCarrossel)
    })

    carrossel.addEventListener('pointermove', (event) => {
        if (arrastando) {
            fimArrasto = event.clientX
        }


    })
    carrossel.addEventListener('pointerup', () => {
        arrastando = false
        let distanciaArrasto = fimArrasto - inicioArrasto
        if (distanciaArrasto < -50) {
            proximaImagem()
        } else if (distanciaArrasto > 50) {
            imagemAnterior()
        }
        iniciarIntervalo()

    })
    carrossel.addEventListener('pointercancel', () => {
        arrastando = false
        iniciarIntervalo()
    })
    let intervaloCarrossel = setInterval(proximaImagem, 4000)

    imgs.forEach((img, index) => {
        const bolinha = document.createElement('button')
        bolinha.setAttribute('data-index', index)

        bolinha.addEventListener('click', () => {
            let bolinhaAtual = Number(bolinha.getAttribute('data-index'))
            indiceAtual = bolinhaAtual
            atualizarCarrossel()
            iniciarIntervalo()
        })

        bolinha.classList.add('bolinha-carrossel')
        containerBolinhas.appendChild(bolinha)

    })

    atualizarCarrossel()
}