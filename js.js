import menuMobile from "./js/menuMobile.js";
import dropdownMenu from "./js/dropdown-menu.js";
import carrinho from "./js/carrinho.js";
import carrinhoProdutos from "./js/carrinhoProdutos.js";
import detalhes from "./js/produto-detalhes.js";
import efeitoImagem from "./js/efeito-imagens.js";
import inicioCarrosselDrop from "./js/carrossel-drop.js";
import zoomProdutos from "./js/zoomProdutos.js";
import filtroProdutos from "./js/filtro-produtos.js";

inicioCarrosselDrop()
menuMobile()
dropdownMenu()
const abrirCarrinho = carrinho()
carrinhoProdutos(abrirCarrinho)
efeitoImagem()
detalhes()
zoomProdutos()
filtroProdutos()


