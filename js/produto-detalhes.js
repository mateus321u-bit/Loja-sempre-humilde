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
            imagem: 'img/produtos/costa/goku-blue-vers.webp',
            categoria: 'Dragon Ball'
        },

        broly: {
            nome: 'Camiseta Broly',
            imagem: 'img/produtos/costa/brolly-vers.webp',
            categoria: 'Dragon Ball'
        },

        vegeta: {
            nome: 'Camiseta Vegeta',
            imagem: 'img/produtos/costa/vegita-vers.webp',
            categoria: 'Dragon Ball'
        },

        'vegito-branco': {
            nome: 'Camiseta Vegito Branca',
            imagem: 'img/produtos/costa/vegito branco vers.webp',
            categoria: 'Dragon Ball'
        },

        'majin-boo': {
            nome: 'Camiseta Majin Boo',
            imagem: 'img/produtos/costa/bull-vers.webp',
            categoria: 'Dragon Ball'
        },

        'vegeta-branco': {
            nome: 'Camiseta Vegeta Branca',
            imagem: 'img/produtos/costa/vegeta-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-instinto': {
            nome: 'Camiseta Goku Instinto Superior',
            imagem: 'img/produtos/costa/gokuSuperior-costa.webp',
            categoria: 'Dragon Ball'
        },

        'vegeta-classica': {
            nome: 'Camiseta Vegeta Clássica',
            imagem: 'img/produtos/costa/vegita-puro-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v2-blue': {
            nome: 'Camiseta Goku Blue V2',
            imagem: 'img/produtos/costa/gokuV2-blue-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v1-branco': {
            nome: 'Camiseta Goku V1 Branca',
            imagem: 'img/produtos/costa/gokuV1-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v2': {
            nome: 'Camiseta Goku V2',
            imagem: 'img/produtos/costa/gokuV2-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v2-branco': {
            nome: 'Camiseta Goku V2 Branca',
            imagem: 'img/produtos/costa/gokuV2-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v2-preta': {
            nome: 'Camiseta Goku V2 Preta',
            imagem: 'img/produtos/costa/gokuV2-preta-costa.webp',
            categoria: 'Dragon Ball'
        },

        'goku-v3-branco': {
            nome: 'Camiseta Goku V3 Branca',
            imagem: 'img/produtos/costa/gokuV3-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'long-v2-preta': {
            nome: 'Camiseta Manga Longa V2 Preta',
            imagem: 'img/produtos/costa/longV2-preta-costa.webp',
            categoria: 'Dragon Ball'
        },

        'long-v2': {
            nome: 'Camiseta Manga Longa V2',
            imagem: 'img/produtos/costa/longV2-costa.webp',
            categoria: 'Dragon Ball'
        },

        'long-v1': {
            nome: 'Camiseta Manga Longa V1',
            imagem: 'img/produtos/costa/longV1-costa.webp',
            categoria: 'Dragon Ball'
        },

        'long-v1-branco': {
            nome: 'Camiseta Manga Longa V1 Branca',
            imagem: 'img/produtos/costa/longV1-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'broly-branco': {
            nome: 'Camiseta Broly Branca',
            imagem: 'img/produtos/costa/broly-branco-costa.webp',
            categoria: 'Dragon Ball'
        },

        'mestre-bomba': {
            nome: 'Camiseta Mestre Kame Bombado',
            imagem: 'img/produtos/costa/mestreBomba-costa.webp',
            categoria: 'Dragon Ball'
        },

        // ONE PIECE
        luffy: {
            nome: 'Camiseta Monkey D. Luffy',
            imagem: 'img/produtos/costa/Luffy-vers.webp',
            categoria: 'One Piece'
        },

        zoro: {
            nome: 'Camiseta Roronoa Zoro',
            imagem: 'img/produtos/costa/Zoro-vers.webp',
            categoria: 'One Piece'
        },

        sanji: {
            nome: 'Camiseta Vinsmoke Sanji',
            imagem: 'img/produtos/costa/Sanji-vers.webp',
            categoria: 'One Piece'
        },

        ace: {
            nome: 'Camiseta Portgas D. Ace',
            imagem: 'img/produtos/costa/Ace-vers.webp',
            categoria: 'One Piece'
        },

        brook: {
            nome: 'Camiseta Brook',
            imagem: 'img/produtos/costa/Brook-vers.webp',
            categoria: 'One Piece'
        },

        law: {
            nome: 'Camiseta Trafalgar Law',
            imagem: 'img/produtos/costa/Law-vers.webp',
            categoria: 'One Piece'
        },

        // GAMES
        'bob-gta': {
            nome: 'Camiseta Bob Esponja GTA (Branca)',
            imagem: 'img/produtos/costa/Bob Esponja em GTA-vres.webp',
            categoria: 'Games'
        },

        'bob-vice': {
            nome: 'Camiseta Bob Esponja Vice Bikini',
            imagem: 'img/produtos/costa/Bob Esponja Vice Bikini-vers.webp',
            categoria: 'Games'
        },

        'patrick-gta': {
            nome: 'Camiseta Patrick Vice Bikini',
            imagem: 'img/produtos/costa/patrick-vers.webp',
            categoria: 'Games'
        },

        'bob-grupo': {
            nome: 'Camiseta Turma do Bob Esponja',
            imagem: 'img/produtos/costa/bob-grupo-costa.webp',
            categoria: 'Games'
        },

        // SUPER GIRLS DROP
        'grupo-sp': {
            nome: 'Camiseta Meninas Superpoderosas',
            imagem: 'img/produtos/costa/grupo-sp-costa.webp',
            categoria: 'Super Girls Drop'
        },

        florzinha: {
            nome: 'Camiseta Florzinha',
            imagem: 'img/produtos/costa/florzinha-costa.webp',
            categoria: 'Super Girls Drop'
        },

        docinho: {
            nome: 'Camiseta Docinho',
            imagem: 'img/produtos/costa/Docinho-vers.webp',
            categoria: 'Super Girls Drop'
        },

        lindinha: {
            nome: 'Camiseta Lindinha',
            imagem: 'img/produtos/costa/lindinha-costa.webp',
            categoria: 'Super Girls Drop'
        },

        'macaco-louco': {
            nome: 'Camiseta Macaco Louco',
            imagem: 'img/produtos/costa/macacoLouco-costa.webp',
            categoria: 'Super Girls Drop'
        },

        // TREINO FOFA
        'hello-kitty-branca': {
            nome: 'Camiseta Hello Kitty Branca',
            imagem: 'img/produtos/costa/hellokitty-branco-costa.webp',
            categoria: 'Treino Fofa'
        },

        'hello-kitty': {
            nome: 'Camiseta Hello Kitty',
            imagem: 'img/produtos/costa/helloKitty-costa.webp',
            categoria: 'Treino Fofa'
        },

        'hello-kitty-rosa': {
            nome: 'Camiseta Hello Kitty Rosa',
            imagem: 'img/produtos/costa/helloKitty-rosa-costa.webp',
            categoria: 'Treino Fofa'
        },

        'hello-kitty-mal': {
            nome: 'Camiseta Hello Kitty Dark',
            imagem: 'img/produtos/costa/helloKitty-Mal-costa.webp',
            categoria: 'Treino Fofa'
        },

        // BLACK CLOVER
        yami: {
            nome: 'Camiseta Yami Sukehiro',
            imagem: 'img/produtos/costa/yami-costa.jpg',
            categoria: 'Black Clover'
        },

        magna: {
            nome: 'Camiseta Magna Swing',
            imagem: 'img/produtos/costa/magna-costa.webp',
            categoria: 'Black Clover'
        },

        // JUJUTSU KAISEN
        sukuna: {
            nome: 'Camiseta Ryomen Sukuna',
            imagem: 'img/produtos/costa/sukuna-costa.webp',
            categoria: 'Jujutsu Kaisen'
        },

        gojo: {
            nome: 'Camiseta Satoru Gojo',
            imagem: 'img/produtos/costa/gojo-costa.webp',
            categoria: 'Jujutsu Kaisen'
        },

        // MODO HERÓI
        destino: {
            nome: 'Camiseta Senhor Destino',
            imagem: 'img/produtos/costa/destino-costa.webp',
            categoria: 'Modo Herói'
        },

        // POP CULTURE / OUTROS UNIVERSOS
        luta: {
            nome: 'Camiseta limits',
            imagem: 'img/produtos/costa/luta-vers.webp',
            categoria: 'Pop Culture'
        },
        'escanor-v1': {
            nome: 'Camiseta escanor atr v1',
            imagem: 'img/produtos/costa/escanos- V1-costa.webp',
            categoria: 'Pop Culture'
        },
        'escanor-v2': {
            nome: 'Camiseta escanor atr v2',
            imagem: 'img/produtos/costa/escanos- V1-costa.webp',
            categoria: 'Pop Culture'
        }

    }

    const produtoSelecionado = produto[idProduto] 
    if (!produtoSelecionado) {
        return
    }

    nomeProduto.textContent = produtoSelecionado.nome
    categoriaProduto.textContent = produtoSelecionado.categoria
    imagemProduto.src = produtoSelecionado.imagem
    imagemProduto.alt = produtoSelecionado.nome

    botaoModelo.forEach((botao) => {
        botao.addEventListener('click', () => {
            const preco = botao.getAttribute('data-preco')
            precoProdutoAtual.textContent = Number(preco).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })
            botaoAdicionar.setAttribute('data-preco', preco)
            const nomeModelagem = botao.getAttribute('data-nome')
            botaoAdicionar.setAttribute('data-nome', `${produtoSelecionado.nome} - ${nomeModelagem}`)

            botaoModelo.forEach((item) => {
                item.classList.remove('ativo')
            })
            botao.classList.add('ativo')
        })
    })

    if (botaoVSelecionado) {
        const precoInicial = botaoVSelecionado.getAttribute('data-preco')
        const valorInicial = Number(precoInicial).toLocaleString('pt-br', { style: 'currency', currency: 'BRL' })
        precoProdutoAtual.textContent = valorInicial

        const nomeInicial = botaoVSelecionado.getAttribute('data-nome')
        botaoAdicionar.setAttribute('data-nome', `${produtoSelecionado.nome} - ${nomeInicial}`)
        botaoAdicionar.setAttribute('data-preco', precoInicial)
    }
}