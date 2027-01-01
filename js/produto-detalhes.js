export default function detalhes() {
    const paramentosProduto = new URLSearchParams(window.location.search)
    const idProduto = paramentosProduto.get('id')?.toLowerCase()
    const nomeProduto = document.querySelector('h1')
    const categoriaProduto = document.querySelector('[data-categoria]')
    const imgCosta = document.querySelector('[data-imagem-costa]')
    const imgFrente = document.querySelector('[data-imagem-frente]')
    const botaoModelo = document.querySelectorAll('[data-modelagem]')
    const precoProdutoAtual = document.querySelector('[data-preco-atual]')
    const botaoVSelecionado = document.querySelector('[data-modelagem].ativo')
    const botaoAdicionar = document.querySelector('[data-adicionar]')
    const desProdutos = document.querySelector('[data-desProdutos]')

    const produto = {

        // DRAGON BALL

        'goku-blue': {
            nome: 'Camiseta Goku Blue',
            imagem: 'img/produtos/costa/goku-blue-vers.webp',
            frente: 'img/produtos/frente/goku-blue-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Inspirada no poder do Super Saiyajin Blue, esta camiseta une o universo Dragon Ball ao estilo streetwear. Confeccionada em algodão 30.1 premium, disponível nas modelagens Normal e Oversized.'
        },

        broly: {
            nome: 'Camiseta Broly',
            imagem: 'img/produtos/costa/brolly-vers.webp',
            frente: 'img/produtos/frente/brolly-costa.webp',
            categoria: 'Dragon Ball',
            descricao: 'Com inspiração na força explosiva de Broly, esta camiseta traz atitude ao visual streetwear. Uma peça para fãs de Dragon Ball que gostam de estampas marcantes.'
        },

        vegeta: {
            nome: 'Camiseta Vegeta',
            imagem: 'img/produtos/costa/vegita-vers.webp',
            frente: 'img/produtos/frente/vegita-preto-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Inspirada no orgulho e na determinação do príncipe dos Saiyajins, esta camiseta Vegeta combina o universo Dragon Ball com a personalidade do streetwear.'
        },

        'vegito-branco': {
            nome: 'Camiseta Vegito Branca',
            imagem: 'img/produtos/costa/vegito branco vers.webp',
            frente: 'img/produtos/frente/camiseta-branca-vegito-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A fusão de Goku e Vegeta inspira esta camiseta branca de Vegito. Uma escolha para quem quer levar a energia de Dragon Ball ao visual do dia a dia.'
        },

        'majin-boo': {
            nome: 'Camiseta Majin Boo',
            imagem: 'img/produtos/costa/bull-vers.webp',
            frente: 'img/produtos/frente/bu-branco-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Uma homenagem ao imprevisível Majin Boo, com a personalidade de Dragon Ball traduzida em uma peça streetwear cheia de atitude.'
        },

        'vegeta-branco': {
            nome: 'Camiseta Vegeta Branca',
            imagem: 'img/produtos/costa/vegeta-branco-costa.webp',
            frente: 'img/produtos/frente/vegita-puro-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A versão branca da camiseta Vegeta combina a presença do príncipe dos Saiyajins com um visual versátil e inspirado em Dragon Ball.'
        },

        'goku-instinto': {
            nome: 'Camiseta Goku Instinto Superior',
            imagem: 'img/produtos/costa/gokuSuperior-costa.webp',
            frente: 'img/produtos/frente/gokuUtra-preto-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Inspirada no Instinto Superior de Goku, esta camiseta traduz a busca pela superação em uma peça streetwear para fãs de Dragon Ball.'
        },

        'vegeta-classica': {
            nome: 'Camiseta Vegeta Clássica',
            imagem: 'img/produtos/costa/vegita-puro-costa.webp',
            frente: 'img/produtos/frente/vegita-puro-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A clássica personalidade de Vegeta inspira esta camiseta, ideal para quem curte referências marcantes de Dragon Ball e estilo urbano.'
        },

        'goku-v2-blue': {
            nome: 'Camiseta Goku Blue V2',
            imagem: 'img/produtos/costa/gokuV2-blue-costa.webp',
            frente: 'img/produtos/frente/goku-geral-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A segunda versão da camiseta Goku Blue celebra a energia do Super Saiyajin Blue com uma proposta visual inspirada no universo Dragon Ball.'
        },

        'goku-v1-branco': {
            nome: 'Camiseta Goku V1 Branca',
            imagem: 'img/produtos/costa/gokuV1-branco-costa.webp',
            frente: 'img/produtos/frente/goku-geral-branca-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A versão V1 branca de Goku reúne a essência de Dragon Ball e a versatilidade do streetwear em uma peça de visual expressivo.'
        },

        'goku-v2': {
            nome: 'Camiseta Goku V2',
            imagem: 'img/produtos/costa/gokuV2-costa.webp',
            frente: 'img/produtos/frente/goku-geral-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Uma nova interpretação de Goku em estilo streetwear. A versão V2 é uma escolha para quem carrega a paixão por Dragon Ball no dia a dia.'
        },

        'goku-v2-branco': {
            nome: 'Camiseta Goku V2 Branca',
            imagem: 'img/produtos/costa/gokuV2-branco-costa.webp',
            frente: 'img/produtos/frente/goku-geral-branca-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A versão branca da Goku V2 combina a energia do personagem com um visual claro e versátil, inspirado na cultura anime.'
        },

        'goku-v2-preta': {
            nome: 'Camiseta Goku V2 Preta',
            imagem: 'img/produtos/costa/gokuV2-preta-costa.webp',
            frente: 'img/produtos/frente/goku-geral-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Com base preta e temática de Goku, a versão V2 traz a identidade de Dragon Ball para combinações streetwear cheias de personalidade.'
        },

        'goku-v3-branco': {
            nome: 'Camiseta Goku V3 Branca',
            imagem: 'img/produtos/costa/gokuV3-branco-costa.webp',
            frente: 'img/produtos/frente/goku-geral-branca-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A terceira versão branca de Goku oferece outra interpretação do herói de Dragon Ball, com uma proposta urbana para fãs de anime.'
        },

        'long-v2-preta': {
            nome: 'Camiseta shenlong V2 Preta',
            imagem: 'img/produtos/costa/longV2-preta-costa.webp',
            frente: 'img/produtos/frente/longV2-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Inspirada no dragão Shenlong, esta versão V2 preta une a simbologia de Dragon Ball a um visual streetwear de forte personalidade.'
        },

        'long-v2': {
            nome: 'Camiseta shenlong V2',
            imagem: 'img/produtos/costa/longV2-costa.webp',
            frente: 'img/produtos/frente/longV2-branca-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A presença lendária de Shenlong inspira a versão V2 desta camiseta, uma peça que aproxima a cultura anime do estilo urbano.'
        },

        'long-v1': {
            nome: 'Camiseta shenlong V1',
            imagem: 'img/produtos/costa/longV1-costa.webp',
            frente: 'img/produtos/frente/longV2-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A versão V1 de Shenlong celebra o dragão lendário de Dragon Ball com uma estampa expressiva e identidade streetwear.'
        },

        'long-v1-branco': {
            nome: 'Camiseta shenlong V1 Branca',
            imagem: 'img/produtos/costa/longV1-branco-costa.webp',
            frente: 'img/produtos/frente/longV2-branca-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A versão branca de Shenlong V1 combina a referência ao dragão lendário com a versatilidade de uma camiseta clara.'
        },

        'broly-branco': {
            nome: 'Camiseta Broly Branca',
            imagem: 'img/produtos/costa/brolly-branco-costa.webp',
            frente: 'img/produtos/frente/brolly-branco-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'A força do lendário Super Saiyajin inspira esta versão branca de Broly, trazendo a personalidade de Dragon Ball para o visual urbano.'
        },

        'mestre-bomba': {
            nome: 'Camiseta Mestre Kame Bombado',
            imagem: 'img/produtos/costa/mestreBomba-costa.webp',
            frente: 'img/produtos/frente/mestreBomba-preta-frente.webp',
            categoria: 'Dragon Ball',
            descricao: 'Inspirada na versão musculosa do Mestre Kame, esta camiseta mistura a irreverência de Dragon Ball com uma proposta cheia de atitude.'
        },

        // ONE PIECE

        luffy: {
            nome: 'Camiseta Monkey D. Luffy',
            imagem: 'img/produtos/costa/Luffy-vers.webp',
            frente: 'img/produtos/frente/luffy-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'Inspirada no capitão dos Chapéus de Palha, esta camiseta Luffy carrega o espírito de liberdade e aventura de One Piece para o streetwear.'
        },

        zoro: {
            nome: 'Camiseta Roronoa Zoro',
            imagem: 'img/produtos/costa/Zoro-vers.webp',
            frente: 'img/produtos/frente/zoro-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'A determinação do espadachim Roronoa Zoro inspira esta camiseta, uma escolha para fãs de One Piece que valorizam atitude e personalidade.'
        },

        sanji: {
            nome: 'Camiseta Vinsmoke Sanji',
            imagem: 'img/produtos/costa/Sanji-vers.webp',
            frente: 'img/produtos/frente/sanji-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'Inspirada no cozinheiro dos Chapéus de Palha, esta camiseta Sanji combina a personalidade do personagem com um visual streetwear.'
        },

        ace: {
            nome: 'Camiseta Portgas D. Ace',
            imagem: 'img/produtos/costa/Ace-vers.webp',
            frente: 'img/produtos/frente/ace-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'A energia de Portgas D. Ace inspira esta camiseta, uma homenagem ao espírito de aventura e à intensidade do universo One Piece.'
        },

        brook: {
            nome: 'Camiseta Brook',
            imagem: 'img/produtos/costa/Brook-vers.webp',
            frente: 'img/produtos/frente/brook-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'Com inspiração no músico dos Chapéus de Palha, esta camiseta Brook reúne a irreverência de One Piece e a identidade do streetwear.'
        },

        law: {
            nome: 'Camiseta Trafalgar Law',
            imagem: 'img/produtos/costa/Law-vers.webp',
            frente: 'img/produtos/frente/law-preta-frente.webp',
            categoria: 'One Piece',
            descricao: 'Inspirada no capitão dos Piratas Heart, Trafalgar Law, esta camiseta traz o universo One Piece para um visual urbano cheio de personalidade.'
        },

        // GAMES

        'bob-gta': {
            nome: 'Camiseta Bob Esponja GTA (Branca)',
            imagem: 'img/produtos/costa/Bob Esponja em GTA-vres.webp',
            frente: 'img/produtos/frente/bob-gangue-preta-frente.webp',
            categoria: 'Games',
            descricao: 'Esta camiseta branca mistura o humor de Bob Esponja com referências à cultura dos games e uma proposta streetwear irreverente.'
        },

        'bob-vice': {
            nome: 'Camiseta Bob Esponja Vice Bikini',
            imagem: 'img/produtos/costa/Bob Esponja Vice Bikini-vers.webp',
            frente: 'img/produtos/frente/bob-gangue-preta-frente.webp',
            categoria: 'Games',
            descricao: 'O universo de Bob Esponja encontra a estética urbana dos games na camiseta Vice Bikini, com uma proposta divertida e cheia de atitude.'
        },

        'patrick-gta': {
            nome: 'Camiseta Patrick Vice Bikini',
            imagem: 'img/produtos/costa/patrick-vers.webp',
            frente: 'img/produtos/frente/patrick-preta-frente.webp',
            categoria: 'Games',
            descricao: 'Patrick ganha uma interpretação inspirada na cultura dos games nesta camiseta Vice Bikini, ideal para looks streetwear descontraídos.'
        },

        'bob-grupo': {
            nome: 'Camiseta Turma do Bob Esponja',
            imagem: 'img/produtos/costa/bob-grupo-costa.webp',
            frente: 'img/produtos/frente/Bob-preta-frente.webp',
            categoria: 'Games',
            descricao: 'A turma de Bob Esponja inspira esta camiseta que reúne nostalgia, humor e referências à cultura pop em uma proposta urbana.'
        },

        // SUPER GIRLS DROP

        'grupo-sp': {
            nome: 'Camiseta Meninas Superpoderosas',
            imagem: 'img/produtos/costa/grupo-sp-costa.webp',
            frente: 'img/produtos/frente/meninas-poderosas-preta-frente.webp',
            categoria: 'Super Girls Drop',
            descricao: 'Inspirada nas Meninas Superpoderosas, esta camiseta reúne a personalidade do trio em uma peça que combina nostalgia e streetwear.'
        },

        florzinha: {
            nome: 'Camiseta Florzinha',
            imagem: 'img/produtos/costa/florzinha-costa.webp',
            frente: 'img/produtos/frente/florzinha-preta-frente.webp',
            categoria: 'Super Girls Drop',
            descricao: 'A liderança e a determinação de Florzinha inspiram esta camiseta da coleção Super Girls Drop, com uma proposta urbana cheia de personalidade.'
        },

        docinho: {
            nome: 'Camiseta Docinho',
            imagem: 'img/produtos/costa/Docinho-vers.webp',
            frente: 'img/produtos/frente/Docinho-preta-frente.webp',
            categoria: 'Super Girls Drop',
            descricao: 'A atitude de Docinho ganha destaque nesta camiseta da coleção Super Girls Drop, unindo nostalgia e estilo streetwear.'
        },

        lindinha: {
            nome: 'Camiseta Lindinha',
            imagem: 'img/produtos/costa/lindinha-costa.webp',
            frente: 'img/produtos/frente/lindinha-preta-frente.webp',
            categoria: 'Super Girls Drop',
            descricao: 'A personalidade de Lindinha inspira esta camiseta da coleção Super Girls Drop, que combina delicadeza e referências à cultura pop.'
        },

        'macaco-louco': {
            nome: 'Camiseta Macaco Louco',
            imagem: 'img/produtos/costa/macacoLouco-costa.webp',
            frente: 'img/produtos/frente/macacoLouco-preta-frente.webp',
            categoria: 'Super Girls Drop',
            descricao: 'Inspirada no vilão Macaco Louco, esta camiseta traz o humor e a nostalgia das Meninas Superpoderosas para o streetwear.'
        },

        // TREINO FOFA

        'hello-kitty-branca': {
            nome: 'Camiseta Hello Kitty Branca',
            imagem: 'img/produtos/costa/hellokitty-branco-costa.webp',
            frente: 'img/produtos/frente/hellokitty-branco-frente.webp',
            categoria: 'Treino Fofa',
            descricao: 'A temática Hello Kitty em uma camiseta branca que une referências fofas e uma proposta descontraída da coleção Treino Fofa.'
        },

        'hello-kitty': {
            nome: 'Camiseta Hello Kitty',
            imagem: 'img/produtos/costa/helloKitty-costa.webp',
            frente: 'img/produtos/frente/hellokitty-preta-frente.webp',
            categoria: 'Treino Fofa',
            descricao: 'A clássica Hello Kitty inspira esta camiseta da coleção Treino Fofa, combinando a cultura pop com um visual cheio de personalidade.'
        },

        'hello-kitty-rosa': {
            nome: 'Camiseta Hello Kitty Rosa',
            imagem: 'img/produtos/costa/helloKitty-rosa-costa.webp',
            frente: 'img/produtos/frente/hellokitty-rosa-frente.webp',
            categoria: 'Treino Fofa',
            descricao: 'A versão rosa de Hello Kitty traz uma proposta divertida e delicada à coleção Treino Fofa, para combinar com seu estilo.'
        },


        // BLACK CLOVER

        yami: {
            nome: 'Camiseta Yami Sukehiro',
            imagem: 'img/produtos/costa/yami-costa.jpg',
            frente: 'img/produtos/frente/yami-preta-frente.webp',
            categoria: 'Black Clover',
            descricao: 'A personalidade do capitão dos Touros Negros, Yami Sukehiro, inspira esta camiseta streetwear da coleção Black Clover.'
        },

        magna: {
            nome: 'Camiseta Magna Swing',
            imagem: 'img/produtos/costa/magna-costa.webp',
            frente: 'img/produtos/frente/magna-preta-frente.webp',
            categoria: 'Black Clover',
            descricao: 'A energia e a determinação de Magna Swing inspiram esta camiseta da coleção Black Clover, criada para quem gosta de referências ao anime.'
        },

        // JUJUTSU KAISEN

        sukuna: {
            nome: 'Camiseta Ryomen Sukuna',
            imagem: 'img/produtos/costa/sukuna-preta-costa.webp',
            frente: 'img/produtos/frente/sukuna-preta-frente.webp',
            categoria: 'Jujutsu Kaisen',
            descricao: 'Inspirada no Rei das Maldições, esta camiseta Sukuna traz a intensidade do universo Jujutsu Kaisen para um visual streetwear marcante.'
        },

        gojo: {
            nome: 'Camiseta Satoru Gojo',
            imagem: 'img/produtos/costa/gojo-costa.webp',
            frente: 'img/produtos/frente/gojo-preta-frente.webp',
            categoria: 'Jujutsu Kaisen',
            descricao: 'A personalidade de Satoru Gojo inspira esta camiseta, que reúne referências a Jujutsu Kaisen e a atitude da moda urbana.'
        },

        // MODO HERÓI

        destino: {
            nome: 'Camiseta Senhor Destino',
            imagem: 'img/produtos/costa/destino-costa.webp',
            frente: 'img/produtos/frente/preta.webp',
            categoria: 'Modo Herói',
            descricao: 'Inspirada no universo místico do Senhor Destino, esta camiseta da coleção Modo Herói reúne referências aos quadrinhos e estilo urbano.'
        },

        // POP CULTURE / OUTROS UNIVERSOS

        luta: {
            nome: 'Camiseta limits',
            imagem: 'img/produtos/costa/luta-vers.webp',
            categoria: 'Pop Culture',
            descricao: 'A camiseta Limits traz uma temática de luta e superação para a coleção Pop Culture, com uma proposta streetwear cheia de atitude.'
        },

        'escanor-v1': {
            nome: 'Camiseta escanor atr v1',
            imagem: 'img/produtos/costa/escanos- V1-costa.webp',
            frente: 'img/produtos/frente/escanor-geral-frente.webp',
            categoria: 'nanatsu',
            descricao: 'Inspirada na presença imponente de Escanor, esta camiseta V1 aproxima o universo dos animes do streetwear e celebra a autoconfiança.'
        },

        'escanor-v2': {
            nome: 'Camiseta escanor atr v2',
            imagem: 'img/produtos/costa/escanor-v2-costa.webp',
            frente: 'img/produtos/frente/escanor-geral-frente.webp',
            categoria: 'nanatsu',
            descricao: 'A segunda versão de Escanor apresenta outra interpretação do personagem em uma peça streetwear com referências à força e à superação.'
        },

        pantera: {
            nome: 'pantera humilde',
            imagem: 'img/produtos/costa/pantera.webp',
            categoria: 'pop cultural',
            descricao: 'A Pantera Humilde representa força, atitude e autenticidade. Com uma estampa marcante e identidade streetwear, é a escolha ideal para quem valoriza personalidade e carrega a humildade como essência, sem deixar de ser imponente.'
        },
        // ARQUIVOS DO ARTISTA

        ban: {
            nome: 'Camiseta Ban',
            imagem: 'img/produtos/arquivo-do-artista/costa/ban-preta-costa.webp',
            frente: 'img/produtos/arquivo-do-artista/frente/ban-preta-frente.webp',
            categoria: 'Arquivos do Artista',
            descricao: 'Inspirada em Ban, o Pecado da Ganância de Nanatsu no Taizai, esta camiseta representa resistência, liberdade e atitude. Uma peça streetwear para quem valoriza autenticidade e personalidade.'
        },

        meliodas: {
            nome: 'Camiseta Meliodas',
            imagem: 'img/produtos/arquivo-do-artista/costa/meliodas-preta-costa.webp',
            frente: 'img/produtos/arquivo-do-artista/frente/meliodas-preta-frente.webp',
            categoria: 'Arquivos do Artista',
            descricao: 'Inspirada em Meliodas, o capitão dos Sete Pecados Capitais, esta camiseta representa poder, determinação e superação. Uma combinação entre o universo de Nanatsu no Taizai e a identidade streetwear da Sempre Humilde.'
        },

        yugiho: {
            nome: 'Camiseta Yu-Gi-Oh!',
            imagem: 'img/produtos/arquivo-do-artista/costa/yugiho-preta-costa.webp',
            frente: 'img/produtos/arquivo-do-artista/frente/yugiho-preta-frente.webp',
            categoria: 'Arquivos do Artista',
            descricao: 'Inspirada no universo de Yu-Gi-Oh!, esta camiseta reúne nostalgia, estratégia e personalidade. Uma homenagem aos clássicos duelos que marcaram gerações, combinando cultura anime e moda urbana.'
        },

        eletric: {
            nome: 'Camiseta Electric',
            imagem: 'img/produtos/arquivo-do-artista/costa/electric-preta-costa.webp',
            frente: 'img/produtos/arquivo-do-artista/frente/electric-preta-frente.webp',
            categoria: 'Arquivos do Artista',
            descricao: 'A camiseta Electric transmite energia, intensidade e autenticidade. Com uma proposta streetwear cheia de atitude, é ideal para quem busca expressar sua personalidade através da moda urbana.'
        }


    }

    const produtoSelecionado = produto[idProduto]

    if (!produtoSelecionado) {
        return
    }

    nomeProduto.textContent = produtoSelecionado.nome
    categoriaProduto.textContent = produtoSelecionado.categoria

    imgCosta.src = produtoSelecionado.imagem
    imgCosta.alt = produtoSelecionado.nome

    if (desProdutos) {
        desProdutos.textContent = produtoSelecionado.descricao || ''
    }

    if (produtoSelecionado.frente) {

        imgFrente.src = produtoSelecionado.frente
        imgFrente.alt = `${produtoSelecionado.nome} - frente`

    } else {

        imgFrente.remove()

    }

    botaoModelo.forEach((botao) => {

        botao.addEventListener('click', () => {

            const preco = botao.getAttribute('data-preco')

            precoProdutoAtual.textContent = Number(preco).toLocaleString('pt-br', {
                style: 'currency',
                currency: 'BRL'
            })

            botaoAdicionar.setAttribute('data-preco', preco)

            const nomeModelagem = botao.getAttribute('data-nome')

            botaoAdicionar.setAttribute(
                'data-nome',
                `${produtoSelecionado.nome} - ${nomeModelagem}`
            )

            botaoModelo.forEach((item) => {
                item.classList.remove('ativo')
            })

            botao.classList.add('ativo')

        })

    })

    if (botaoVSelecionado) {

        const precoInicial = botaoVSelecionado.getAttribute('data-preco')

        const valorInicial = Number(precoInicial).toLocaleString('pt-br', {
            style: 'currency',
            currency: 'BRL'
        })

        precoProdutoAtual.textContent = valorInicial

        const nomeInicial = botaoVSelecionado.getAttribute('data-nome')

        botaoAdicionar.setAttribute(
            'data-nome',
            `${produtoSelecionado.nome} - ${nomeInicial}`
        )

        botaoAdicionar.setAttribute('data-preco', precoInicial)

    }
}