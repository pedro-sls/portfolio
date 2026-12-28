# 0002: Identidade visual e movimento

## Contexto

A primeira versão era estática e usava uma paleta escura genérica. O protótipo
do fluxo interativo foi aprovado, com dois pedidos: mais movimento e cores que
sejam do Pedro, não de um modelo pronto.

## Decisão

A identidade vem de João Pessoa, cidade do Pedro e ponto mais a leste das
Américas continentais.

### Cores

| Nome | Hex | Origem e papel |
| --- | --- | --- |
| Tinta | `#10264A` | Mar fundo. Texto e áreas escuras |
| Mar | `#00707A` | Tambaú. Seções e ações secundárias |
| Falésia | `#C4432B` | Barreira do Cabo Branco. Ação principal |
| Sol | `#FFC233` | Destaque, dado em movimento |
| Espuma | `#F3FAF8` | Fundo claro das seções |

O céu do topo usa faixas chapadas (sem degradê), conforme a hora:

| Momento | Hora local | Faixas, de cima para baixo |
| --- | --- | --- |
| Amanhecer | 5h às 6h59 | `#FF9E7A` `#FFC28A` `#FFE0A3` |
| Dia | 7h às 15h59 | `#4FB8E8` `#86D0EE` `#C3E8F2` |
| Entardecer | 16h às 17h59 | `#5B2A6E` `#B93A5C` `#FF8B4A` |
| Noite | 18h às 4h59 | `#0F1B45` `#1B2C66` `#2C4488` |

O momento inicial é calculado no servidor com o fuso `America/Fortaleza`, para
não piscar ao carregar.

### Cena do topo

Paisagem de formas chapadas atrás do fluxo: céu em faixas, sol ou lua, mar com
ondas em movimento lento e a falésia vermelha. A posição do sol segue a hora. O
visitante pode mudar a hora por um controle acessível, e a cena responde na
hora. O fluxo continua sendo o protagonista.

### Clima

A cena mostra o tempo real de João Pessoa ou, a pedido, o de quem visita. Céu
fechado troca as faixas por versões acinzentadas, claras de dia e escuras à
noite para manter o contraste. Chuva, neve, neblina e raio usam formas chapadas.
O raio aparece uma vez a cada 9 segundos e a tela não pisca. Com chuva, neblina
ou trovoada, o farol acende.

### Movimento

1. O título usa a fonte variável Anybody: a largura das letras se acomoda ao
   carregar e reage ao ponteiro.
2. Depois da primeira execução, dados continuam circulando pelo fluxo em ritmo
   calmo.
3. Um fio sai do fluxo e desce pela página, desenhado pela rolagem, ligando as
   seções como se cada uma fosse um bloco.
4. Cada demonstração de projeto se apresenta sozinha uma vez ao entrar na tela
   e para assim que o visitante interage.
5. Na seção sobre o Pedro, a foto nasce do mar como o sol e uma bola na areia
   aceita embaixadinhas. A bola só quica sozinha uma vez, ao aparecer.

Fora do escopo: aparição genérica de "subir e surgir" em toda seção, elevação
de cartões ao passar o mouse, degradês decorativos.

### Requisitos

- `prefers-reduced-motion`: sem movimento automático, com todo o conteúdo visível.
- Conteúdo visível sem JavaScript e antes da hidratação.
- Animar somente `transform`, `opacity`, `clip-path`, traço de SVG e eixos da
  fonte. Pausar o que estiver fora da tela. Exceções, por serem pequenas ou
  únicas: `offset-distance` nos pacotes, largura da barra do MeuSaldo, posição
  da ponta do fio e a cor da foto.
- Contraste AA em todos os momentos do céu, inclusive nos rótulos do fluxo.
- Teclado, foco visível e larguras a partir de 360 px.
- Português com acentos e inglês, ambos completos.

## Consequências

A paleta passa a ter origem explicável e o topo muda conforme a hora da visita.
Em troca, o contraste precisa ser verificado em quatro momentos, não em um.
