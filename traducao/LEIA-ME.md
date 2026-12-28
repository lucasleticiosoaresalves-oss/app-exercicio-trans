# Tradução do Norte para inglês

O app mostra o inglês trocando cada **trecho de texto da tela** pelo que está
em `en.csv`. Quem escolhe inglês no Perfil baixa o `en.js`; os textos sem
tradução continuam em português, então dá para traduzir aos poucos.

## Como traduzir

1. Abra `en.csv` no Google Planilhas (Arquivo > Importar) ou no Excel.
2. Preencha a coluna **traducao**. As outras são só para você se orientar:
   - **chave**: o texto em português, como aparece no app.
   - **vezes**: quantas vezes ele apareceu nas telas testadas.
   - **onde**: onde foi visto (`inicio`, `treino`, `nutri`, `cuidados`,
     `perfil`, `receita`, `exercicio`…). As linhas já estão na ordem em que
     vale traduzir: primeiro o que a pessoa vê logo ao abrir o app.
3. Salve como CSV (UTF-8) por cima de `en.csv` e rode, na pasta do projeto:

   ```
   node traducao/gerar-en.mjs
   ```

   O script confere cada linha e gera o `en.js`. Se algo estiver errado,
   ele diz qual linha corrigir e **não** gera o arquivo.

## Texto de saúde: só entra depois de revisado

As linhas com `saude` na coluna **revisar** (hormônios, doses, suplementos,
alimentação, segurança, crise) **não entram no en.js** enquanto a coluna
**revisado** estiver vazia. Quem é da área (nutricionista, personal, médico,
psicólogo) confere a tradução e escreve `ok` em **revisado**; na próxima vez
que o `gerar-en.mjs` rodar, a linha entra. Até lá o texto continua em
português na tela, o que é mais seguro que um inglês sem conferência.

Há também a marca `regional` na coluna **revisar**: textos sobre serviços,
leis, telefones e preços do Brasil (CVV 188, SAMU, SUS, Anvisa, R$, guiahrt).
Traduzidos ao pé da letra eles confundem quem usa o app em outro país. Antes
de entrar no en.js, cada um precisa ser **adaptado** ao país do público
(por exemplo, o telefone de crise local) e marcado `ok` em **revisado**.

Decisão tomada em 27/12/2026: as 435 linhas de saúde que estavam retidas foram
**liberadas sem revisão externa**, por decisão de quem é dono do app. Elas
ficaram com `ok (autor)` em **revisado**, para dar para separar depois as que
um profissional já conferiu (`ok`) das que não. A lista delas está em
`REVISAO.md`. Linhas de saúde **novas** continuam seguindo a regra acima.

Decisão tomada: o inglês atende um público **global**. Por isso o que é do
Brasil fica com o escopo explícito ("in Brazil") e crise e emergência apontam
para findahelpline.com e para o número de emergência local, com o CVV 188 e o
SAMU só como referência no Brasil. As linhas `regional` atuais já foram
adaptadas e liberadas; use esse mesmo critério nas novas.

Para ver tudo, inclusive o que ainda não foi revisado, só para testar:
`node traducao/gerar-en.mjs --incluir-saude` (não publique esse en.js).

## Regras

- **`{0}`, `{1}`…** são números ou valores que o app coloca na frase.
  Mantenha todos, na ordem que o inglês pedir.
  `Semana {0} de {1}` → `Week {0} of {1}`
- **`<0>…</0>`** é uma parte do texto em negrito ou link. Mantenha todas.
  `Ligue <0>188</0>` → `Call <0>988</0>`
- Texto de saúde (hormônios, doses, suplementos, segurança): peça revisão a
  alguém da área antes de publicar.
- Telefones e serviços do Brasil (CVV 188, SAMU 192, SUS…) precisam de um
  equivalente do país do público, não de tradução literal.
- Linhas sem tradução ficam em português. Não precisa preencher tudo.

## Para quem mexe no código

- **Texto estático ou só com números** (`toast('Guardado')`, `'<n> itens'`): o
  tradutor de tela pega sozinho. Basta a linha no `en.csv`, com `{0}` no lugar
  dos números.
