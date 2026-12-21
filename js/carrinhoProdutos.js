import saveLocal, { carregamentoLocal } from "./localStorage.js"


export default function carrinhoProdutos(abrirCarrinho) {

    const adicionarCarrinho = document.querySelectorAll('[data-adicionar]')
    const botaoTamanhos = document.querySelectorAll('[data-tamanho]')
    const itensCarrinho = document.querySelector('[data-itens-carrinho]')
    const totalCarrinho = document.querySelector('[data-total]')
    const finalizarComprar = document.querySelector('[data-finalizar-botao]')
    const contador = document.querySelector('[data-carrinho-contador]')
    let carrinho = carregamentoLocal()
    renderizarCarrinho(carrinho)
  
    

    adicionarCarrinho.forEach((botao) => {
      

        botao.addEventListener('click', () => {
              const nomeProduto = botao.getAttribute('data-nome')
        const precoProduto = Number(botao.getAttribute('data-preco'))
            const produto = botao.closest('.produto-card')
            let produtoImagem = produto.querySelector('.produto-img img')
            const imagemProduto = produtoImagem.src
            const tamanho = produto.getAttribute('data-tamanho-selecionado')
            if (tamanho === null) {
                console.log('selecione um tamanho')
                return
            }
            const novoProduto = {
                nome: nomeProduto,
                preco: precoProduto,
                tamanho: tamanho,
                quantidade: 1,
                imagem: imagemProduto
            }
            const produtoExistente = carrinho.find((produto) => {
                return produto.nome === novoProduto.nome && produto.tamanho === novoProduto.tamanho
            })

            if (produtoExistente !== undefined) {
                produtoExistente.quantidade++
            } else {

                carrinho.push(novoProduto)
            }
            renderizarCarrinho(carrinho)
            saveLocal(carrinho)
            abrirCarrinho()

        })
    })

    function selecionarTamanho(event) {
        const produto = event.target.closest('.produto-card')
        const tamanhoSelecionado = event.target.getAttribute('data-tamanho')
        const tamanhos = produto.querySelectorAll('[data-tamanho]')
        produto.setAttribute('data-tamanho-selecionado', tamanhoSelecionado)
        tamanhos.forEach((botao) => {
            botao.classList.remove('ativo')
        })
        event.target.classList.add('ativo')


    }

    botaoTamanhos.forEach((botaoT) => {
        botaoT.addEventListener('click', selecionarTamanho)
    })

    function renderizarCarrinho(produtos) {
        itensCarrinho.innerHTML = ''
        let total = 0
        produtos.forEach((produto, index) => {
            const item = document.createElement('div')
            item.classList.add('carrinho-itens')

            const nome = document.createElement('h3')
            const nomeFormatado = produto.nome.replace(' - ', '\n')
            nome.textContent = nomeFormatado
            nome.style.whiteSpace = 'pre-line'

            const tamanho = document.createElement('p')
            tamanho.textContent = `Tamanho: ${produto.tamanho}`
            tamanho.classList.add('carrinho-item-tamanho')

            const preco = document.createElement('p')
            preco.textContent = `R$ ${produto.preco.toLocaleString('pt-BR', {
                minimumFractionDigits: 2
            })}`
            preco.classList.add('carrinho-item-preco')

            const infor = document.createElement('div')
            infor.classList.add('carrinho-produto-infor')

            const quantidade = document.createElement('p')
            quantidade.textContent = produto.quantidade
            quantidade.classList.add('carrinho-produtos-quantidade')

            const acoes = document.createElement('div')
            acoes.classList.add('carrinho-produtos-acoes')

            const aumentar = document.createElement('button')
            aumentar.textContent = '+'

            aumentar.addEventListener('click', (event) => {
                produto.quantidade++
                renderizarCarrinho(carrinho)
                saveLocal(carrinho)
                event.stopPropagation()

            })

            const diminuir = document.createElement('button')
            diminuir.textContent = '-'

            diminuir.addEventListener('click', (event) => {
                if (produto.quantidade > 1) {
                    produto.quantidade--
                    renderizarCarrinho(carrinho)
                    saveLocal(carrinho)
                    event.stopPropagation()
                } else {
                    carrinho.splice(index, 1)
                    renderizarCarrinho(carrinho)
                    saveLocal(carrinho)
                    event.stopPropagation()

                }
            })

            const imagem = document.createElement('img')
            imagem.src = produto.imagem
            imagem.alt = produto.nome


            const remover = document.createElement('button')
            remover.setAttribute('data-remover', index)
            remover.classList.add('carrinho-produto-remover')
            remover.setAttribute('aria-label', ' remover produto')

            remover.addEventListener('click', (event) => {
                const indiceRemover = Number(remover.getAttribute('data-remover'))
                carrinho.splice(indiceRemover, 1)
                renderizarCarrinho(carrinho)
                saveLocal(carrinho)
                event.stopPropagation()
            })
            //icone de lixeira
            remover.innerHTML = ` <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points = "3 6 5 6 21 6" ></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                             <line x1="10" y1="11" x2="10" y2="17"></line>
                             <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg > `;
            item.appendChild(imagem)
            infor.appendChild(nome)
            item.appendChild(infor)
            item.appendChild(remover)
            infor.appendChild(tamanho)
            infor.appendChild(preco)
            infor.appendChild(acoes)

            acoes.appendChild(diminuir)
            acoes.appendChild(quantidade)
            acoes.appendChild(aumentar)




            itensCarrinho.appendChild(item)
            total += Number(produto.preco * produto.quantidade)
        })
        totalCarrinho.textContent = `R$ ${total.toLocaleString('pt-BR', {
            minimumFractionDigits: 2
        })}`
        let totalContador = produtos.reduce((acumulador, produto)=>{
            return acumulador + produto.quantidade

        },0)
        contador.textContent = totalContador
    }
    finalizarComprar.addEventListener('click', () => {
        if (carrinho.length === 0) {
            alert('seu carrinho está vazio')
            return
        }
        const listaTexto = carrinho.map((produto) => {
            return `• ${produto.quantidade}x ${produto.nome} tam: ${produto.tamanho} - R$ ${(produto.preco * produto.quantidade).toLocaleString('pt-br', { minimumFractionDigits: 2 })}`
        }).join('\n')

        const totalPedido = carrinho.reduce((acumulador, produto) => {
            return acumulador + produto.preco * produto.quantidade
        }, 0)

        const quantidadeTotal = carrinho.reduce((acumulador, produto) => {
            return acumulador + produto.quantidade
        }, 0)

        const mensagem = `Olá! Gostaria de fazer o seguinte pedido na Sempre Humilde: 
        \n ${listaTexto}\n
        Quantidade de pedido : ${quantidadeTotal}
        Total do pedido: R$ ${totalPedido.toLocaleString('pt-br', { minimumFractionDigits: 2 })}`

        const mensagemFormatada = encodeURIComponent(mensagem)
        const linkWhatsApp = `https://wa.me/558188334859?text=${mensagemFormatada}`
        window.open(linkWhatsApp, '_blank')
    })

}