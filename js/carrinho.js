import outsideclick from "./outside-click.js";

export default function carrinho() {
    const Carrinho = document.querySelector('[data-carrinho="carrinho"]');
    const ProdutosCarrinho = document.querySelector('[data-menu-carrinho="carrinho"]');
    const fechar = document.querySelector('[data-fechar-carrinho="fecharCarrinho"]');

    function abrirCarrinho(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        Carrinho.classList.add('ativo');
        ProdutosCarrinho.classList.add('ativo');
        outsideclick(ProdutosCarrinho, ['click', 'touchstart'], () => {
            fecharCarrinho();
        });
    }

    function fecharCarrinho() {
        Carrinho.classList.remove('ativo');
        ProdutosCarrinho.classList.remove('ativo');
        ProdutosCarrinho.removeAttribute('data-outside');
    }

    Carrinho.addEventListener('click', abrirCarrinho);
    fechar.addEventListener('click', fecharCarrinho);
    return abrirCarrinho

    // const tamanho = document.querySelectorAll('[data-tamanho]');
    // const comprar = document.querySelectorAll('[data-comprar]');
    // const ItensLista = document.querySelector('[data-itens-carrinho]');
    // const totalValor = document.querySelector('[data-total]');
    // const contadorItens = document.querySelector('[data-carrinho-contador]');
    // const finalizarbtn = document.querySelector('[data-finalizar-botao]')
    // let itens = JSON.parse(localStorage.getItem('carrinho_sempre_humilde')) || [];

    // tamanho.forEach((botao) => {
    //     botao.addEventListener('click', () => {
    //         const caixa = botao.closest('.tamanhos');
    //         caixa.querySelectorAll('[data-tamanho]').forEach((btn) => {
    //             btn.classList.remove('ativo');
    //         });
    //         botao.classList.add('ativo');
    //     });
    // });

    // comprar.forEach((botaoComprar) => {
    //     botaoComprar.addEventListener('click', (event) => {
    //         event.stopPropagation();
    //         const card = botaoComprar.closest('.produto-card');
    //         const nome = botaoComprar.dataset.nome;
    //         const preco = Number(botaoComprar.dataset.preco);
    //         const img = card.querySelector('.produto-img img').src;
    //         const tamanhoAtivo = card.querySelector('[data-tamanho].ativo');
    //         const tamanhoEscolhido = tamanhoAtivo ? tamanhoAtivo.dataset.tamanho : 'M';

    //         const itemExistente = itens.find(
    //             (item) => item.nome === nome && item.tamanho === tamanhoEscolhido
    //         );

    //         if (itemExistente) {
    //             itemExistente.quantidade += 1;
    //         } else {
    //             itens.push({ nome, preco, img, tamanho: tamanhoEscolhido, quantidade: 1 });
    //         }

    //         atualizarCarrinho();
    //         abrirCarrinho(event);
    //     });
    // });

    // function atualizarCarrinho() {
    //     if (itens.length === 0) {
    //         ItensLista.innerHTML = '<p style="color: var(--cinza); text-align: center; margin-top: 2rem;">Seu carrinho está vazio.</p>';
    //     } else {
    //         ItensLista.innerHTML = itens.map((item, index) => {
    //             return `
    //                 <div class="carrinho-itens">
    //                     <img src="${item.img}" alt="${item.nome}">

    //                     <button type="button" class="carrinho-produto-remover" data-remover="${index}" aria-label="Remover item">
    //                         <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    //                             <polyline points="3 6 5 6 21 6"></polyline>
    //                             <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    //                             <line x1="10" y1="11" x2="10" y2="17"></line>
    //                             <line x1="14" y1="11" x2="14" y2="17"></line>
    //                         </svg>
    //                     </button>

    //                     <div class="carrinho-produto-infor">
    //                         <h3>${item.nome}</h3>
    //                         <p class="carrinho-item-tamanho">Tamanho: ${item.tamanho}</p>
    //                         <span class="carrinho-item-preco">R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>

    //                         <div class="carrinho-produtos-acoes">
    //                             <div class="carrinho-produtos-quantidade">
    //                                 <button type="button" data-diminuir="${index}">-</button>
    //                                 <span>${item.quantidade}</span>
    //                                 <button type="button" data-aumentar="${index}">+</button>
    //                             </div>
    //                         </div>
    //                     </div>
    //                 </div>
    //             `;
    //         }).join('');
    //     }

    //     const total = itens.reduce((acc, item) => {
    //         return acc + item.preco * item.quantidade;
    //     }, 0);
    //     totalValor.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    //     const totalPecas = itens.reduce((acc, item) => {
    //         return acc + item.quantidade;
    //     }, 0);
    //     contadorItens.textContent = totalPecas;
    //     localStorage.setItem('carrinho_sempre_humilde', JSON.stringify(itens));
    // }

    // ItensLista.addEventListener('click', (event) => {
    //     event.stopPropagation();
    //     const alvo = event.target.closest('button');
    //     if (!alvo) return;

    //     if (alvo.dataset.aumentar !== undefined) {
    //         const index = Number(alvo.dataset.aumentar);
    //         itens[index].quantidade += 1;
    //         atualizarCarrinho();
    //     } else if (alvo.dataset.diminuir !== undefined) {
    //         const index = Number(alvo.dataset.diminuir);
    //         if (itens[index].quantidade > 1) {
    //             itens[index].quantidade -= 1;
    //         } else {
    //             itens.splice(index, 1);
    //         }
    //         atualizarCarrinho();
    //     } else if (alvo.dataset.remover !== undefined) {
    //         const index = Number(alvo.dataset.remover);
    //         itens.splice(index, 1);
    //         atualizarCarrinho();
    //     }
    // });


    // finalizarbtn.addEventListener('click', () => {
    //     if (itens.length === 0) {
    //         alert('Seu carrinho está vazio! Adicione uma camiseta antes de finalizar.');
    //         return;
    //     }

    //     const numeroWhatsApp = '5581988334859';

    //     const listaTexto = itens.map((item) => {
    //         const subtotal = (item.preco * item.quantidade).toFixed(2).replace('.', ',');
    //         return `• ${item.quantidade}x ${item.nome} (Tam: ${item.tamanho}) - R$ ${subtotal}`;
    //     }).join('\n');

    //     const total = itens.reduce((acc, item) => {
    //         return acc + item.preco * item.quantidade;
    //     }, 0);
    //     const totalFormatado = total.toFixed(2).replace('.', ',');

    //     const mensagem = `Olá! Gostaria de fazer o seguinte pedido na *Sempre Humilde*:\n\n${listaTexto}\n\n*Total: R$ ${totalFormatado}*`;

    //     const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    //     window.open(url, '_blank');
    // });
    // atualizarCarrinho();
}