- **Texto com nome no meio** (`'Apagado: '+nome`): use `T('Apagado: {0}',[nome])`
  e a mesma frase com `{0}` no `en.csv`. Sem isso o nome ficaria sem tradução
  ou a frase não casaria com nenhuma linha.
- **Singular e plural** são linhas separadas (`{0} dia` e `{0} dias`): traduza
  as duas.
- **Frase montada por pedaços** (como a "Leitura do período"): passe cada
  pedaço por `T()`. Um parágrafo único com combinações nunca casa com o CSV.
- Para achar o que ainda falta em inglês, abra o app em inglês, navegue pelas
  telas e digite `TR_FALTA` no console do navegador: ele lista cada texto sem
  tradução. Textos que só aparecem em certas condições (um aviso depois de
  semanas de humor baixo, uma mensagem de erro) precisam ser provocados.
- Unidades ficam em kg e cm, que servem à maior parte do mundo. Libra e polegada
  seriam um recurso novo (escolha no Perfil e conversão nas contas), não só
  tradução.

## Vídeos de treino em inglês

Os vídeos de treino têm uma versão própria em inglês, que não passa pelo
`en.csv`: fica no `index.html`, na constante `ENVID`, logo depois de
`Object.assign(EXVID,EXVID_NOVOS)`. Em português nada dela é lida.

- `ENVID.grupo` espelha `EXVID` (um vídeo por grupo de movimento, 29 grupos).
- `ENVID.lista` espelha `VIDEOS` (musculação, calistenia, progressões, casa).
- `ENVID.ex` liga o nome de um exercício a um vídeo dele, por expressão
  regular sobre o nome sem acento e em minúsculas. Vale a primeira que casar.
- Sem vídeo próprio do exercício, mostra o vídeo do grupo em inglês. Os bi-sets
  continuam com os dois vídeos em português.
- Receitas, voz, pele, cabelo e aparência continuam com os vídeos em português.
- O texto em volta dos vídeos de `ENVID` é escrito direto em inglês e leva
  `translate="no"`, para o tradutor de tela não contar como texto faltando.
- Todo id novo deve ser conferido antes no oEmbed do YouTube
  (`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json`):
  200 quer dizer que existe e pode tocar fora do site.

## Frases montadas com um nome no meio

Frases como "Marcar Vitamina de caju como favorita", "falta: Mamão, Cenoura" ou
"Remover Panqueca de Jantar" juntam um molde com um nome que vem de outra
tabela. A frase inteira nunca está no `en.csv`, e nem dá para listar todas as
combinações. Por isso o tradutor de tela tem `TR_MODELOS` (no `index.html`, logo
antes de `_trAplica`): cada molde traduz só a moldura e busca o nome no
dicionário. Se algum nome não estiver traduzido, o molde não se aplica e a frase
fica como estava (e entra em `TR_FALTA`), em vez de sair metade em cada idioma.

- Para um molde novo, acrescente uma linha em `TR_MODELOS`. O modo `'cru'` deixa
  o pedaço como está (título de vídeo, data) e `'lista'` traduz cada item de
  "A, B e C".
- Quando a frase em inglês já é montada com `T()` e leva um nome em português
  (`T('Apagado: {0}',[nome])`), passe o nome por `T()` também: `T(nome)`.
- Rótulos da semana ("Segunda, 28 de dezembro: Treino A, hoje, concluído") têm
  uma linha por combinação de nome, "hoje" e "concluído". Se criar uma sessão de
  treino nova, acrescente as quatro combinações.

## Como achar o que falta

`TR_FALTA` só lista o que apareceu na tela. Telas fundas (folhas de evidência,
lista de compras, receitas, higiene, voz) só aparecem se alguém abrir. Para achar
as lacunas sem depender de sorte: abra o app em inglês com dados de teste, clique
em cada botão que não apague nada (cada tela e cada folha) e leia `TR_FALTA` no
fim. Repita com perfis diferentes (trilha, objetivo, local de treino, fase) e com
cada sessão do plano (`Object.keys(W)`), porque o texto muda com o perfil.
Títulos de vídeo de receita, voz, pele e cabelo continuam em português de
propósito e aparecem na lista; ignore-os.
