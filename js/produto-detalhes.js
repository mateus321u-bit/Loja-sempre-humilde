export default function detalhes() {
    const paramentosProduto = new URLSearchParams(window.location.search)
    const idProduto = paramentosProduto.get('id')?.toLowerCase()
    const nomeProduto = document.querySelector('h1')
    const categoriaProduto = document.querySelector('[data-categoria]')
    const imagemProduto = document.querySelector('[data-imagem-produto]')
    const botaoModelo = document.querySelectorAll('[data-modelagem]')
    const precoProdutoAtual = document.querySelector('[data-preco-atual]')
    const botaoVSelecionado = document.querySelector('[data-modelagem].ativo')
    const botaoAdicionar = document.querySelector('[data-adicionar]')




    const produto = {
        // DRAGON BALL
        'goku-blue': {
            nome: 'Camiseta Goku Blue',
            imagem: 'img/produtos/goku-blue-vers.webp',
            categoria: 'Dragon Ball'
        },

        broly: {
            nome: 'Camiseta Broly',
            imagem: 'img/produtos/brolly-vers.webp',
            categoria: 'Dragon Ball'
        },

        vegeta: {
            nome: 'Camiseta Vegeta',
            imagem: 'img/produtos/vegita-vers.webp',
            categoria: 'Dragon Ball'
        },

        'vegito-branco': {
            nome: 'Camiseta Vegito Branca',
            imagem: 'img/produtos/vegito branco vers.webp',
            categoria: 'Dragon Ball'
        },

        'majin-boo': {
            nome: 'Camiseta Majin Boo',
            imagem: 'img/produtos/bull-vers.webp',
            categoria: 'Dragon Ball'
        },

        // ONE PIECE
        luffy: {
            nome: 'Camiseta Monkey D. Luffy',
            imagem: 'img/produtos/Luffy-vers.webp',
            categoria: 'One Piece'
        },

        zoro: {
            nome: 'Camiseta Roronoa Zoro',
            imagem: 'img/produtos/Zoro-vers.webp',
            categoria: 'One Piece'
        },

        sanji: {
            nome: 'Camiseta Vinsmoke Sanji',
            imagem: 'img/produtos/Sanji-vers.webp',
            categoria: 'One Piece'
        },

        ace: {
            nome: 'Camiseta Portgas D. Ace',
            imagem: 'img/produtos/Ace-vers.webp',
            categoria: 'One Piece'
        },

        brook: {
            nome: 'Camiseta Brook',
            imagem: 'img/produtos/Brook-vers.webp',
            categoria: 'One Piece'
        },

        law: {
            nome: 'Camiseta Trafalgar Law',
            imagem: 'img/produtos/Law-vers.webp',
            categoria: 'One Piece'
        },

        // GAMES
        'bob-gta': {
            nome: 'Camiseta Bob Esponja GTA (Branca)',
            imagem: 'img/produtos/Bob Esponja em GTA-vres.webp',
            categoria: 'Games'
        },

        'bob-vice': {
            nome: 'Camiseta Bob Esponja Vice Bikini',
            imagem: 'img/produtos/Bob Esponja Vice Bikini-vers.webp',
            categoria: 'Games'
        },

        'patrick-gta': {
            nome: 'Camiseta Patrick Vice Bikini',
            imagem: 'img/produtos/patrick-vers.webp',
            categoria: 'Games'
        },

        // POP CULTURE
        escanor: {
            nome: 'Camiseta Escanor',
            imagem: 'img/produtos/escanor-fent.webp',
            categoria: 'Pop Culture'
        },

        'hello-kitty': {
            nome: 'Camiseta Hello Kitty',
            imagem: 'img/produtos/Hello-Kitty-vers.webp',
            categoria: 'Pop Culture'
        },

        baki: {
            nome: 'Camiseta Baki',
            imagem: 'img/produtos/luta-vers.webp',
            categoria: 'Pop Culture'
        }
    }
    const produtoSelecionado = produto[idProduto]

    nomeProduto.textContent = produtoSelecionado.nome
    categoriaProduto.textContent = produtoSelecionado.categoria
    imagemProduto.src = produtoSelecionado.imagem
    imagemProduto.alt = produtoSelecionado.nome


    botaoModelo.forEach((botao) => {
        botao.addEventListener('click', () => {
            const preco = botao.getAttribute('data-preco')
            precoProdutoAtual.textContent = Number(preco).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })
            botaoAdicionar.setAttribute('data-preco', preco)
            const nomeModelagem = botao.getAttribute('data-nome');
            botaoAdicionar.setAttribute('data-nome', `${produtoSelecionado.nome} - ${nomeModelagem}`)

            botaoModelo.forEach((item) => {
                item.classList.remove('ativo')
            })
            botao.classList.add('ativo')
        })
    })

    const valorInicial = Number(botaoVSelecionado.getAttribute('data-preco')).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })
    precoProdutoAtual.textContent = valorInicial

    const nomeInicial = botaoVSelecionado.getAttribute('data-nome')
    botaoAdicionar.setAttribute('data-nome', `${produtoSelecionado.nome} - ${nomeInicial}`)

    const precoInicial = botaoVSelecionado.getAttribute('data-preco')
    botaoAdicionar.setAttribute('data-preco', precoInicial)
}