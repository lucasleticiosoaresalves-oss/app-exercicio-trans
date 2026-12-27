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
