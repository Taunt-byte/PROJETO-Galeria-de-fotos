/*
 * Lista de fotos da galeria.
 *
 * Para adicionar uma foto nova:
 *   1. Coloque o arquivo de imagem na pasta "imgs/"
 *   2. Adicione um item nesta lista
 *
 * Campos:
 *   src    -> caminho da imagem
 *   title  -> legenda mostrada na foto
 *   city   -> cidade (cria o botão de filtro automaticamente)
 *   shape  -> formato do card no mosaico: "tall" (alto), "wide" (baixo) ou "square"
 */
const PHOTOS = [
    { src: 'imgs/ny4.png',      title: 'Estátua da Liberdade',              city: 'New York',       shape: 'tall' },
    { src: 'imgs/rj1.png',      title: 'Pão de Açúcar visto de Botafogo',   city: 'Rio de Janeiro', shape: 'wide' },
    { src: 'imgs/ny2.png',      title: 'Veleiro em frente a Manhattan',     city: 'New York',       shape: 'square' },
    { src: 'imgs/floripa1.png', title: 'Calçadão no Centro',                city: 'Florianópolis',  shape: 'wide' },
    { src: 'imgs/ny1.png',      title: 'Museu de História Natural',         city: 'New York',       shape: 'tall' },
    { src: 'imgs/ny3.png',      title: 'Central Park lá do alto',           city: 'New York',       shape: 'wide' },
    { src: 'imgs/rj1.png',      title: 'Baía de Guanabara',                 city: 'Rio de Janeiro', shape: 'tall' },
    { src: 'imgs/floripa1.png', title: 'Fim de tarde no Centro',            city: 'Florianópolis',  shape: 'square' }
]
