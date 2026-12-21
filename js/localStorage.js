export default function saveLocal(produtos) {
    localStorage.setItem('carrinho', JSON.stringify(produtos))


}
export function carregamentoLocal() {
    const dados = localStorage.getItem('carrinho')
    return JSON.parse(dados) || []
}


