# Revisão do inglês — texto de saúde publicado sem revisão externa

Estas **435 linhas** de saúde **já estão no `en.js`**: o dono do app decidiu publicá-las em 27/12/2026 sem revisão de profissional. Ficaram com `ok (autor)` na coluna **revisado**. Esta lista serve para uma conferência futura: quando alguém da área ler uma linha e achar certa, troque para `ok` (ou corrija a coluna **traducao**) e rode `node traducao/gerar-en.mjs`.

As linhas do Brasil (CVV, SUS, Anvisa, preços) já foram adaptadas para público **global** e liberadas: o escopo "Brasil" ficou explícito e os trechos de crise e emergência apontam para findahelpline.com e para o número de emergência local, mantendo o CVV 188 e o SAMU como referência no Brasil.

## Textos de crise já liberados (vale uma leitura de quem revisa)

Estão no `en.csv` com `ok` em **revisado**. Procure por "findahelpline" na coluna **traducao**: são os cartões de humor, de transtorno alimentar, de meta de peso baixa, a tela de nascimento, a lista de direitos e serviços e o texto da aba Ciência.

## Como conferir depois

1. Leia o par PT → EN abaixo. O número é a **linha no `traducao/en.csv`** (contando o cabeçalho como linha 1).
2. Se a tradução está correta e clara, escreva `ok` na coluna **revisado** dessa linha. Se precisa mudar, corrija a coluna **traducao** e escreva `ok`.
3. Rode `node traducao/gerar-en.mjs` para o `en.js` pegar a correção.

## Resumo

| Área | Linhas | Quem deveria revisar |
|---|---:|---|
| Cuidados (pele, voz, hormônios, higiene, humor) | 139 | médica(o) endocrinologista ou profissional de saúde trans |
| Comida (cardápio, nutrientes, alergias, receitas) | 120 | nutricionista |
| Treino e progresso | 71 | educador(a) físico(a) ou fisioterapeuta |
| Trilhas (texto que muda por trilha) | 42 | profissional de saúde trans + educador(a) físico(a) |
| Perfil e primeiros passos | 37 | psicóloga(o) ou profissional de saúde trans |
| Privacidade e segurança | 25 | quem cuida de segurança digital e profissional de saúde |
| Ciência e fontes | 1 | qualquer pessoa que confira as fontes |
| **Total** | **435** | |

**Atenção:** as dicas de alimentos (ex.: carambola e doença renal, boldo, soro caseiro) e os trechos de crise e de hormônio são os de maior risco se traduzidos errado. Vale começar por eles.

---

## Cuidados (pele, voz, hormônios, higiene, humor) — 139 linhas

Quem revisa: médica(o) endocrinologista ou profissional de saúde trans.

**linha 1046**  
PT: A evidência que liga o reconhecimento do seu gênero a menos ansiedade é de associação, não de causa. E o que mais pesa na saúde mental é estigma, não aparência. Não passar não é falha sua.  
EN: The evidence linking recognition of your gender to less anxiety is about association, not cause. And what weighs most on mental health is stigma, not appearance. Not passing is not your failure.

**linha 1047**  
PT: Na coorte STRONG, a percepção dos outros bater com o gênero afirmado apareceu associada a menos ansiedade e depressão, e era mais comum em quem relatava mais aceitação e orgulho da própria identidade. O estudo é transversal: mostra que as coisas andam juntas, não que uma causa a outra, e os próprios autores pedem estud…  
EN: In the STRONG cohort, others' perception matching the affirmed gender was associated with less anxiety and depression, and was more common among people who reported more acceptance and pride in their own identity. The study is cross-sectional: it shows that things go together, not that one causes the other, and the authors themselves ask for stud…

**linha 1146**  
PT: Chama-se hiperpigmentação pós-inflamatória, e tem predileção clara por tons mais escuros. Na revisão sistemática com {0} pessoas de pele parda e negra, retinoide tópico foi o mais estudado e deu melhora parcial em {1}%; laser deu melhora parcial em {2}%, resolução completa em {3}% de um subgrupo — e teve caso de mancha PIORANDO depois do laser. A conclusão dos autores é que nenhuma modalidade mostrou eficácia robusta. Protetor solar e tratar a inflamação que está causando vêm antes de qualquer clareador.  
EN: It's called post-inflammatory hyperpigmentation, and it clearly favors darker skin tones. In the systematic review of {0} people with brown and Black skin, topical retinoid was the most studied and gave partial improvement in {1}%; laser gave partial improvement in {2}%, complete resolution in {3}% of a subgroup — and there were cases of marks GETTING WORSE after laser. The authors' conclusion is that no modality showed robust efficacy. Sunscreen and treating the inflammation causing it come before any lightener.

**linha 1150**  
PT: A pseudofoliculite da barba atinge sobretudo pessoas de pele negra, porque pelo mais encaracolado volta a entrar na pele depois de cortado. O tratamento de base é tópico, e laser aparece nas revisões como a opção de longo prazo. Barbear a favor do pelo, não esticar a pele ao barbear e não cutucar — cada cutucada vira uma mancha que demora meses.  
EN: Pseudofolliculitis barbae mostly affects people with Black skin, because curlier hair re-enters the skin after being cut. The base treatment is topical, and laser appears in reviews as the long-term option. Shave with the grain, don't stretch the skin while shaving and don't pick — every pick becomes a mark that takes months.

**linha 1287**  
PT: Perder de {0} a {1} fios por dia é comum. Procure dermatologista se aparecer falha, entrada nova, coceira que não passa, ferida ou queda de repente. Quanto antes, melhor: onde o folículo fecha, o fio não volta.  
EN: Losing {0} to {1} strands a day is common. See a dermatologist if bald patches, new recession, itching that won't go away, sores or sudden loss appear. The sooner the better: where the follicle closes, the hair doesn't come back.

**linha 1290**  
PT: Ela pode acelerar a calvície em quem tem essa genética. Pode aparecer no primeiro ano ou bem depois (num estudo, em média perto de {0} anos), e mais cedo com histórico na família. Costuma começar nas entradas.  
EN: It can speed up balding in people with that genetics. It can appear in the first year or much later (in one study, on average close to {0} years), and earlier with a family history. It usually starts at the temples.

**linha 1292**  
PT: Não é hormônio e não interfere na testosterona.  
EN: It's not a hormone and doesn't interfere with testosterone.

**linha 1294**  
PT: Baixa o DHT sem baixar a testosterona. Pode fazer crescer mama e está ligada, em homens cis, a depressão e pensamento suicida. O DHT também participa dos pelos e de outras mudanças: diga a quem te acompanha o que você ainda espera da testosterona.  
EN: It lowers DHT without lowering testosterone. It can make breasts grow and is linked, in cis men, to depression and suicidal thoughts. DHT is also involved in body hair and other changes: tell whoever follows your care what you still expect from testosterone.

**linha 1297**  
PT: Minoxidil é tóxico para gato e cachorro. Lave as mãos depois de passar e não deixe o animal lamber sua cabeça nem deitar no seu travesseiro.  
EN: Minoxidil is toxic to cats and dogs. Wash your hands after applying and don't let the animal lick your head or lie on your pillow.

**linha 1299**  
PT: Finasterida e minoxidil não são para usar na gravidez nem tentando engravidar. E testosterona não impede gravidez.  
EN: Finasteride and minoxidil are not for use in pregnancy or when trying to conceive. And testosterone doesn't prevent pregnancy.

**linha 1301**  
PT: Cápsula “para cabelo” com biotina distorce exame de hormônio: avise antes de coletar.  
EN: A "hair" capsule with biotin distorts hormone tests: tell them before the blood draw.

**linha 1331**  
PT: Faça o teste de alergia como o rótulo manda. Vermelhidão, coceira, inchaço ou ardor: não use e procure dermatologista.  
EN: Do the allergy test the way the label says. Redness, itching, swelling or stinging: don't use it, and see a dermatologist.

**linha 1358**  
PT: Não treine de binder apertado  
EN: Don't train in a tight binder

**linha 1359**  
PT: A compressão limita a caixa torácica: você perde fôlego e sobrecarrega pescoço e lombar para compensar. No maior estudo sobre o assunto, com {0} pessoas, mais de {1}% relataram pelo menos um efeito negativo e {2} relataram fratura de costela. Para treinar: top esportivo de compressão leve, duas regatas justas, ou binder próprio de treino. Nunca faixa, atadura, plástico ou fita.  
EN: Compression limits the rib cage: you lose breath and overload your neck and lower back to compensate. In the largest study on the subject, with {0} people, more than {1}% reported at least one negative effect and {2} reported a rib fracture. For training: a light-compression sports top, two fitted tank tops, or a binder made for training. Never bandages, wraps, plastic or tape.

**linha 1361**  
PT: No maior estudo sobre o assunto, com {0} pessoas, mais de {1}% relataram pelo menos um efeito negativo: dor, calor excessivo, falta de ar. Cinquenta pessoas relataram fratura de costela. Curiosamente, binder comercial apareceu associado a mais desfechos que improviso, o que os autores não conseguiram explicar e levant…  
EN: In the largest study on the subject, with {0} people, more than {1}% reported at least one negative effect: pain, overheating, shortness of breath. Fifty people reported a rib fracture. Curiously, commercial binders appeared associated with more outcomes than improvised ones, which the authors couldn't explain and rais…

**linha 1377**  
PT: Não treine de binder  
EN: Don't train in a binder

**linha 1378**  
PT: Isto não é sobre postura, é sobre respirar. Compressão limita a caixa torácica e sobrecarrega pescoço e lombar justamente nos exercícios que deveriam corrigir a postura.  
EN: This isn't about posture, it's about breathing. Compression limits the rib cage and overloads the neck and lower back in exactly the exercises that should correct posture.

**linha 1397**  
PT: Binder com segurança  
EN: Binder safety

**linha 1398**  
PT: leia antes de treinar  
EN: read before training

**linha 1399**  
PT: Nunca treine com binder apertado  
EN: Never train in a tight binder

**linha 1400**  
PT: A compressão limita a expansão da caixa torácica: você perde fôlego, rende menos e sobrecarrega o pescoço e a lombar para compensar. Para treinar, use top esportivo de compressão leve, duas regatas justas ou um binder de treino próprio para isso.  
EN: Compression limits rib-cage expansion: you lose breath, perform worse and overload the neck and lower back to compensate. For training, use a light-compression sports top, two fitted tank tops or a binder made for training.

**linha 1401**  
PT: Máximo de {0} horas por dia  
EN: Maximum {0} hours a day

**linha 1402**  
PT: Passar disso aumenta muito a chance de dor nas costelas, alteração de postura e irritação da pele. Tire assim que chegar em casa.  
EN: Going past that greatly raises the chance of rib pain, posture changes and skin irritation. Take it off as soon as you get home.

**linha 1403**  
PT: Nunca durma com ele  
EN: Never sleep in it

**linha 1404**  
PT: Dormir com binder é uma das causas mais comuns de dor torácica persistente e de deformidade de costela a longo prazo.  
EN: Sleeping in a binder is one of the most common causes of persistent chest pain and of long-term rib deformity.

**linha 1405**  
PT: Nunca use faixa, atadura, esparadrapo ou bandagem  
EN: Never use wraps, bandages, medical tape or elastic bandages

**linha 1406**  
PT: Esses materiais não cedem quando você respira fundo. É assim que acontecem fraturas de costela e lesão de pele. Binder de verdade, do tamanho certo, é mais seguro e mais confortável.  
EN: These materials don't give when you breathe deeply. That's how rib fractures and skin injuries happen. A real binder, in the right size, is safer and more comfortable.

**linha 1407**  
PT: Tamanho certo não é o menor  
EN: The right size isn't the smallest

**linha 1408**  
PT: Se marca fundo na pele, dói, dá falta de ar ou você não consegue respirar fundo, está pequeno. Siga a tabela do fabricante e meça com o corpo relaxado.  
EN: If it digs deep into the skin, hurts, makes you short of breath or you can't breathe deeply, it's too small. Follow the manufacturer's chart and measure with your body relaxed.

**linha 1409**  
PT: Dias de folga  
EN: Days off

**linha 1410**  
PT: Reserve um ou dois dias por semana sem binder, e os dias de treino pesado também. A pele e a musculatura precisam disso.  
EN: Set aside one or two days a week without a binder, and heavy-training days too. Skin and muscles need it.

**linha 1411**  
PT: Sinais para parar e procurar ajuda  
EN: Signs to stop and get help

**linha 1412**  
PT: Dor nas costelas que não passa, falta de ar, formigamento nos braços, tosse persistente, dor nas costas que piora. Nenhum deles é normal.  
EN: Rib pain that doesn't go away, shortness of breath, tingling in the arms, a persistent cough, back pain that gets worse. None of these is normal.

**linha 1413**  
PT: Compense todo dia  
EN: Compensate every day

**linha 1414**  
PT: Cinco minutos de respiração diafragmática e alongamento de peitoral na porta reduzem bastante o encurtamento causado pelo uso diário.  
EN: Five minutes of diaphragmatic breathing and a doorway chest stretch greatly reduce the shortening caused by daily use.

**linha 1416**  
PT: Quatro coisas que mudam o risco de verdade: tamanho, forma de vestir, horas por dia e o que você usa para treinar.  
EN: Four things that really change the risk: size, how you put it on, hours a day and what you use to train.

**linha 1427**  
PT: No maior estudo sobre binder, com {0} pessoas, mais de {1}% relataram pelo menos um efeito negativo, e {2} relataram fratura de costela. Nada disso significa parar de usar: significa folga, tamanho certo e nunca faixa ou fita.  
EN: In the largest binder study, with {0} people, more than {1}% reported at least one negative effect, and {2} reported a rib fracture. None of this means stopping use: it means days off, the right size and never wraps or tape.

**linha 1438**  
PT: Minoxidil facial  
EN: Facial minoxidil

**linha 1439**  
PT: Existe e algumas pessoas usam, mas tem efeitos no corpo todo e exige avaliação. Converse com dermatologista antes, nunca por conta própria.  
EN: It exists and some people use it, but it has effects on the whole body and requires assessment. Talk to a dermatologist first, never on your own.

**linha 1463**  
PT: Voz treinada não dói  
EN: A trained voice doesn't hurt

**linha 1464**  
PT: Se apertou a garganta, ardeu ou a voz ficou rouca, você passou do limite — pare naquele dia. Forçar altura machuca as pregas vocais, e lesão vocal demora muito mais para reverter do que leva para acontecer.  
EN: If your throat tightened, burned or your voice got hoarse, you've gone past the limit — stop for that day. Forcing pitch hurts the vocal folds, and vocal injury takes far longer to reverse than it does to happen.

**linha 1465**  
PT: A meta-análise de {0} estudos em mulheres trans encontrou aumento médio de cerca de {1} Hz na vogal sustentada, {2} Hz na leitura e {3} Hz na fala espontânea, com satisfação alta. Uma meta-análise maior, de {4}, com {5} estudos e {6} pessoas, confirmou efeito grande da terapia vocal sobre a frequência — e levantou o ponto …  
EN: The meta-analysis of {0} studies in trans women found an average increase of about {1} Hz on the sustained vowel, {2} Hz in reading and {3} Hz in spontaneous speech, with high satisfaction. A larger meta-analysis, from {4}, with {5} studies and {6} people, confirmed a large effect of voice therapy on frequency — and raised the point …

**linha 1549**  
PT: Cirurgia de voz  
EN: Voice surgery

**linha 1550**  
PT: existe, não é o primeiro passo, e não dispensa fonoterapia  
EN: it exists, it's not the first step, and it doesn't replace voice therapy

**linha 1551**  
PT: Existe, e não é o primeiro passo  
EN: It exists, and it's not the first step

**linha 1552**  
PT: As cirurgias de voz mais feitas elevam a frequência da fala encurtando ou tensionando a prega vocal. A indicação habitual é para quem já fez fonoterapia e não chegou onde queria — não para quem está começando.  
EN: The most common voice surgeries raise speaking frequency by shortening or tensioning the vocal fold. The usual indication is for people who've already done voice therapy and haven't reached where they wanted — not for people just starting.

**linha 1553**  
PT: Ela não substitui o treino  
EN: It doesn't replace training

**linha 1554**  
PT: Fonoterapia continua antes e depois: a cirurgia muda a altura, e altura é só um dos elementos. Ressonância, entonação e articulação seguem sendo treino, e são o que mais pesa em como a voz é ouvida.  
EN: Voice therapy continues before and after: surgery changes pitch, and pitch is only one of the elements. Resonance, intonation and articulation remain training, and they're what weigh most in how the voice is heard.

**linha 1555**  
PT: Tem risco próprio  
EN: It has its own risks

**linha 1556**  
PT: Como toda cirurgia na via aérea: perda de volume, rouquidão, dificuldade de projetar, e resultado abaixo do esperado. Parte é irreversível. Quem opera precisa conhecer a sua voz antes e explicar isso.  
EN: Like any airway surgery: loss of volume, hoarseness, difficulty projecting, and a result below expectations. Part of it is irreversible. Whoever operates needs to know your voice beforehand and explain this.

**linha 1557**  
PT: Para voz mais grave o caminho é outro  
EN: For a deeper voice the path is different

**linha 1558**  
PT: Testosterona costuma engrossar a voz sozinha, e esse efeito não volta atrás. Por isso cirurgia para agravar é bem menos comum — em geral o que resolve é tempo e treino.  
EN: Testosterone usually deepens the voice on its own, and that effect doesn't reverse. That's why surgery to deepen it is far less common — in general what solves it is time and training.

**linha 1559**  
PT: Quem decide isso  
EN: Who decides this

**linha 1560**  
PT: Otorrinolaringologista com experiência em voz, junto de quem faz a sua fonoterapia. O app não indica profissional nem serviço para isto, e não tem como avaliar a sua voz.  
EN: An otolaryngologist with experience in voice, together with whoever does your voice therapy. The app doesn't recommend a professional or a service for this, and has no way to assess your voice.

**linha 1561**  
PT: Isto está aqui porque faltava: o app falava de fonoaudiologia em vários lugares e de cirurgia em nenhum, e quem treina há meses merece saber que a conversa existe. Não é recomendação — é a informação que faltava para você decidir.  
EN: This is here because it was missing: the app mentioned speech-language therapy in several places and surgery in none, and people who've been training for months deserve to know the conversation exists. It's not a recommendation — it's the information that was missing for you to decide.

**linha 1564**  
PT: Voz treinada nunca dói. Se aparecer dor, ardência, rouquidão que não passa ou cansaço ao falar, pare por alguns dias. Não cochiche — sussurrar força mais que falar normal. Beba água ao longo do dia: prega vocal hidratada aguenta treino. Evite pigarrear. Treino curto e diário rende muito mais que treino longo de vez em quando. Se puder, acompanhamento com fonoaudiólogo especializado em voz trans acelera demais o processo e evita vícios difíceis de desfazer.  
EN: A trained voice never hurts. If pain, burning, hoarseness that doesn't go away or tiredness when speaking appears, stop for a few days. Don't whisper — whispering strains more than normal speech. Drink water through the day: a hydrated vocal fold holds up to training. Avoid clearing your throat. Short, daily training pays off far more than long training once in a while. If you can, working with a speech-language pathologist specialized in trans voice speeds the process up a lot and avoids habits that are hard to undo.

**linha 1631**  
PT: Para peito pequeno ou médio. Só a fita feita para pele — fita comum arranca pele.  
EN: For a small or medium chest. Only tape made for skin — ordinary tape rips skin off.

**linha 1635**  
PT: Nunca com fita de embalagem, esparadrapo ou atadura. Se arder, apertar a respiração ou marcar a pele depois de tirar, estava apertado demais.  
EN: Never with packing tape, medical tape or bandages. If it stings, restricts breathing or marks the skin after you take it off, it was too tight.

**linha 1670**  
PT: Agenda de aplicação  
EN: Injection schedule

**linha 1671**  
PT: Registre a aplicação e o app passa a contar os dias até a próxima, no intervalo que você definir.  
EN: Log the injection and the app starts counting the days to the next one, at the interval you set.

**linha 1672**  
PT: Apliquei hoje  
EN: Injected today

**linha 1673**  
PT: A cada (dias)  
EN: Every (days)

**linha 1675**  
PT: Só um contador de dias e um histórico, com o intervalo que você definiu. Qualquer dúvida sobre intervalo, dose ou exames é com quem acompanha você.  
EN: Just a day counter and a history, at the interval you set. Any doubt about interval, dose or tests is for whoever follows your care.

**linha 1676**  
PT: Informativo de hormônios  
EN: Hormone information

**linha 1677**  
PT: o que acontece e quando, e como lidar com a parte emocional  
EN: what happens and when, and how to handle the emotional part

**linha 1678**  
PT: Informação, nunca receita  
EN: Information, never a prescription

**linha 1679**  
PT: Não existe aqui dose, marca, via nem ajuste, e nunca vai existir. Isso é prescrição, e prescrição tem responsável com registro no conselho. O que tem aqui é o que costuma acontecer e em que ordem, para você saber o que perguntar na consulta.  
EN: There's no dose, brand, route or adjustment here, and there never will be. That's prescribing, and prescribing has someone accountable, registered with a professional council. What's here is what usually happens and in what order, so you know what to ask at your appointment.

**linha 1680**  
PT: Nunca mude dose por conta própria.  
EN: Never change your dose on your own.

**linha 1681**  
PT: Testosterona: o que acontece e quando  
EN: Testosterone: what happens and when

**linha 1682**  
PT: linha do tempo típica  
EN: typical timeline

**linha 1683**  
PT: Primeiros {0} meses  
EN: First {0} months

**linha 1684**  
PT: Voz começa a descer e pode ficar instável, a pele fica mais oleosa, o cheiro do corpo muda, a menstruação pode ficar irregular ou parar. A libido costuma subir.  
EN: The voice starts to drop and can be unstable, skin gets oilier, body odor changes, periods can become irregular or stop. Libido usually goes up.

**linha 1685**  
PT: Redistribuição de gordura, mais massa muscular quando há treino e comida, pelo no rosto e no corpo começando devagar. A voz tende a se estabilizar mais grave.  
EN: Fat redistribution, more muscle mass when there's training and food, face and body hair starting slowly. The voice tends to settle lower.

**linha 1686**  
PT: {0} a {1} anos  
EN: {0} to {1} years

**linha 1687**  
PT: Barba e entradas no cabelo seguem evoluindo e são muito genéticas: olhe os homens da sua família. Mudança de voz já está feita no primeiro ano, na maioria das pessoas.  
EN: Beard and hairline keep evolving and are very genetic: look at the men in your family. The voice change is already done in the first year, for most people.

**linha 1688**  
PT: O que não muda com T  
EN: What doesn't change with T

**linha 1689**  
PT: Altura, estrutura óssea do quadril e tamanho da mão e do pé. Nada disso é falha de nada: é esqueleto já formado.  
EN: Height, bone structure of the hips and hand and foot size. None of that is a failure of anything: it's a skeleton already formed.

**linha 1690**  
PT: Gravidez e fertilidade  
EN: Pregnancy and fertility

**linha 1691**  
PT: Testosterona não é anticoncepcional  
EN: Testosterone isn't contraception

**linha 1692**  
PT: Dá para engravidar mesmo com a menstruação parada, e a testosterona pode prejudicar o feto. Se existe chance de gravidez, converse sobre método com quem te acompanha.  
EN: You can get pregnant even with periods stopped, and testosterone can harm the fetus. If there's a chance of pregnancy, talk about a method with whoever follows your care.

**linha 1693**  
PT: Se você pensa em ter filhos  
EN: If you're thinking about having children

**linha 1694**  
PT: O hormônio pode afetar a fertilidade. A recomendação é conversar sobre como preservá-la antes da primeira dose.  
EN: The hormone can affect fertility. The recommendation is to talk about how to preserve it before the first dose.

**linha 1695**  
PT: Raiva e testosterona: o que os estudos dizem  
EN: Anger and testosterone: what studies say

**linha 1697**  
PT: O estereótipo não se sustenta nos dados  
EN: The stereotype doesn't hold up in the data

**linha 1698**  
PT: Numa revisão de {0} estudos prospectivos com {1} homens trans, o resultado foi inconsistente: quatro acharam algum aumento em medidas de agressividade, um achou queda, e todos tinham risco de viés de moderado a alto. Um estudo com {2} pessoas não encontrou aumento. E num acompanhamento de {3} adolescentes e jovens, quase {4}% mantiveram níveis normais de raiva o tempo todo.  
EN: In a review of {0} prospective studies with {1} trans men, the result was inconsistent: four found some increase in measures of aggression, one found a drop, and all had moderate to high risk of bias. One study with {2} people found no increase. And in a follow-up of {3} adolescents and young people, almost {4}% kept normal anger levels the whole time.

**linha 1699**  
PT: O que aparece com mais força é outra coisa  
EN: What shows up more strongly is something else

**linha 1700**  
PT: No estudo que não achou ligação com testosterona, quem previu melhor a agressividade relatada foi a ansiedade. Ou seja: o que costuma estar por trás do pavio curto é ansiedade, dor, sono ruim ou disforia — não o hormônio sozinho.  
EN: In the study that found no link with testosterone, the best predictor of reported aggression was anxiety. In other words: what's usually behind a short fuse is anxiety, pain, bad sleep or dysphoria — not the hormone alone.

**linha 1701**  
PT: O que muita gente relata de verdade  
EN: What a lot of people really report

**linha 1702**  
PT: Emoção mais perto da superfície e mais difícil de chorar. Isso não é raiva: é sentir diferente e ainda não ter prática com o jeito novo. Costuma assentar.  
EN: Emotion closer to the surface and harder to cry. That isn't anger: it's feeling differently and not yet having practice with the new way. It usually settles.

**linha 1703**  
PT: Se o pavio está curto, trate como sinal  
EN: If your fuse is short, treat it as a signal

**linha 1704**  
PT: Pergunte primeiro: dormi? comi? estou com dor? aconteceu alguma coisa? A resposta quase sempre está aí. Se não estiver, e se estiver atrapalhando sua vida ou machucando alguém, isso é assunto de consulta — e é tratável.  
EN: Ask first: did I sleep? did I eat? am I in pain? did something happen? The answer is almost always there. If it isn't, and if it's getting in the way of your life or hurting someone, that's a matter for an appointment — and it's treatable.

**linha 1705**  
PT: Mudar dose por conta própria por causa de humor. Primeiro porque pode não ser o hormônio, segundo porque ajuste sem acompanhamento cria problema novo em cima do antigo.  
EN: Changing your dose on your own because of mood. First because it may not be the hormone, second because adjustment without follow-up creates a new problem on top of the old one.

**linha 1706**  
PT: Lidar com a hormonização  
EN: Dealing with hormone therapy

**linha 1707**  
PT: A primeira mudança raramente é a que você espera  
EN: The first change is rarely the one you expect

**linha 1708**  
PT: Costuma ser cheiro, pele ou sono. As que você mais quer costumam demorar mais, e isso não é sinal de que não está funcionando.  
EN: It's usually smell, skin or sleep. The ones you want most usually take longer, and that isn't a sign it isn't working.

**linha 1709**  
PT: Exame não é opcional  
EN: Lab tests aren't optional

**linha 1710**  
PT: Acompanhamento com exame existe para pegar coisa que você não sente: fígado, sangue, pressão, colesterol. Ir mesmo quando está tudo bem é parte do tratamento.  
EN: Follow-up with tests exists to catch what you don't feel: liver, blood, blood pressure, cholesterol. Going even when everything is fine is part of the treatment.

**linha 1711**  
PT: Comparar com outra pessoa informa pouco  
EN: Comparing with another person tells you little

**linha 1712**  
PT: Dose igual em corpos diferentes dá resultado diferente. Genética manda em barba, mama, distribuição de gordura e voz.  
EN: The same dose in different bodies gives different results. Genetics rules beard, breast tissue, fat distribution and voice.

**linha 1713**  
PT: Fotos ajudam mais que o espelho  
EN: Photos help more than the mirror

**linha 1714**  
PT: Mudança lenta não aparece no espelho porque você se vê todo dia. Foto do mesmo ângulo a cada mês mostra o que o espelho esconde.  
EN: Slow change doesn't show in the mirror because you see yourself every day. A photo from the same angle every month shows what the mirror hides.

**linha 1715**  
PT: Platô não é parada  
EN: A plateau isn't a stop

**linha 1716**  
PT: Quase todo mundo passa por meses sem novidade visível. Em geral é a fase em que a mudança está acontecendo em coisa que não se vê.  
EN: Almost everyone goes through months with nothing visible. It's usually the phase in which change is happening in things you can't see.

**linha 1717**  
PT: A parte emocional é parte do processo  
EN: The emotional part is part of the process

**linha 1718**  
PT: Começar hormônio mexe com humor, libido e sono, e mexe também com expectativa e medo. Procurar psicólogo nessa fase não é sinal de fraqueza: é usar a ferramenta certa.  
EN: Starting hormones affects mood, libido and sleep, and also expectations and fear. Seeing a psychologist at this stage isn't a sign of weakness: it's using the right tool.

**linha 1819**  
PT: Hormonização por conta própria  
EN: Self-directed hormone use

**linha 1820**  
PT: Por que acontece, os riscos reais e o mínimo de segurança.  
EN: Why it happens, the real risks and the minimum of safety.

**linha 1821**  
PT: Este app não orienta nada sobre parar de menstruar  
EN: This app doesn't advise anything about stopping periods

**linha 1822**  
PT: Existem caminhos, eles funcionam de formas diferentes e todos passam por receita. O que o app faz é registrar e prever, para você planejar o mês. Quem decide é quem te acompanha.  
EN: There are paths, they work in different ways and all of them go through a prescription. What the app does is log and predict, so you can plan the month. Whoever decides is whoever follows your care.

**linha 1823**  
PT: Numa revisão de prontuários de {0} adolescentes transmasculinos, {1}% relataram disforia ligada à menstruação e {2}% tinham interesse em suprimir. São estudos retrospectivos, de poucos serviços, então mostram o tamanho do problema melhor do que mostram solução. Para quem usa estradiol injetável não existe literatura pare…  
EN: In a chart review of {0} transmasculine adolescents, {1}% reported dysphoria linked to menstruation and {2}% were interested in suppressing it. These are retrospective studies from a few services, so they show the size of the problem better than they show a solution. For people using injectable estradiol there is no literatu…

**linha 1849**  
PT: Menstruar é gatilho de disforia para muita gente, e isso está documentado: numa revisão de prontuários de {0} adolescentes transmasculinos,  
EN: Menstruating is a dysphoria trigger for many people, and that's documented: in a chart review of {0} transmasculine adolescents,

**linha 1850**  
PT: {0}% relataram disforia ligada à menstruação  
EN: {0}% reported dysphoria linked to menstruation

**linha 1851**  
PT: e {0}% tinham interesse em suprimir. Saber quando vem não resolve, mas devolve o controle de planejar o mês.  
EN: and {0}% were interested in suppressing it. Knowing when it comes doesn't fix it, but it gives back control over planning the month.

**linha 1853**  
PT: O app não sugere nada sobre parar de menstruar. Existem caminhos, funcionam de formas diferentes e todos passam por receita — é conversa com quem te acompanha, não com um aplicativo.  
EN: The app doesn't suggest anything about stopping periods. There are paths, they work in different ways and all of them go through a prescription — it's a conversation with whoever follows your care, not with an app.

**linha 1865**  
PT: por que menstruar muito e sentir cansaço andam juntos, e o que perguntar  
EN: why heavy periods and tiredness go together, and what to ask

**linha 1866**  
PT: Viver com cansaço não é parte do pacote  
EN: Living with tiredness isn't part of the package

**linha 1867**  
PT: Menstruação intensa é a causa mais comum de falta de ferro em idade reprodutiva. A revisão mais recente sobre isso diz, com todas as letras, que a relação entre as duas coisas é normalizada — por quem sangra, por quem convive e pelos próprios serviços.  
EN: Heavy menstruation is the most common cause of iron deficiency in reproductive age. The most recent review on this says, in so many words, that the link between the two is normalized — by those who bleed, by those around them and by the services themselves.

**linha 1868**  
PT: Falta de ferro pesa antes da anemia  
EN: Low iron weighs before anemia

**linha 1869**  
PT: Cansaço que não passa com sono, dificuldade de concentração, queda de rendimento na escola e no trabalho. Isso aparece com ferro baixo mesmo quando o hemograma ainda está normal, e é por isso que hemograma sozinho não responde.  
EN: Tiredness that doesn't go away with sleep, difficulty concentrating, a drop in performance at school and work. This shows up with low iron even when the blood count is still normal, which is why a blood count alone doesn't answer.

**linha 1870**  
PT: O exame que mostra antes  
EN: The test that shows it earlier

**linha 1871**  
PT: Ferritina, que mede o estoque. Hemoglobina e hematócrito mostram quando o estoque já acabou. Os três estão na lista de exames que dá para anotar em Progresso.  
EN: Ferritin, which measures the stores. Hemoglobin and hematocrit show when the stores have already run out. All three are on the test list you can log in Progress.

**linha 1872**  
PT: Testosterona entra na conta dos dois lados  
EN: Testosterone counts on both sides

**linha 1873**  
PT: Ela aumenta a produção de glóbulos vermelhos — por isso hematócrito entra no acompanhamento. E num corte de {0} pessoas em hormonização, hematócrito acima de {1}% apareceu em {2}%, com média dentro da faixa normal: é acompanhamento, não é motivo de pânico.  
EN: It increases red blood cell production — that's why hematocrit is part of follow-up. And in a sample of {0} people on hormone therapy, hematocrit above {1}% appeared in {2}%, with the average inside the normal range: it's monitoring, not a reason to panic.

**linha 1874**  
PT: O que este app não faz  
EN: What this app doesn't do

**linha 1875**  
PT: Não sugere suplemento de ferro, não diz se o seu valor está bom e não trata sangramento. Ferro em excesso faz mal e pode esconder uma causa que precisa ser investigada. A conta de ferro do diário é um piso: ela soma só o que está na tabela de alimentos.  
EN: It doesn't suggest an iron supplement, doesn't say whether your value is good and doesn't treat bleeding. Excess iron is harmful and can hide a cause that needs investigating. The log's iron count is a floor: it only adds up what's in the food table.

**linha 1911**  
PT: Não é diagnóstico  
EN: It's not a diagnosis

**linha 1912**  
PT: O app não soma pontos, não calcula escore e não diz "depressão" nem "ansiedade generalizada". Isso é consulta, não app.  
EN: The app doesn't add up points, doesn't calculate a score and doesn't say "depression" or "generalized anxiety". That's an appointment, not an app.

**linha 1913**  
PT: Hormônio não é antidepressivo  
EN: Hormones aren't an antidepressant

**linha 1914**  
PT: Se o humor piorou depois de começar, isso não é preço a pagar: é motivo de consulta. E se não melhorou como você esperava, isso não quer dizer que a transição não é sua.  
EN: If your mood got worse after starting, that isn't a price to pay: it's a reason to see someone. And if it didn't improve as you expected, that doesn't mean the transition isn't yours.

**linha 1975**  
PT: Esse desenho não é invenção: é ativação comportamental, a ideia de fazer a versão pequena da tarefa antes de esperar a vontade aparecer. Tem meta-análise com {0} ensaios atrás.  
EN: This design isn't made up: it's behavioral activation, the idea of doing the small version of the task before waiting for the motivation to show up. There's a meta-analysis of {0} trials behind it.

**linha 1976**  
PT: Quando o básico está difícil  
EN: When the basics are hard

**linha 1977**  
PT: Vídeo não resolve e não é terapia. Mas ver alguém dizendo em voz alta que isso acontece já tira parte do peso.  
EN: A video doesn't solve it and isn't therapy. But seeing someone say out loud that this happens already takes some of the weight off.

**linha 1978**  
PT: Higiene em dia de depressão  
EN: Hygiene on a depression day

**linha 1979**  
PT: Estratégias de quem já esteve nesse lugar  
EN: Strategies from someone who's been in that place

**linha 1990**  
PT: Se estiver pesado demais  
EN: If it's too heavy

**linha 1998**  
PT: Alimentação restritiva  
EN: Restrictive eating

**linha 1999**  
PT: Alimentação restritiva é muito mais comum em pessoas trans que na população geral — num serviço de transtorno alimentar, {0}% das pessoas em tratamento para ARFID eram trans ou não binárias. O app não tem nada para isso, e não vai ter sem nutricionista: orientação alimentar errada piora ARFID em vez de ajudar. Por enquanto o que dá para fazer é esconder os números, que já existe no Perfil.  
EN: Restrictive eating is much more common in trans people than in the general population — at one eating-disorder service, {0}% of people in treatment for ARFID were trans or non-binary. The app has nothing for this, and won't without a dietitian: wrong dietary guidance makes ARFID worse instead of helping. For now what you can do is hide the numbers, which already exists in Profile.

**linha 2180**  
PT: Começa no ponto médio entre as duas e troca pelo seu gasto real assim que você tiver dez dias registrados. É o mais honesto que dá para fazer: não existe fórmula validada para corpos em hormonização.  
EN: It starts at the midpoint between the two and switches to your real expenditure as soon as you have ten days logged. It's the most honest thing that can be done: there's no validated formula for bodies on hormone therapy.

**linha 2184**  
PT: Seja qual for a escolha, as travas continuam valendo: o app nunca sugere meta abaixo do seu gasto em repouso, nunca desce de um piso fixo, e nunca propõe déficit para quem já está abaixo do peso.  
EN: Whatever you choose, the safeguards still apply: the app never suggests a goal below your resting expenditure, never goes below a fixed floor, and never proposes a deficit for someone who is already underweight.

---

## Comida (cardápio, nutrientes, alergias, receitas) — 120 linhas

Quem revisa: nutricionista.

**linha 2244**  
PT: Isto sai da lista de ingredientes de cada receita, não de rótulo. Aveia não entra em "sem trigo" porque ela é naturalmente sem glúten — mas quase toda aveia de mercado é processada junto com trigo. Se o seu caso é alergia ou doença celíaca, e não preferência, use a lista de baixo: lá a aveia entra.  
EN: This comes from each recipe's ingredient list, not from a label. Oats aren't included in "no wheat" because they're naturally gluten-free — but almost all store-bought oats are processed alongside wheat. If your case is an allergy or celiac disease, not a preference, use the list below: there, oats are included.

**linha 2245**  
PT: Alergia alimentar  
EN: Food allergy

**linha 2248**  
PT: Trigo, centeio, cevada e aveia  
EN: Wheat, rye, barley and oats

**linha 2249**  
PT: Sai {0} receitas da lista. A norma junta os quatro num item só, e inclui a AVEIA. É a diferença para o filtro de preferência "sem trigo", que deixa a aveia de fora porque ela é naturalmente sem glúten — para alergia e para doença celíaca, a contaminação cruzada conta.  
EN: {0} recipes come off the list. The rule groups the four in one item, and includes OATS. That's the difference from the "no wheat" preference filter, which leaves oats out because they're naturally gluten-free — for allergy and celiac disease, cross-contamination counts.

**linha 2250**  
PT: Crustáceos  
EN: Crustaceans

**linha 2251**  
PT: Nenhuma receita do app usa. Camarão, caranguejo, siri, lagosta.  
EN: No recipe in the app uses it. Shrimp, crab, blue crab, lobster.

**linha 2252**  
PT: Ovos  
EN: Eggs

**linha 2253**  
PT: Sai {0} receitas da lista.  
EN: {0} recipes come off the list.

**linha 2254**  
PT: Peixes  
EN: Fish

**linha 2255**  
PT: Amendoim  
EN: Peanuts

**linha 2256**  
PT: Sai {0} receitas da lista. Amendoim é leguminosa, não é castanha — quem tem alergia a amendoim nem sempre tem a castanha, e o contrário também vale.  
EN: {0} recipes come off the list. Peanuts are legumes, not tree nuts — people allergic to peanuts don't always have a tree nut allergy, and the reverse is also true.

**linha 2257**  
PT: Soja  
EN: Soy

**linha 2258**  
PT: Sai {0} receitas da lista. Inclui shoyu, que é feito de soja, e o óleo de soja.  
EN: {0} recipes come off the list. It includes soy sauce, which is made from soy, and soybean oil.

**linha 2259**  
PT: Leite de qualquer mamífero  
EN: Milk from any mammal

**linha 2260**  
PT: Sai {0} receitas da lista. A norma diz "leites de todas as espécies de animais mamíferos": vaca, cabra, búfala, ovelha. Whey é proteína do leite.  
EN: {0} recipes come off the list. The rule says "milk from all species of mammalian animals": cow, goat, buffalo, sheep. Whey is milk protein.

**linha 2261**  
PT: Amêndoa  
EN: Almond

**linha 2262**  
PT: Avelã  
EN: Hazelnut

**linha 2263**  
PT: Nenhuma receita do app usa.  
EN: No recipe in the app uses it.

**linha 2264**  
PT: Castanha-de-caju  
EN: Cashew

**linha 2265**  
PT: Castanha-do-brasil, ou castanha-do-pará  
EN: Brazil nut

**linha 2266**  
PT: Macadâmia  
EN: Macadamia

**linha 2267**  
PT: Nozes  
EN: Walnuts

**linha 2268**  
PT: Sai {0} receita da lista. Noz-moscada não conta: é semente, não é noz, e não está na lista da norma. O app a exclui da busca de propósito.  
EN: {0} recipe comes off the list. Nutmeg doesn't count: it's a seed, not a nut, and it isn't on the rule's list. The app leaves it out of the search on purpose.

**linha 2269**  
PT: Pecã  
EN: Pecan

**linha 2270**  
PT: Pistache  
EN: Pistachio

**linha 2271**  
PT: Pinoli  
EN: Pine nut

**linha 2272**  
PT: Castanha portuguesa  
EN: Chestnut

**linha 2273**  
PT: Nenhuma receita do app usa. É a castanha de Castanea, a que se assa no inverno — outra coisa da castanha-de-caju e da castanha-do-pará.  
EN: No recipe in the app uses it. It's the Castanea chestnut, the kind roasted in winter — a different thing from the cashew and the Brazil nut.

**linha 2274**  
PT: Látex natural  
EN: Natural latex

**linha 2275**  
PT: Não é ingrediente das receitas daqui. Está na lista porque aparece em rótulo, mas não é ingrediente de comida e o app não filtra receita por ele. Vale saber de uma coisa: parte de quem tem alergia a látex reage também a banana, abacate, kiwi e castanha — é a chamada síndrome látex-fruta. Quem tem isso precisa de avaliação, não de filtro de app.  
EN: It isn't an ingredient in the recipes here. It's on the list because it appears on labels, but it isn't a food ingredient and the app doesn't filter recipes by it. One thing worth knowing: some people with latex allergy also react to banana, avocado, kiwi and chestnut — it's called latex-fruit syndrome. People with this need an assessment, not an app filter.

**linha 2276**  
PT: <0>O que este filtro não é.</0> Ele lê a lista de ingredientes que eu escrevi em cada receita. Ele não lê o rótulo do que você comprou, não sabe de marca, não sabe de "pode conter" e não sabe de contaminação cruzada na fábrica — e a própria norma da Anvisa existe porque essas três coisas são o que realmente causa reação. Se a sua alergia é grave, o rótulo manda, e não esta tela.  
EN: <0>What this filter isn't.</0> It reads the ingredient list I wrote in each recipe. It doesn't read the label of what you bought, doesn't know brands, doesn't know "may contain" and doesn't know factory cross-contamination — and Anvisa's rule exists precisely because these three things are what really cause reactions. If your allergy is severe, the label rules, not this screen.

**linha 2340**  
PT: Comida quente no fundo de um pote grande demora horas para esfriar, e é nessas horas que bactéria se multiplica. Divida em porções pequenas e abertas, espere parar de sair vapor e feche na geladeira. Não deixe esfriando na pia a noite toda.  
EN: Hot food at the bottom of a big container takes hours to cool, and those hours are when bacteria multiply. Divide into small, open portions, wait for the steam to stop and close in the fridge. Don't leave it cooling in the sink all night.

**linha 2341**  
PT: Quanto dura na geladeira  
EN: How long it lasts in the fridge

**linha 2342**  
PT: De três a quatro dias para comida cozida, em pote fechado. Arroz é o mais sensível de todos: se passou disso, vai para o lixo, não para o micro-ondas. Rotule o pote com a data — a memória sempre acha que foi ontem.  
EN: Three to four days for cooked food, in a closed container. Rice is the most sensitive of all: if it's past that, it goes in the trash, not in the microwave. Label the container with the date — memory always thinks it was yesterday.

**linha 2344**  
PT: Porção individual, pote raso, e deixe um dedo de folga porque a comida expande. Feijão, molho, carne moída e caldo congelam muito bem. Arroz congela razoável; batata cozida e folha crua não congelam.  
EN: Individual portion, shallow container, and leave a finger of room because food expands. Beans, sauce, ground beef and broth freeze very well. Rice freezes okay; boiled potato and raw leaves don't freeze.

**linha 2345**  
PT: Descongelado não volta para o congelador  
EN: Thawed doesn't go back in the freezer

**linha 2346**  
PT: Tire da noite anterior para a geladeira, ou use o micro-ondas e coma na sequência. Descongelar na pia em temperatura ambiente é o erro mais comum e o mais arriscado.  
EN: Take it out the night before to the fridge, or use the microwave and eat it right after. Thawing in the sink at room temperature is the most common mistake and the riskiest.

**linha 2347**  
PT: Requentar até sair vapor  
EN: Reheat until steaming

**linha 2348**  
PT: Não é só esquentar: é passar do morno. Mexa no meio do caminho, porque micro-ondas esquenta desigual e o ponto frio é onde a bactéria sobrevive.  
EN: It's not just warming: it's getting past lukewarm. Stir halfway, because microwaves heat unevenly and the cold spot is where bacteria survive.

**linha 2359**  
PT: Os prazos aqui são de conservação doméstica comum, não de norma — e são conservadores de propósito. Na dúvida sobre cheiro, aparência ou tempo, jogue fora: uma refeição perdida custa menos que um dia passando mal.  
EN: The times here are for ordinary home storage, not a regulation — and they're conservative on purpose. If in doubt about smell, appearance or time, throw it out: a lost meal costs less than a day feeling sick.

**linha 2456**  
PT: o que tem evidência, o que é conveniência e o que atrapalha seu exame  
EN: what has evidence, what's convenience and what interferes with your test

**linha 2459**  
PT: <0>A regra que resolve quase tudo.</0> Suplemento tapa buraco. O buraco aparece no prato, no exame ou no sol que você não toma — não no corpo que você quer ter. Fora disso, é comida cara em pó.  
EN: <0>The rule that solves almost everything.</0> A supplement fills a gap. The gap shows up on the plate, in the lab results or in the sun you don't get — not in the body you want to have. Outside that, it's expensive food in powder form.

**linha 2460**  
PT: Tem evidência e vale o dinheiro  
EN: Has evidence and is worth the money

**linha 2461**  
PT: Creatina monoidratada  
EN: Creatine monohydrate

**linha 2462**  
PT: {0} a {1} g por dia, todo dia. É o suplemento com mais ensaio em cima, e o efeito ainda assim é pequeno. Quem come pouca carne ganha mais. Tem bloco próprio no Treino, com o aviso da creatinina no exame.  
EN: {0} to {1} g a day, every day. It's the supplement with the most trials behind it, and the effect is still small. People who eat little meat gain more. It has its own block in Workout, with the creatinine lab warning.

**linha 2463**  
PT: Vitamina B{0}, se você é vegana ou vegano  
EN: Vitamin B{0}, if you're vegan

**linha 2464**  
PT: Não é opcional: planta não fornece B{0} de forma confiável. Alimento fortificado ou cápsula resolvem, e o que decide a deficiência é usar ou não — não há quanto tempo você é vegana ou vegano. Quem come carne ou ovo com regularidade não precisa.  
EN: It's not optional: plants don't reliably provide B{0}. Fortified food or capsules solve it, and what decides deficiency is using it or not — not how long you've been vegan. People who eat meat or eggs regularly don't need it.

**linha 2465**  
PT: Vitamina D, se o exame mostrar  
EN: Vitamin D, if your test shows it

**linha 2466**  
PT: Falta de vitamina D é comum em pessoas trans ANTES mesmo de começar a hormonização, e a {0}-OH vitamina D está na lista de exames de acompanhamento da diretriz da Endocrine Society. Dose sem dosagem no sangue é chute. Peça o exame.  
EN: Vitamin D deficiency is common in trans people even BEFORE starting hormone therapy, and {0}-OH vitamin D is on the follow-up test list of the Endocrine Society guideline. A dose without a blood level is a guess. Ask for the test.

**linha 2467**  
PT: É conveniência, não requisito  
EN: It's convenience, not a requirement

**linha 2468**  
PT: Whey e proteína em pó  
EN: Whey and protein powder

**linha 2469**  
PT: A meta-análise de Morton achou o ponto em que a proteína para de ajudar: cerca de {0} g por quilo por dia, somando comida e pó. O suplemento só é necessário se você não chega lá comendo. Ovo, frango, feijão com arroz e leite chegam no mesmo lugar por menos.  
EN: Morton's meta-analysis found the point where protein stops helping: about {0} g per kilogram per day, adding food and powder. The supplement is only needed if you don't get there by eating. Egg, chicken, beans and rice, and milk get to the same place for less.

**linha 2470**  
PT: Cálcio  
EN: Calcium

**linha 2471**  
PT: Primeiro pelo prato: leite, iogurte, queijo, sardinha com espinha, couve, gergelim. Importa mais para quem usa bloqueador, porque osso depende de hormônio. Cápsula entra se o prato não fecha, e isso é conversa com quem te acompanha.  
EN: First through the plate: milk, yogurt, cheese, sardines with bones, collard greens, sesame. It matters more for people on blockers, because bone depends on hormones. A capsule comes in if the plate doesn't cover it, and that's a conversation with whoever follows your care.

**linha 2472**  
PT: Ômega-{0}  
EN: Omega-{0}

**linha 2473**  
PT: Se você come peixe duas vezes por semana, já está feito. Cápsula é para quem não come peixe nenhum.  
EN: If you eat fish twice a week, it's done. A capsule is for people who eat no fish at all.

**linha 2474**  
PT: Cafeína antes do treino  
EN: Caffeine before training

**linha 2475**  
PT: Funciona para rendimento e custa quase nada em café. Pré-treino de pote é, na maior parte, cafeína com corante e preço.  
EN: It works for performance and costs almost nothing in coffee. Tub pre-workout is mostly caffeine with dye and a price tag.

**linha 2476**  
PT: Não funciona para peso  
EN: Doesn't work for weight

**linha 2477**  
PT: Garcínia (Garcinia cambogia)  
EN: Garcinia (Garcinia cambogia)

**linha 2478**  
PT: Num ensaio com {0} pessoas não houve perda além do placebo. Tem relato de lesão de fígado e de toxicidade por serotonina junto com antidepressivo ISRS — o que não é detalhe, porque muita gente aqui usa ISRS.  
EN: In a trial with {0} people there was no loss beyond placebo. There are reports of liver injury and of serotonin toxicity together with SSRI antidepressants — which isn't a detail, because many people here take SSRIs.

**linha 2479**  
PT: Cetona de framboesa  
EN: Raspberry ketone

**linha 2480**  
PT: Quase tudo é estudo em animal ou em célula. Não há ensaio humano que sustente, e uma revisão cita possível efeito no coração.  
EN: Almost everything is animal or cell studies. There's no human trial to support it, and one review cites a possible effect on the heart.

**linha 2481**  
PT: Termogênico e "queimador de gordura"  
EN: Thermogenics and "fat burners"

**linha 2482**  
PT: O que dá a sensação é a cafeína. O resto do rótulo não tem ensaio que mostre perda de gordura.  
EN: What gives the sensation is caffeine. The rest of the label has no trial showing fat loss.

**linha 2483**  
PT: L-carnitina e CLA  
EN: L-carnitine and CLA

**linha 2484**  
PT: As meta-análises acham efeito perto de {0} kg, com qualidade de evidência baixa a moderada. É pouco, e é caro pelo pouco.  
EN: Meta-analyses find an effect near {0} kg, with low to moderate quality of evidence. It's little, and expensive for the little.

**linha 2485**  
PT: Atrapalha o seu exame ou o seu hormônio  
EN: Interferes with your test or your hormone

**linha 2486**  
PT: Biotina: pare antes de coletar sangue  
EN: Biotin: stop before a blood draw

**linha 2487**  
PT: As cápsulas de cabelo, pele e unha são biotina em dose alta. A FDA emitiu comunicado em {0} e atualizou em {1} porque ela distorce imunoensaios — e estradiol e testosterona estão na lista de exames afetados. Em ensaio de formato competitivo o resultado sai falsamente ALTO, ou seja, seu hormônio pode parecer mais alto do que está. Pare alguns dias antes da coleta e avise o laboratório e quem prescreve.  
EN: Hair, skin and nail capsules are high-dose biotin. The FDA issued a notice in {0} and updated it in {1} because it distorts immunoassays — and estradiol and testosterone are on the list of affected tests. In a competitive-format assay the result comes out falsely HIGH, meaning your hormone can look higher than it is. Stop a few days before the draw and tell the lab and whoever prescribes.

**linha 2488**  
PT: Erva de São João (hipérico)  
EN: St. John's wort (hypericum)

**linha 2489**  
PT: Vendida como calmante natural, induz a enzima CYP{0}A{1} e, em estudo de farmacocinética, acelerou o metabolismo do etinilestradiol e derrubou a concentração dele no sangue. Em quem usa estrogênio, isso pode significar menos hormônio do que a dose diz. Também interage com antidepressivo. Não comece por conta: fale com quem prescreve.  
EN: Sold as a natural calmative, it induces the enzyme CYP{0}A{1} and, in a pharmacokinetics study, sped up the metabolism of ethinylestradiol and knocked down its concentration in the blood. In people on estrogen, this can mean less hormone than the dose says. It also interacts with antidepressants. Don't start it on your own: talk to whoever prescribes.

**linha 2490**  
PT: Creatina e creatinina  
EN: Creatine and creatinine

**linha 2491**  
PT: A creatina vira creatinina, que é o que o laboratório usa para estimar o rim. O valor sobe sem o rim ter nada. Avise antes de coletar.  
EN: Creatine turns into creatinine, which is what the lab uses to estimate the kidney. The value rises without anything wrong with the kidney. Tell them before the draw.

**linha 2499**  
PT: Nada aqui é prescrição, e o app não indica marca nem ganha nada se você comprar. Se você faz hormonização, as duas linhas que mais importam nesta tela são a da biotina e a da erva de São João.  
EN: Nothing here is a prescription, and the app doesn't recommend a brand or earn anything if you buy. If you're on hormone therapy, the two lines that matter most on this screen are the biotin one and the St. John's wort one.

**linha 2500**  
PT: <0>Na trilha masculinizar.</0> Uma atenção que só existe nesta trilha, e que junta duas coisas no mesmo exame: testosterona aumenta o hematócrito, e creatina aumenta a creatinina, que é o que o laboratório usa para estimar o rim. As duas sobem sem nada de errado acontecendo. Avise antes de coletar.  
EN: <0>On the masculinizing track.</0> One caution that only exists on this track, and that puts two things in the same test: testosterone raises hematocrit, and creatine raises creatinine, which is what the lab uses to estimate the kidney. Both rise with nothing wrong happening. Tell them before the draw.

**linha 2548**  
PT: São os que dão VOLUME, então servem para bolo e doce em que o açúcar fazia corpo. Dois avisos: em quantidade maior soltam o intestino, e apareceram associados a mais evento cardiovascular em estudo observacional de {0} e {1} — achado que ainda não é prova e que os próprios autores dizem precisar de estudo longo. Xilitol é tóxico para cachorro.  
EN: They're the ones that give BULK, so they work for cakes and sweets where sugar gave body. Two warnings: in larger amounts they loosen the bowels, and they appeared associated with more cardiovascular events in an observational study from {0} and {1} — a finding that isn't proof yet and that the authors themselves say needs long-term study. Xylitol is toxic to dogs.

**linha 2881**  
PT: Se você tem alergia a amendoim ou a nozes, pule as combinações com eles.  
EN: If you're allergic to peanuts or walnuts, skip the combinations with them.

**linha 2973**  
PT: Uma porção é de {0} a {1} ml. No dia a dia a fruta inteira vale mais que o suco, porque tem a fibra. Quem tem diabetes ou doença renal deve conversar com o profissional antes de tomar suco com frequência.  
EN: A serving is {0} to {1} ml. Day to day, whole fruit is worth more than juice, because it has the fiber. People with diabetes or kidney disease should talk to a professional before drinking juice often.

**linha 2985**  
PT: Cortar carboidrato não é obrigatório para comer bem. Se você tem diabetes, doença renal ou usa remédio, converse com o profissional antes.  
EN: Cutting carbs isn't mandatory to eat well. If you have diabetes, kidney disease or take medication, talk to a professional first.

**linha 2987**  
PT: uma regra simples, sem balança  
EN: a simple rule, no scale

**linha 2996**  
PT: Isto não substitui o plano do seu médico ou nutricionista, nem ajusta remédio ou insulina.  
EN: This doesn't replace your doctor's or dietitian's plan, nor adjust medication or insulin.

**linha 3087**  
PT: carne bovina em porções, crua; frango cru ou cozido; peixe cru em porções, temperando depois de descongelar; arroz e feijão já cozidos, em potes; legumes branqueados; pão fatiado; frutas picadas para vitamina; sopas e caldos, deixando espaço no pote  
EN: raw beef in portions; raw or cooked chicken; raw fish in portions, seasoning after thawing; already cooked rice and beans, in containers; blanched vegetables; sliced bread; chopped fruit for smoothies; soups and broths, leaving room in the container

**linha 3099**  
PT: na geladeira, e não na bancada; o que já descongelou não volta ao congelador sem antes ser cozido  
EN: in the fridge, not on the counter; what has already thawed doesn't go back in the freezer without being cooked first

**linha 3223**  
PT: Duas coisas que aparecem muito na prática: cafeína à tarde tira sono de verdade, mesmo em quem jura que não; e quem tem ansiedade costuma sentir mais. Não existe recomendação de cortar café aqui — existe a conta para você decidir. Para adolescente não existe limite definido.  
EN: Two things that show up a lot in practice: caffeine in the afternoon really takes away sleep, even in people who swear it doesn't; and people with anxiety usually feel it more. There's no recommendation to cut coffee here — there's the math for you to decide. For teenagers there's no defined limit.

**linha 3229**  
PT: Chá verde: efeito real, pequeno demais para ser plano  
EN: Green tea: a real effect, too small to be a plan

**linha 3230**  
PT: A revisão Cochrane achou, fora do Japão, diferença perto de zero — {0} kg. As estimativas mais generosas chegam a {1} kg. E a meta-análise de {2} que somou chá verde a treino encontrou ganho muito pequeno sobre treinar sozinho. Parte do efeito é da cafeína, não da catequina. Beba porque gosta.  
EN: The Cochrane review found, outside Japan, a difference near zero — {0} kg. The most generous estimates reach {1} kg. And the meta-analysis of {2} that added green tea to training found a very small gain over training alone. Part of the effect is caffeine, not catechin. Drink it because you like it.

**linha 3231**  
PT: Extrato de chá verde em cápsula: outra coisa, e com risco  
EN: Green tea extract in capsules: another thing, and with risk

**linha 3232**  
PT: Não confunda com a bebida. Existem dezenas de relatos de lesão de fígado ligados ao extrato concentrado, e a EFSA encontrou aumento de enzimas do fígado a partir de {0} mg de EGCG por dia em suplemento. A maioria se recupera ao parar, e alguns casos voltaram quando a pessoa retomou. O chá coado não tem esse histórico.  
EN: Don't confuse it with the drink. There are dozens of reports of liver injury linked to concentrated extract, and EFSA found raised liver enzymes from {0} mg of EGCG a day in a supplement. Most people recover on stopping, and some cases came back when the person resumed. Brewed tea doesn't have that history.

**linha 3233**  
PT: Hibisco: a evidência boa é de pressão, não de peso  
EN: Hibiscus: the good evidence is for blood pressure, not weight

**linha 3234**  
PT: Numa meta-análise dose-resposta com {0} ensaios e {1} pessoas, o hibisco baixou pressão contra placebo, com efeito maior acima dos {2} anos e em uso de mais de quatro semanas. Em hipertensão leve a moderada a queda ficou perto de {3} por {4} mmHg. Isso é bom e não é emagrecimento. E não substitui remédio de pressão: quem usa anti-hipertensivo conversa antes.  
EN: In a dose-response meta-analysis with {0} trials and {1} people, hibiscus lowered blood pressure versus placebo, with a larger effect above age {2} and with use over four weeks. In mild to moderate hypertension the drop was near {3} over {4} mmHg. That's good and it isn't weight loss. And it doesn't replace blood pressure medication: people on antihypertensives should talk first.

**linha 3235**  
PT: Chá emagrecedor com sene: isso é laxante  
EN: Slimming tea with senna: that's a laxative

**linha 3236**  
PT: Sene é laxante aprovado para constipação, não para peso. O que a balança mostra é água, e volta. O uso prolongado se associa a dependência do intestino, perda de potássio e relatos de arritmia. A ligação com transtorno alimentar é documentada, e isso importa num app usado por gente que já tem risco maior. Se um chá promete secar, ele está vendendo desidratação.  
EN: Senna is a laxative approved for constipation, not for weight. What the scale shows is water, and it comes back. Prolonged use is associated with bowel dependence, potassium loss and reports of arrhythmia. The link with eating disorders is documented, and that matters in an app used by people who already have higher risk. If a tea promises to dry you out, it's selling dehydration.

**linha 3239**  
PT: Chá perto da refeição atrapalha o ferro  
EN: Tea near a meal gets in the way of iron

**linha 3240**  
PT: Os polifenóis do chá prendem o ferro dos vegetais, do feijão e dos grãos — o ferro não-heme — e podem derrubar a absorção pela metade ou mais. Carne é pouco afetada. Num ensaio com isótopo em mulheres saudáveis, separar o chá da refeição por cerca de uma hora reduziu bastante o efeito. Se você tem ferritina baixa ou menstrua muito, essa uma hora vale.  
EN: Tea polyphenols bind the iron in vegetables, beans and grains — non-heme iron — and can cut absorption by half or more. Meat is little affected. In an isotope trial in healthy women, separating tea from the meal by about an hour greatly reduced the effect. If you have low ferritin or heavy periods, that one hour is worth it.

**linha 3244**  
PT: <0>Na trilha masculinizar.</0> Na sua trilha a testosterona aumenta a produção de glóbulos vermelhos, e por isso ferritina e hematócrito entram no acompanhamento. Isso não muda o chá: muda só a atenção à hora de tomar, logo abaixo.  
EN: <0>On the masculinizing track.</0> On your track testosterone increases red blood cell production, which is why ferritin and hematocrit are part of follow-up. That doesn't change tea: it only changes the attention to when you drink it, right below.

**linha 3266**  
PT: Sete calorias por grama que não saciam, e piora a parte profunda do sono mesmo quando dá sono. Não se conhece dose livre de risco.  
EN: Seven calories per gram that don't fill you, and it worsens the deep part of sleep even when it makes you sleepy. No risk-free dose is known.

**linha 3269**  
PT: Álcool tem {0} kcal por grama e não sacia: uma noite comum passa fácil de {1} kcal sem nenhuma comida junto. Ele também quebra a parte profunda do sono, que é onde o corpo se recupera do treino.  
EN: Alcohol has {0} kcal per gram and doesn't fill you: an ordinary night easily passes {1} kcal with no food alongside. It also breaks up the deep part of sleep, which is where the body recovers from training.

**linha 3270**  
PT: Sobre risco: a OMS afirmou em {0} que não se conhece dose livre de efeito, e que para câncer não existe nível seguro.  
EN: On risk: the WHO stated in {0} that no effect-free dose is known, and that for cancer there is no safe level.

**linha 3272**  
PT: O app não registra álcool nem conta dose, e não vai te cobrar. Se você faz terapia hormonal, quem prescreve é quem deve saber do seu consumo: o fígado já entra no exame de rotina.  
EN: The app doesn't log alcohol or count doses, and won't scold you. If you're on hormone therapy, whoever prescribes is who should know your consumption: the liver is already part of routine tests.

**linha 3368**  
PT: Peso, percentual de gordura e calorias podem alimentar transtorno alimentar. No Perfil dá para desligar cada um: o app continua registrando e calculando, só para de devolver o número para você.  
EN: Weight, body fat percentage and calories can feed an eating disorder. In Profile you can turn each one off: the app keeps recording and calculating, it just stops handing the number back to you.

**linha 3405**  
PT: <0>Você registra menstruação.</0> Então a linha do chá e do ferro acima é a que mais importa para você: perto da refeição, o chá derruba a absorção do ferro do feijão e dos vegetais, e uma hora de intervalo já resolve boa parte disso.  
EN: <0>You log menstruation.</0> So the tea and iron line above is the one that matters most to you: near a meal, tea drops the absorption of iron from beans and vegetables, and an hour's gap already solves a good part of that.

**linha 3436**  
PT: As metas acima já estão valendo — você não precisa ajustar nada na mão. Em hormonização, peso parado pode significar gordura saindo e músculo entrando ao mesmo tempo: é por isso que medida e foto contam mais que a balança aqui.  
EN: The goals above are already in effect — you don't need to adjust anything by hand. On hormone therapy, a steady weight can mean fat going out and muscle coming in at the same time: that's why measurements and photos count more than the scale here.

**linha 3829**  
PT: Fibra, ferro, cálcio e sódio  
EN: Fiber, iron, calcium and sodium

**linha 3830**  
PT: Referências de população, não meta sua  
EN: Population references, not your target

**linha 3831**  
PT: Caloria e proteína não contam o dia inteiro. Estes quatro são os que mais aparecem errados em quem come pouco, come fora ou come o que sobrou — e dois deles têm peso próprio em transição.  
EN: Calories and protein don't count the whole day. These four are the ones most often off in people who eat little, eat out or eat whatever's left — and two of them carry their own weight in transition.

**linha 3832**  
PT: Fibra · {0} g por dia  
EN: Fiber · {0} g per day

**linha 3833**  
PT: {0} g por dia é o PISO de uma faixa, não o teto dela. A série de revisões da Lancet, com {1} estudos prospectivos e {2} ensaios clínicos, achou a maior redução de risco entre {3} e {4} g por dia, e a curva continua descendo acima disso. Fibra também é o que mais sacia por caloria e o que mais muda o intestino — e é justamente o que some em dia de comida pronta. Para intestino preso, o que funcionou nos ensaios foi dose acima de {5} g por dia por pelo menos {6} semanas, com psyllium ou pectina; aumentar de uma vez dá gases, aumentar aos poucos não.  
EN: {0} g per day is the FLOOR of a range, not its ceiling. The Lancet series of reviews, with {1} prospective studies and {2} clinical trials, found the largest risk reduction between {3} and {4} g per day, and the curve keeps going down above that. Fiber is also what fills you up most per calorie and what changes the gut most — and it's exactly what disappears on ready-meal days. For a sluggish gut, what worked in the trials was a dose above {5} g per day for at least {6} weeks, with psyllium or pectin; raising it all at once causes gas, raising it gradually doesn't.

**linha 3834**  
PT: Ferro · {0} mg por dia  
EN: Iron · {0} mg per day

**linha 3835**  
PT: {0} mg por dia para quem menstrua, {1} mg para quem não menstrua. Quem decide qual dos dois vale aqui é o seu registro de ciclo, não a sua trilha. Menstruação intensa é a causa mais comum de falta de ferro em idade reprodutiva, e é uma relação tão normalizada que passa batido até no serviço de saúde — ferro baixo cansa, atrapalha a concentração e derruba o rendimento muito antes de virar anemia. Do outro lado: testosterona aumenta a produção de glóbulos vermelhos, e por isso ferritina, hemoglobina e hematócrito entram no acompanhamento. Num corte de {2} pessoas em hormonização, hematócrito alto foi raro.  
EN: {0} mg per day for people who menstruate, {1} mg for people who don't. Which of the two applies here is decided by your cycle log, not by your track. Heavy periods are the most common cause of low iron at reproductive age, and it's such a normalized relationship that it slips by even in the health service — low iron tires you, hurts concentration and drags down performance long before it becomes anemia. On the other side: testosterone raises red blood cell production, and that's why ferritin, hemoglobin and hematocrit are part of follow-up. In a cross-section of {2} people on hormone therapy, high hematocrit was rare.

**linha 3836**  
PT: Cálcio · {0} mg por dia  
EN: Calcium · {0} mg per day

**linha 3837**  
PT: {0} mg por dia para adultos. Importa para todo mundo e tem peso próprio em transição, mas não pelo motivo que costuma circular: a hormonização em si não derruba o osso. O que a literatura aponta como atenção é massa óssea já baixa antes de começar, interrupção do hormônio, e bloqueio puberal sem hormonização em seguida. Cálcio, vitamina D e treino de força são os três que dá para fazer — e na meta-análise de {1} grupos de exercício, todos os tipos de treino melhoraram a densidade óssea.  
EN: {0} mg per day for adults. It matters for everyone and carries its own weight in transition, but not for the reason that usually circulates: hormone therapy itself doesn't wear down bone. What the literature flags as a concern is bone mass already low before starting, stopping the hormone, and puberty blockers with no hormone therapy afterward. Calcium, vitamin D and strength training are the three you can do — and in the meta-analysis of {1} exercise groups, every type of training improved bone density.

**linha 3838**  
PT: Sódio · no máximo {0} mg por dia  
EN: Sodium · at most {0} mg per day

**linha 3839**  
PT: Menos de {0} mg por dia, o que dá mais ou menos {1} g de sal. É o único desta lista em que o alvo é não passar. Quase todo o excesso vem de comida industrializada e de embutido, não do saleiro.  
EN: Less than {0} mg per day, which is roughly {1} g of salt. It's the only one on this list where the goal is to not go over. Almost all of the excess comes from processed food and cured meats, not the salt shaker.

**linha 9417**  
PT: <0>Dica:</0> Quem tem doença renal deve evitar carambola: ela tem uma substância que o rim doente não dá conta de eliminar. Para rim saudável, não há problema.  
EN: <0>Tip:</0> People with kidney disease should avoid starfruit: it contains a substance a diseased kidney can't clear. For healthy kidneys, there's no problem.

**linha 9460**  
PT: <0>Dica:</0> Beterraba pode deixar a urina avermelhada no dia seguinte. É normal e não é sangue.  
EN: <0>Tip:</0> Beet can turn urine reddish the next day. It's normal and it isn't blood.

**linha 9644**  
PT: <0>Dica:</0> Boldo é remédio popular para má digestão, mas não é inofensivo: não deve ser usado todo dia nem na gravidez. Se a digestão incomoda sempre, isso é conversa com quem te atende.  
EN: <0>Tip:</0> Boldo is a folk remedy for indigestion, but it isn't harmless: it shouldn't be used every day or during pregnancy. If digestion bothers you all the time, that's a conversation for whoever looks after your care.

**linha 9744**  
PT: <0>Dica:</0> É chá caseiro conhecido no Brasil para diarreia. Não substitui soro nem atendimento: diarreia com febre ou sangue é para procurar serviço de saúde.  
EN: <0>Tip:</0> It's a home tea known in Brazil for diarrhea. It doesn't replace oral rehydration or care: diarrhea with fever or blood is a reason to seek a health service.

**linha 9836**  
PT: <0>Dica:</0> A medida é essa e não é para improvisar: sal a mais piora a desidratação. Em diarreia forte, vômito que não para ou criança pequena, o certo é o sal de reidratação da farmácia e procurar atendimento.  
EN: <0>Tip:</0> This is the measure and it's not for improvising: too much salt worsens dehydration. In severe diarrhea, vomiting that won't stop or a small child, the right thing is the pharmacy's oral rehydration salts and seeking care.

**linha 9853**  
PT: <0>Dica:</0> Aqui é a FOLHA, não a polpa, que foi estudada para ansiedade leve, e com evidência ainda fraca. Quem usa remédio para dormir ou para ansiedade deve avisar quem prescreveu.  
EN: <0>Tip:</0> Here it's the LEAF, not the pulp, that was studied for mild anxiety, and with evidence still weak. If you take medication for sleep or anxiety, tell whoever prescribed it.

---

## Treino e progresso — 71 linhas

Quem revisa: educador(a) físico(a) ou fisioterapeuta.

**linha 10**  
PT: Primeiro contato. A carga certa é aquela em que você termina a série e ainda faria mais {0} repetições. Dor leve no dia seguinte é normal; dor que trava não é.  
EN: First contact. The right load is the one where you finish the set and could still do {0} more reps. Mild soreness the next day is normal; pain that locks you up is not.

**linha 184**  
PT: Creatina  
EN: Creatine

**linha 185**  
PT: o único suplemento com evidência forte, e o efeito dele é pequeno  
EN: the only supplement with strong evidence, and its effect is small

**linha 186**  
PT: O único suplemento que o app cita por nome. O app não indica marca e não ganha nada se você comprar.  
EN: The only supplement the app mentions by name. The app doesn't recommend a brand and earns nothing if you buy.

**linha 187**  
PT: O que ela faz, e quanto  
EN: What it does, and how much

**linha 188**  
PT: Aumenta a reserva de energia rápida do músculo, o que rende um pouco mais de trabalho em série pesada. Medindo músculo direto, por ressonância e ultrassom, o ganho extra foi de {0} a {1} cm de espessura — pequeno e real. Ela não queima gordura, não é hormônio e não muda nada ligado a transição.  
EN: It increases the muscle's quick-energy reserve, which gives a little more work in heavy sets. Measuring muscle directly, by MRI and ultrasound, the extra gain was {0} to {1} cm of thickness — small and real. It doesn't burn fat, it isn't a hormone and it doesn't change anything related to transition.

**linha 189**  
PT: Quem ganha mais  
EN: Who gains the most

**linha 190**  
PT: Quem come pouca ou nenhuma carne. A reserva de creatina do corpo vem sobretudo da carne, então quem não come carne, ou come muito pouco, começa com o tanque mais baixo e sobe mais. Numa revisão de nove estudos, esse grupo ganhou massa magra, força e resistência muscular.  
EN: People who eat little or no meat. The body's creatine reserve comes mostly from meat, so people who don't eat meat, or eat very little, start with a lower tank and rise more. In a review of nine studies, this group gained lean mass, strength and muscular endurance.

**linha 191**  
PT: A dose  
EN: The dose

**linha 192**  
PT: {0} a {1} g por dia, da versão monoidratada, todo dia, inclusive nos dias sem treino. Não precisa de fase de saturação, não precisa de horário e não precisa de ciclo de pausa. As versões caras com outros nomes não se mostraram melhores que a monoidratada.  
EN: {0} to {1} g a day, of the monohydrate form, every day, including non-training days. No loading phase, no timing and no cycling off. The expensive versions with other names weren't shown to be better than monohydrate.

**linha 193**  
PT: O preço  
EN: The price

**linha 194**  
PT: É o suplemento mais barato por efeito que existe. Um pote de {0} g, na dose de {1} g, dura cerca de cem dias, e custa bem menos que um pote de whey — que rende duas semanas e substitui comida que você poderia comprar.  
EN: It's the cheapest supplement per effect there is. A {0} g tub, at a {1} g dose, lasts about a hundred days, and costs far less than a tub of whey — which lasts two weeks and replaces food you could buy.

**linha 195**  
PT: Creatinina no exame: atenção  
EN: Creatinine on lab tests: heads up

**linha 196**  
PT: A creatina vira creatinina no corpo, e creatinina é justamente o que o laboratório usa para estimar como está o rim. Quem toma creatina costuma ver esse valor subir um pouco sem ter nada no rim. Avise quem te acompanha que você usa, antes de coletar — senão o exame vira susto, ou vira investigação que não precisava acontecer.  
EN: Creatine turns into creatinine in the body, and creatinine is exactly what the lab uses to estimate how your kidneys are doing. People who take creatine usually see this value rise a little without anything wrong with the kidneys. Tell whoever follows your care that you take it, before the blood draw — otherwise the test becomes a scare, or an investigation that didn't need to happen.

**linha 197**  
PT: O que ela não é  
EN: What it isn't

**linha 198**  
PT: Não é esteroide e não tem nada a ver com bloqueador ou com testosterona.  
EN: It isn't a steroid and has nothing to do with blockers or testosterone.

**linha 199**  
PT: Quando não faz sentido  
EN: When it doesn't make sense

**linha 200**  
PT: Se você ainda não treina com regularidade, não bate a proteína do dia ou dorme mal, creatina não vai aparecer em nada. Ela é a última coisa da fila, não a primeira. E quem tem doença de rim, ou está em gestação, pergunta antes.  
EN: If you don't train regularly yet, don't hit your daily protein or sleep badly, creatine won't show up in anything. It's the last thing in line, not the first. And if you have kidney disease, or are pregnant, ask first.

**linha 201**  
PT: Nenhum destes estudos foi feito em pessoas trans, e nenhum olhou interação com hormonização.  
EN: None of these studies was done on trans people, and none looked at interactions with hormone therapy.

**linha 475**  
PT: Faltam {0} kcal para o superávit do dia. Treino sem comida suficiente não vira músculo: um lanche com proteína e carboidrato resolve.  
EN: {0} kcal to go for today's surplus. A workout without enough food doesn't turn into muscle: a snack with protein and carbs fixes it.

**linha 476**  
PT: Sugestão de comida, não é dieta<0>Com condição de saúde ou histórico de transtorno alimentar, procure profissional.</0>  
EN: Food suggestion, not a diet<0>If you have a health condition or a history of an eating disorder, see a professional.</0>

**linha 477**  
PT: É uma conta feita com os números que você digitou e pode estar errada para você. <0>Procure profissional</0> se tem condição de saúde, está em gestação, usa remédio contínuo, tem alergia alimentar, tem ou já teve transtorno alimentar, ou algum exame veio alterado.  
EN: It's a calculation made from the numbers you typed in and it may be wrong for you. <0>See a professional</0> if you have a health condition, are pregnant, take ongoing medication, have a food allergy, have or have had an eating disorder, or if a lab result came back abnormal.

**linha 478**  
PT: Tudo nesta aba — a meta de caloria, o cardápio, a ordem das receitas — é <0>sugestão montada a partir dos números que você digitou</0>: peso, altura, idade e nível de atividade. É um ponto de partida razoável para a maioria das pessoas, e pode estar errado para você.  
EN: Everything in this tab — the calorie goal, the meal plan, the order of the recipes — is a <0>suggestion built from the numbers you typed in</0>: weight, height, age and activity level. It's a reasonable starting point for most people, and it may be wrong for you.

**linha 479**  
PT: O app não sabe do seu exame de sangue, da sua medicação, de como está o seu intestino, de condição de saúde nem do seu histórico com comida. Quem prescreve dieta é nutricionista ou médico — é profissão regulamentada, e por um motivo.  
EN: The app doesn't know about your blood tests, your medication, how your gut is doing, health conditions or your history with food. Prescribing a diet is for a dietitian or doctor — it's a regulated profession, for a reason.

**linha 480**  
PT: Nos casos acima, o que está aqui não serve como plano.  
EN: In the cases above, what's here doesn't work as a plan.

**linha 481**  
PT: E vale dizer o óbvio: <0>você pode ignorar qualquer sugestão daqui.</0> Nada nesta tela cobra nada de ninguém, e um dia fora da conta não desfaz nada.  
EN: And it's worth saying the obvious: <0>you can ignore any suggestion here.</0> Nothing on this screen charges anyone anything, and a day outside the numbers undoes nothing.

**linha 486**  
PT: Proteína + carboidrato integral. É a refeição que define sua fome o dia todo.  
EN: Protein + whole-grain carbs. It's the meal that sets your hunger for the whole day.

**linha 489**  
PT: Fruta com proteína. Evita o ataque de fome antes do almoço.  
EN: Fruit with protein. Avoids the hunger attack before lunch.

**linha 491**  
PT: Proteína do tamanho da palma da mão, carboidrato do tamanho do punho, salada à vontade.  
EN: Protein the size of your palm, carbs the size of your fist, all the salad you want.

**linha 493**  
PT: Se treina à noite, coma carboidrato aqui — é o combustível do treino.  
EN: If you train at night, eat carbs here — it's the fuel for your workout.

**linha 495**  
PT: Mais proteína e legumes, menos carboidrato. Ajuda no sono e na perda de gordura.  
EN: More protein and vegetables, fewer carbs. It helps sleep and fat loss.

**linha 497**  
PT: Opcional. Proteína de digestão lenta ajuda a recuperação durante a noite.  
EN: Optional. Slow-digesting protein helps recovery overnight.

**linha 502**  
PT: Primeiro o app estima quanto seu corpo gasta parado, pela fórmula de Mifflin-St Jeor, com seu peso, altura, idade e sexo da fórmula. Depois multiplica pela sua atividade fora do treino. Isso dá {0} kcal de gasto estimado. A sua meta fica acima do seu gasto, porque construir massa custa energia. É estimativa, com margem de uns {1}% para mais ou para menos — se o peso não se mexer em três semanas, o número está errado para você.  
EN: First the app estimates how much your body burns at rest, using the Mifflin-St Jeor formula, with your weight, height, age and the formula's sex. Then it multiplies by your activity outside of training. That gives {0} kcal of estimated expenditure. Your goal sits above your expenditure, because building mass costs energy. It's an estimate, with a margin of about {1}% either way — if your weight doesn't move in three weeks, the number is wrong for you.

**linha 504**  
PT: São {0} g por quilo do seu peso. A meta-análise com {1} estudos achou que o ganho extra para de render perto de {2} g por quilo, então este alvo tem folga de propósito. Na trilha masculinizar, proteína alta é o que transforma o estímulo do treino em massa — e massa nas costas e nos ombros é o que mais muda a leitura do corpo.  
EN: That's {0} g per kilogram of your weight. The meta-analysis of {1} studies found that the extra gain stops paying off around {2} g per kilogram, so this target has slack on purpose. On the masculinizing track, high protein is what turns the training stimulus into mass — and mass on the back and shoulders is what changes how your body reads the most.

**linha 506**  
PT: Ele é o combustível do treino de força. Cortar carboidrato num plano que pede carga alta é o jeito mais rápido de treinar mal e perder massa. O que importa é o total do dia, não o horário em que ele entra.  
EN: They're the fuel for strength training. Cutting carbs in a plan that calls for heavy loads is the fastest way to train badly and lose mass. What matters is the day's total, not the time they come in.

**linha 508**  
PT: A divisão por refeição existe só para espalhar a proteína ao longo do dia, porque assim ela é melhor aproveitada que concentrada numa refeição só. Se o seu dia não cabe em cinco refeições, junte: o total do dia é o que conta. Pular café da manhã não engorda nem emagrece sozinho.  
EN: Splitting by meal exists only to spread protein across the day, because that way it's used better than concentrated in a single meal. If your day doesn't fit five meals, combine them: the day's total is what counts. Skipping breakfast doesn't make you gain or lose weight on its own.

**linha 510**  
PT: A meta sai da referência europeia de ingestão adequada, não da conta de {0} ml por quilo que circula por aí e que não tem respaldo oficial. Em dia de treino entra a reposição do suor. Sede e urina clara dizem mais que o número.  
EN: The goal comes from the European adequate-intake reference, not from the {0} ml per kilo rule going around that has no official backing. On training days, sweat replacement is added. Thirst and pale urine say more than the number.

**linha 512**  
PT: Sugerir meta abaixo do seu gasto em repouso, descer de {0} kcal, ou propor déficit para quem já está abaixo do peso. Essas três travas são fixas e não têm botão para desligar.  
EN: Suggesting a goal below your resting expenditure, going below {0} kcal, or proposing a deficit for someone who is already underweight. These three safeguards are fixed and have no off switch.

**linha 518**  
PT: Proteína em todas as refeições mantém a saciedade e protege a massa muscular enquanto você perde gordura.  
EN: Protein at every meal keeps you full and protects muscle mass while you lose fat.

**linha 965**  
PT: <0>O app não interpreta.</0> Ele não diz se o valor está bom, alto ou baixo, e não existe faixa de referência aqui — ela muda de laboratório para laboratório e de pessoa para pessoa. Quem lê exame é quem te acompanha.  
EN: <0>The app doesn't interpret.</0> It doesn't say whether a value is good, high or low, and there's no reference range here — it changes from lab to lab and from person to person. Whoever reads tests is whoever follows your care.

**linha 969**  
PT: o que a hormonização faz com o osso, e o que fazer a respeito  
EN: what hormone therapy does to bone, and what to do about it

**linha 970**  
PT: O medo é o contrário do achado  
EN: The fear is the opposite of the finding

**linha 971**  
PT: Nos estudos, a hormonização em pessoas adultas não aparece associada a perda óssea importante. Na meta-análise com {0} homens trans, a densidade na coluna, no quadril, no colo do fêmur e no corpo inteiro não mudou depois de {1} e {2} meses de testosterona, e o marcador de formação de osso subiu.  
EN: In studies, hormone therapy in adults isn't associated with significant bone loss. In the meta-analysis of {0} trans men, density at the spine, hip, femoral neck and whole body didn't change after {1} and {2} months of testosterone, and the bone-formation marker went up.

**linha 972**  
PT: O que derruba osso é a falta  
EN: What brings bone down is the lack

**linha 973**  
PT: Ficar sem hormônio nenhum é o que a literatura aponta como risco — e isso pesa mais depois de cirurgia que retira ovário ou testículo, porque aí o corpo não produz mais por conta. Interromper por conta própria, ou ficar meses sem conseguir a medicação, não é neutro. Se faltou, isso é assunto de consulta, não de esperar passar.  
EN: Going without any hormone is what the literature points to as a risk — and that weighs more after surgery that removes the ovaries or testicles, because then the body no longer produces on its own. Stopping on your own, or going months unable to get the medication, isn't neutral. If it ran out, that's a matter for a consultation, not for waiting it out.

**linha 974**  
PT: Cálcio, vitamina D e sol  
EN: Calcium, vitamin D and sun

**linha 975**  
PT: São a parte que não depende de receita. O app acompanha o cálcio do seu dia no painel "Além das calorias", e vitamina D está na lista de exames aqui desta tela.  
EN: These are the part that doesn't depend on a prescription. The app tracks your day's calcium in the "Beyond calories" panel, and vitamin D is on the test list on this screen.

**linha 976**  
PT: Treino de força é a outra metade  
EN: Strength training is the other half

**linha 977**  
PT: Na meta-análise de {0} grupos de exercício, todos os tipos de treino melhoraram a densidade óssea, com os maiores efeitos do treino de força no quadril. É mais um motivo para o plano do app ser de carga, e não só de caminhada.  
EN: In the meta-analysis of {0} exercise groups, all types of training improved bone density, with the biggest effects from strength training at the hip. It's one more reason the app's plan is about load, and not just walking.

**linha 978**  
PT: Quando pedir densitometria  
EN: When to ask for a bone density scan

**linha 979**  
PT: Quem decide é quem te acompanha. O que a revisão recomenda é limiar baixo para pedir quando existe fator de risco, e tratar seguindo as mesmas diretrizes da população geral. Dá para anotar o resultado aqui mesmo, como T-score.  
EN: Whoever follows your care decides. What the review recommends is a low threshold to ask for one when there's a risk factor, and treating by the same guidelines as the general population. You can log the result right here, as a T-score.

**linha 980**  
PT: Densidade óssea é um número intermediário: o que importa de verdade é fratura, e falta dado sobre fratura em pessoas trans. Nada aqui é motivo para mudar nada por conta própria.  
EN: Bone density is an intermediate number: what really matters is fractures, and data on fractures in trans people is lacking. Nothing here is a reason to change anything on your own.

**linha 1040**  
PT: Sua média está bem abaixo da meta. Déficit grande demais derruba o rendimento no treino e faz perder massa muscular junto com a gordura. A proteína está abaixo do alvo: faltam cerca de {0} g por dia. Uma fonte proteica a mais no lanche da tarde resolve. A adesão ao treino está em {1}%. Se a rotina apertou, troque a academia por casa ou calistenia: os três estão montados no app. Foram {2} dias de treino de voz no período. Dez minutos por dia rendem mais que uma hora no fim de semana. No período o peso variou -{3} kg.  
EN: Your average is well below the goal. A deficit that's too big drops training performance and makes you lose muscle mass along with the fat. Protein is below target: about {0} g a day are missing. One more protein source at the afternoon snack fixes it. Workout adherence is at {1}%. If the routine got tight, swap the gym for home or calisthenics: all three are built into the app. There were {2} days of voice training in the period. Ten minutes a day does more than an hour on the weekend. In the period, weight changed by -{3} kg.

**linha 4734**  
PT: Tontura: pare e sente  
EN: Dizziness: stop and sit down

**linha 6149**  
PT: Massagear panturrilha inchada, quente e dolorida: pode ser trombose, procure atendimento  
EN: Massaging a swollen, warm, painful calf: it could be a clot, seek care

**linha 12282**  
PT: Ainda não há refeições registradas suficientes para uma análise. Registre pelo menos uma semana completa para os números fazerem sentido.  
EN: There aren't enough meals logged yet for an analysis. Log at least one full week for the numbers to make sense.

**linha 12283**  
PT: Você tem comido acima da sua meta na média do mês. Sem número, para não atrapalhar: se quiser ver quanto, dá para voltar a mostrar no Perfil.  
EN: You've been eating above your goal on the monthly average. No number, so it doesn't get in the way: if you want to see how much, you can show it again in Profile.

**linha 12284**  
PT: Você tem comido bem abaixo da meta na média do mês. Comer pouco demais derruba o rendimento no treino e faz perder massa junto com a gordura — e isso vale mesmo sem olhar número.  
EN: You've been eating well below your goal on the monthly average. Eating too little drags down your training performance and makes you lose muscle along with the fat — and that holds even if you don't look at the number.

**linha 12285**  
PT: Sua média do mês está dentro da faixa da meta.  
EN: Your monthly average is within your goal range.

**linha 12286**  
PT: Sua média está bem abaixo da meta. Déficit grande demais derruba o rendimento no treino e faz perder massa muscular junto com a gordura.  
EN: Your average is well below your goal. A deficit that's too big drags down your training performance and makes you lose muscle along with the fat.

**linha 12287**  
PT: Sua média calórica está cerca de {0} kcal por dia acima da meta — o equivalente a aproximadamente {1} kg de gordura por mês.  
EN: Your calorie average is about {0} kcal per day above your goal — the equivalent of roughly {1} kg of fat per month.

**linha 12288**  
PT: Sua média calórica está dentro da faixa da meta, que é exatamente onde o resultado aparece de forma consistente.  
EN: Your calorie average is within your goal range, which is exactly where results show up consistently.

**linha 12289**  
PT: A proteína está abaixo do alvo. Uma fonte proteica a mais no lanche da tarde costuma resolver.  
EN: Protein is below target. One more protein source at the afternoon snack usually fixes it.

**linha 12290**  
PT: A proteína está no alvo, que é o que mais protege a massa muscular.  
EN: Protein is on target, which is what protects muscle mass the most.

**linha 12291**  
PT: A proteína está abaixo do alvo: faltam cerca de {0} g por dia. Uma fonte proteica a mais no lanche da tarde resolve.  
EN: Protein is below target: about {0} g per day short. One more protein source at the afternoon snack fixes it.

**linha 12292**  
PT: A proteína está no alvo, que é o fator que mais protege a massa muscular.  
EN: Protein is on target, which is the factor that protects muscle mass the most.

**linha 12293**  
PT: A adesão ao treino está ótima — constância vale mais que intensidade.  
EN: Training adherence is great — consistency beats intensity.

**linha 12294**  
PT: A adesão ao treino está em {0}%. Se a rotina apertou, troque a academia por casa ou calistenia: os três estão montados no app.  
EN: Training adherence is at {0}%. If your routine got tight, swap the gym for home or calisthenics: all three are set up in the app.

**linha 12295**  
PT: O treino de voz está muito constante, e constância é justamente o que faz a voz mudar.  
EN: Voice training is very consistent, and consistency is exactly what makes the voice change.

**linha 12296**  
PT: Foram {0} dias de treino de voz no período. Dez minutos por dia rendem mais que uma hora no fim de semana.  
EN: That was {0} days of voice training in the period. Ten minutes a day gives more than an hour on the weekend.

**linha 12297**  
PT: No período o peso variou {0} kg.  
EN: Over the period your weight changed by {0} kg.

---

## Trilhas (texto que muda por trilha) — 42 linhas

Quem revisa: profissional de saúde trans + educador(a) físico(a).

**linha 11393**  
PT: Com estrogênio a massa magra tende a cair, então o treino de força e a proteína viram proteção, não estética.  
EN: With estrogen, lean mass tends to drop, so strength training and protein become protection, not aesthetics.

**linha 11430**  
PT: São {0} g por quilo do seu peso. A meta-análise com {1} estudos achou que o ganho extra para de render perto de {2} g por quilo, então este alvo tem folga de propósito. Na trilha feminilizar, proteína alta deixa de ser estética e vira proteção: com estrogênio a massa magra tende a cair sozinha, e comer pouca proteína acelera essa perda.  
EN: That's {0} g per kilogram of your weight. The meta-analysis of {1} studies found that the extra gain stops paying off around {2} g per kilogram, so this target has slack on purpose. On the feminizing track, high protein stops being about aesthetics and becomes protection: with estrogen, lean mass tends to drop on its own, and eating little protein speeds up that loss.

**linha 11431**  
PT: <0>Na trilha feminilizar.</0> Estrogênio protege o osso, mas o tempo de bloqueador antes dele é justamente quando o osso fica mais exposto. Por isso vitamina D e cálcio deixam de ser detalhe nesta trilha, e a diretriz já pede {0}-OH vitamina D no acompanhamento. Proteína em dia é o que protege a massa magra.  
EN: <0>On the feminizing track.</0> Estrogen protects bone, but the time on a blocker before it is exactly when bone is most exposed. That's why vitamin D and calcium stop being a detail on this track, and the guideline already asks for {0}-OH vitamin D in follow-up. Enough protein is what protects lean mass.

**linha 11434**  
PT: <0>Na trilha feminilizar.</0> Estrogênio e antiandrógeno já entram na conta de pressão e de coagulação que quem te acompanha faz. Hibisco é bebida, não é tratamento de pressão, e não substitui o que foi prescrito.  
EN: <0>On the feminizing track.</0> Estrogen and antiandrogen already enter the blood-pressure and clotting math that whoever follows your care does. Hibiscus is a drink, not a blood-pressure treatment, and doesn't replace what was prescribed.

**linha 11436**  
PT: Para mulheres trans, um detalhe que muda a conversa  
EN: For trans women, a detail that changes the conversation

**linha 11437**  
PT: A massa óssea baixa costuma já estar lá ANTES de começar o tratamento, e não ser causada por ele. No estudo brasileiro de Porto Alegre, {0}% das {1} mulheres trans avaliadas tinham massa óssea baixa para a idade, contra nenhuma do grupo de comparação — e isso apareceu ligado a massa magra menor, não ao hormônio. Nas {2} reavaliadas quase três anos depois, o osso ficou estável e a massa magra caiu. É mais um argumento para treinar força.  
EN: Low bone mass is usually already there BEFORE starting treatment, and isn't caused by it. In the Brazilian study in Porto Alegre, {0}% of the {1} trans women assessed had low bone mass for their age, versus none in the comparison group — and it appeared linked to lower lean mass, not to the hormone. In the {2} reassessed almost three years later, bone stayed stable and lean mass dropped. It's one more argument for strength training.

**linha 11438**  
PT: Pele seca com estrogênio e antiandrógeno  
EN: Dry skin with estrogen and antiandrogen

**linha 11439**  
PT: A pele fica mais fina, mais seca e mais sensível. Troque o sabonete por um de limpeza sem espuma, aumente a densidade do hidratante e reduza a frequência dos ácidos.  
EN: Skin becomes thinner, drier and more sensitive. Swap the soap for a non-foaming cleanser, increase the moisturizer's richness and reduce how often you use acids.

**linha 11539**  
PT: Com estrogênio e antiandrógeno  
EN: With estrogen and antiandrogen

**linha 11540**  
PT: Costumam frear a queda. Fazer voltar o que já caiu é raro só com hormônio.  
EN: They tend to slow the loss. Bringing back what has already fallen out is rare with hormones alone.

**linha 11541**  
PT: Com dermatologista  
EN: With a dermatologist

**linha 11542**  
PT: Dá para discutir minoxidil, transplante e cirurgia da linha do cabelo. Minoxidil em comprimido faz nascer pelo no corpo: a dose é de quem te acompanha.  
EN: You can discuss minoxidil, transplant and hairline surgery. Oral minoxidil makes body hair grow: the dose is for whoever follows your care.

**linha 11557**  
PT: O que o estrogênio faz  
EN: What estrogen does

**linha 11558**  
PT: A massa magra tende a cair e a gordura a redistribuir para quadril e coxa. A maior parte da mudança de músculo acontece no primeiro ano; a de gordura continua por vários anos. Isso significa que o peso na balança diz pouco: o que muda é onde o corpo guarda.  
EN: Lean mass tends to drop and fat to redistribute to hips and thighs. Most of the muscle change happens in the first year; the fat change continues for several years. That means the weight on the scale says little: what changes is where the body stores.

**linha 11559**  
PT: Por que treinar força mesmo assim  
EN: Why strength-train anyway

**linha 11560**  
PT: Com a massa magra caindo sozinha, o treino de força deixa de ser estética e vira proteção: é o que segura força, densidade óssea e metabolismo. Parar de treinar durante a transição acelera a perda.  
EN: With lean mass dropping on its own, strength training stops being about aesthetics and becomes protection: it's what holds on to strength, bone density and metabolism. Stopping training during transition speeds up the loss.

**linha 11568**  
PT: Pelo facial responde devagar e o estrogênio sozinho quase não reduz o que já existe. Quem busca remoção definitiva costuma precisar de muitas sessões ao longo de um a dois anos. Não é lentidão sua.  
EN: Facial hair responds slowly and estrogen alone barely reduces what already exists. People who want permanent removal usually need many sessions over one to two years. It's not that you're slow.

**linha 11570**  
PT: Laser funciona melhor em pelo escuro e pele clara; eletrólise funciona em qualquer cor, é mais lenta e é a única considerada definitiva. Muita gente combina as duas. Avaliação com profissional antes.  
EN: Laser works best on dark hair and light skin; electrolysis works on any color, is slower and is the only one considered permanent. Many people combine the two. Assessment with a professional first.

**linha 11572**  
PT: Suspenda ácidos e retinoides de {0} a {1} dias antes e {2} dias depois. Protetor solar rigoroso na área nas semanas seguintes, senão aparece mancha.  
EN: Stop acids and retinoids {0} to {1} days before and {2} days after. Strict sunscreen on the area in the following weeks, otherwise marks appear.

**linha 11631**  
PT: Estrogênio: o que acontece e quando  
EN: Estrogen: what happens and when

**linha 11632**  
PT: Primeiros {0} a {1} meses  
EN: First {0} to {1} months

**linha 11633**  
PT: Pele mais fina e seca, menos oleosidade, redução de libido, começo de sensibilidade e crescimento mamário, que costuma doer no começo.  
EN: Thinner, drier skin, less oiliness, reduced libido, the start of sensitivity and breast growth, which usually hurts at first.

**linha 11634**  
PT: {0} meses a {1} anos  
EN: {0} months to {1} years

**linha 11635**  
PT: Redistribuição de gordura para quadril e coxa, menos massa muscular, pelo do corpo mais fino e lento. O desenvolvimento mamário continua por anos.  
EN: Fat redistribution to hips and thighs, less muscle mass, finer and slower body hair. Breast development continues for years.

**linha 11636**  
PT: O que não muda com estrogênio  
EN: What doesn't change with estrogen

**linha 11637**  
PT: Voz, altura, estrutura óssea e pelo facial já estabelecido. Voz é treino ou cirurgia; pelo facial é laser ou eletrólise.  
EN: Voice, height, bone structure and already established facial hair. Voice is training or surgery; facial hair is laser or electrolysis.

**linha 11640**  
PT: Não conte com o hormônio para evitar gravidez  
EN: Don't count on the hormone to prevent pregnancy

**linha 11641**  
PT: A produção de espermatozoide cai, mas em algumas pessoas continua durante o tratamento. Se existe chance de gravidez, converse sobre método com quem te acompanha.  
EN: Sperm production drops, but in some people it continues during treatment. If there's a chance of pregnancy, talk about a method with whoever follows your care.

**linha 11642**  
PT: Não há garantia de que a fertilidade volte, mesmo parando depois. Pergunte sobre congelar sêmen antes da primeira dose.  
EN: There's no guarantee fertility comes back, even after stopping. Ask about freezing sperm before the first dose.

**linha 11652**  
PT: Quem usa estradiol injetável costuma sentir diferença entre o começo e o fim do intervalo, em humor, energia e pele. Isso não é ciclo menstrual e não tem a mesma literatura por trás: o que existe é bem menos do que para menstruação, e varia muito com a via e a dose.  
EN: People on injectable estradiol often feel a difference between the start and the end of the interval, in mood, energy and skin. That isn't a menstrual cycle and doesn't have the same literature behind it: what exists is much less than for menstruation, and varies a lot with route and dose.

**linha 11654**  
PT: Por isso aqui não tem previsão de sintoma, e sim registro. Se em dois ou três meses aparecer um padrão claro perto do fim do intervalo, isso é informação útil para levar a quem acompanha a sua hormonização — quem decide dose e intervalo é essa pessoa.  
EN: That's why there's no symptom forecast here, only logging. If in two or three months a clear pattern appears near the end of the interval, that's useful information to take to whoever follows your hormone therapy — whoever decides dose and interval is that person.

**linha 11655**  
PT: O app não orienta dose nem via. Isso é com quem prescreve.  
EN: The app doesn't guide dose or route. That's for whoever prescribes.

**linha 11727**  
PT: São {0} g por quilo do seu peso. A meta-análise com {1} estudos achou que o ganho extra para de render perto de {2} g por quilo, então este alvo tem folga de propósito. Na trilha de melhorar, proteína suficiente é o que evita perder força com o tempo, e é o nutriente que mais sacia por caloria.  
EN: That's {0} g per kilogram of your weight. The meta-analysis of {1} studies found that the extra gain stops paying off around {2} g per kilogram, so this target has slack on purpose. On the feel-better track, enough protein is what prevents losing strength over time, and it's the nutrient that fills you up the most per calorie.

**linha 11831**  
PT: Força e caminhada são as duas modalidades com melhor relação entre efeito sobre sintomas depressivos e chance de você não desistir.  
EN: Strength and walking are the two types of exercise with the best balance between effect on depressive symptoms and the chance that you won't give up.

**linha 11903**  
PT: Continuar com tontura ou dor no peito: pare e procure ajuda  
EN: Continuing with dizziness or chest pain: stop and get help

**linha 11909**  
PT: Vitamina B{0}, se você é vegana  
EN: Vitamin B{0}, if you're vegan

**linha 11910**  
PT: Não é opcional: planta não fornece B{0} de forma confiável. Alimento fortificado ou cápsula resolvem, e o que decide a deficiência é usar ou não — não há quanto tempo você é vegana. Quem come carne ou ovo com regularidade não precisa.  
EN: It's not optional: plants don't reliably provide B{0}. Fortified food or capsules solve it, and what decides deficiency is using it or not — not how long you've been vegan. People who eat meat or eggs regularly don't need it.

**linha 11922**  
PT: Vitamina B{0}, se você é vegano  
EN: Vitamin B{0}, if you're vegan

**linha 11923**  
PT: Não é opcional: planta não fornece B{0} de forma confiável. Alimento fortificado ou cápsula resolvem, e o que decide a deficiência é usar ou não — não há quanto tempo você é vegano. Quem come carne ou ovo com regularidade não precisa.  
EN: It's not optional: plants don't reliably provide B{0}. Fortified food or capsules solve it, and what decides deficiency is using it or not — not how long you've been vegan. People who eat meat or eggs regularly don't need it.

**linha 11935**  
PT: Vitamina B{0}, se você é vegane  
EN: Vitamin B{0}, if you're vegan

**linha 11936**  
PT: Não é opcional: planta não fornece B{0} de forma confiável. Alimento fortificado ou cápsula resolvem, e o que decide a deficiência é usar ou não — não há quanto tempo você é vegane. Quem come carne ou ovo com regularidade não precisa.  
EN: It's not optional: plants don't reliably provide B{0}. Fortified food or capsules solve it, and what decides deficiency is using it or not — not how long you've been vegan. People who eat meat or eggs regularly don't need it.

**linha 11957**  
PT: Com menos de {0} anos o app não mostra calorias. Continue registrando o que comeu: o app guarda tudo igual, só não devolve o número para a tela.  
EN: Under {0} years old the app doesn't show calories. Keep logging what you ate: the app keeps everything the same, it just doesn't hand the number back to the screen.

---

## Perfil e primeiros passos — 37 linhas

Quem revisa: psicóloga(o) ou profissional de saúde trans.

**linha 108**  
PT: São os {0} da norma da Anvisa. Alergia esconde a receita inteira, não só avisa.  
EN: These are the {0} from the Anvisa standard. An allergy hides the whole recipe, it doesn't just warn you.

**linha 110**  
PT: O que você marcar some do plano, do aquecimento e do alongamento, e o app põe outro exercício no lugar. Não é desistir de nada: é treinar o que dá hoje.  
EN: Whatever you check disappears from the plan, the warm-up and the stretching, and the app puts another exercise in its place. It's not giving up on anything: it's training what works today.

**linha 111**  
PT: Dor que não passa é consulta, não é ajuste de treino. Isto aqui só evita que o app insista no que te machuca.  
EN: Pain that doesn't go away is a doctor's visit, not a training adjustment. This only stops the app from insisting on what hurts you.

**linha 558**  
PT: Hormonização aparece ligada a menos depressão; para ansiedade a evidência é mais fraca  
EN: Hormone therapy is linked to less depression; for anxiety the evidence is weaker

**linha 562**  
PT: Uma revisão sistemática de {0} artigos, de {1}, encontrou queda de sintomas depressivos e de sofrimento psíquico depois do início da hormonização. Os próprios autores dizem que não dá para separar o efeito do hormônio do efeito de tudo o que vem junto: ter acompanhamento, ter reconhecimento, ter acesso. Para ansiedade o quadro é mais misturado: uma revisão de {2} estudos prospectivos achou resultado inconsistente, e uma revisão de {3} classificou a qualidade da evidência como baixa, sem nenhum estudo mostrando piora. Existe contraexemplo honesto: numa coorte de clínica em Hong Kong, o efeito sobre depressão e ansiedade sumiu quando os autores descontaram apoio social e estratégias de enfrentamento. Quase tudo é observacional, sem grupo de comparação sorteado.  
EN: A systematic review of {0} articles, from {1}, found a drop in depressive symptoms and psychological distress after hormone therapy began. The authors themselves say the effect of the hormone can't be separated from the effect of everything that comes with it: having follow-up care, being recognized, having access. For anxiety the picture is more mixed: a review of {2} prospective studies found inconsistent results, and a review of {3} rated the quality of the evidence as low, with no study showing worsening. There's an honest counterexample: in a Hong Kong clinic cohort, the effect on depression and anxiety disappeared once the authors accounted for social support and coping strategies. Almost everything is observational, with no randomized comparison group.

**linha 564**  
PT: Duas coisas. A primeira: se você começou e o humor não melhorou como esperava, isso não quer dizer que a transição não é sua — quer dizer que hormônio não é antidepressivo, e que apoio e acompanhamento pesam tanto quanto a dose. A segunda: se o humor piorou, isso não é preço a pagar. É motivo de consulta.  
EN: Two things. First: if you started and your mood didn't improve as you expected, that doesn't mean the transition isn't yours — it means hormones aren't an antidepressant, and that support and follow-up matter as much as the dose. Second: if your mood got worse, that isn't a price to pay. It's a reason to see someone.

**linha 570**  
PT: A via do estrogênio muda o risco de trombose, e isso é pergunta de consulta  
EN: The estrogen route changes the risk of clotting, and that's a question for your appointment

**linha 571**  
PT: Em mulheres cis na menopausa, uma meta-análise achou risco de trombose venosa {0} vez maior com estrogênio oral e sem aumento com adesivo. Em mulheres trans, uma coorte grande achou risco {1} vezes maior com estrogênio oral e nenhum aumento com a via transdérmica, com incidência absoluta baixa nos dois casos. Boa parte do sinal da via oral vem do etinilestradiol, que é outra molécula, e não do estradiol. As revisões chamam a via transdérmica de opção de menor risco, mas dizem com clareza que não existe comparação direta entre as apresentações, e que as doses comparadas não eram equivalentes.  
EN: In postmenopausal cis women, a meta-analysis found a venous thrombosis risk {0}× higher with oral estrogen and no increase with the patch. In trans women, a large cohort found a risk {1}× higher with oral estrogen and no increase with the transdermal route, with low absolute incidence in both cases. A good part of the oral route's signal comes from ethinylestradiol, which is a different molecule, not estradiol. The reviews call the transdermal route the lower-risk option, but say clearly that there is no direct comparison between formulations, and that the doses compared weren't equivalent.

**linha 572**  
PT: Isto está aqui para você ter a pergunta pronta, não para mudar nada por conta própria: nunca mude via, dose nem marca sem acompanhamento, muito menos por causa de um texto de app. O que fazer é levar a pergunta à consulta — ainda mais se você fuma, tem histórico de trombose na família, vai operar ou vai ficar muito tempo sem se mexer. Dor, inchaço ou calor numa perna só, ou falta de ar que apareceu de repente, é emergência no mesmo dia.  
EN: This is here so you have the question ready, not so you change anything on your own: never change route, dose or brand without follow-up, much less because of an app's text. What to do is bring the question to your appointment — even more so if you smoke, have a family history of clots, are going to have surgery or will be immobile for a long time. Pain, swelling or warmth in one leg only, or shortness of breath that came on suddenly, is a same-day emergency.

**linha 575**  
PT: Hormônio sozinho não resolve pelo facial, e não existe comparação direta entre laser e eletrólise  
EN: Hormones alone don't solve facial hair, and there's no direct comparison between laser and electrolysis

**linha 578**  
PT: Num levantamento com pacientes de gênero minoritário, o uso de hormônio afirmativo não foi suficiente para eliminar o pelo indesejado, e laser e eletrólise apareciam em taxas parecidas, {0}% e {1}%. Sobre qual funciona melhor: não existe ensaio comparando os dois de frente em mulheres trans. O que existe é consenso clínico: eletrólise é o método de referência para remoção permanente e funciona também em pelo claro e grisalho, mas pede muito mais horas — uma diretriz do serviço público escocês fala em pelo menos {2} horas para o rosto. Laser é mais rápido e menos doloroso, funciona bem em pelo escuro sobre pele clara, e em ensaio aleatorizado reduziu cerca de metade do pelo no curto prazo. Os números de horas que circulam são estimativa de prática, não dado de estudo.  
EN: In a survey of gender-minority patients, gender-affirming hormone use wasn't enough to eliminate unwanted hair, and laser and electrolysis showed similar rates, {0}% and {1}%. As for which works better: there's no trial comparing the two head to head in trans women. What exists is clinical consensus: electrolysis is the reference method for permanent removal and also works on light and gray hair, but takes many more hours — a Scottish public-service guideline speaks of at least {2} hours for the face. Laser is faster and less painful, works well on dark hair on light skin, and in a randomized trial reduced about half the hair in the short term. The hour counts going around are practice estimates, not study data.

**linha 579**  
PT: Expectativa calibrada: é tratamento de meses a anos, não de sessões. Se o seu pelo é escuro, começar por laser costuma adiantar mais por real gasto, e a eletrólise entra depois para o que sobrou e para o pelo claro. E vale cobrar: remoção de pelo facial é parte do cuidado, não estética.  
EN: Calibrated expectations: it's treatment of months to years, not sessions. If your hair is dark, starting with laser usually gets you further for the money, and electrolysis comes in later for what's left and for light hair. And it's worth demanding: facial hair removal is part of care, not aesthetics.

**linha 583**  
PT: Arrependimento depois de cirurgia afirmativa é raro nos estudos  
EN: Regret after gender-affirming surgery is rare in studies

**linha 585**  
PT: A meta-análise mais citada juntou {0} estudos e achou arrependimento de cerca de {1}% no total: menos de {2}% nas cirurgias transmasculinas, menos de {3}% na mastectomia e perto de {4}% na vaginoplastia. Uma revisão sistemática de {5}, que juntou os dados de outro jeito, chegou a {6}% no geral e {7}% nas pessoas transmasculinas. As duas revisões apontam os mesmos problemas: não existe questionário padronizado de arrependimento, o tempo de acompanhamento varia muito entre os estudos, e quem se arrepende tem mais motivo para sair do acompanhamento e desaparecer da conta.  
EN: The most-cited meta-analysis pooled {0} studies and found regret of about {1}% overall: under {2}% in transmasculine surgeries, under {3}% in mastectomy and close to {4}% in vaginoplasty. A systematic review from {5}, which pooled the data a different way, arrived at {6}% overall and {7}% in transmasculine people. Both reviews point to the same problems: there's no standardized regret questionnaire, follow-up time varies a lot between studies, and people who regret have more reason to leave follow-up and disappear from the count.

**linha 586**  
PT: Serve para desarmar a frase de que "todo mundo se arrepende", que não tem apoio em dado nenhum. Não serve como empurrão: número baixo de arrependimento na média não diz nada sobre a sua decisão, sobre o seu momento, nem sobre o cirurgião que você vai escolher. Essa conversa é com quem te acompanha.  
EN: It serves to disarm the claim that "everyone regrets it", which has no support in any data. It doesn't serve as a push: a low average regret rate says nothing about your decision, your moment, or the surgeon you'll choose. That conversation is with whoever follows your care.

**linha 589**  
PT: Poder usar o nome escolhido aparece ligado a menos depressão e menos ideação suicida  
EN: Being able to use your chosen name is linked to less depression and less suicidal ideation

**linha 591**  
PT: Um estudo com {0} jovens trans de {1} a {2} anos, em três cidades, perguntou em quantos lugares a pessoa conseguia usar o nome escolhido: casa, escola, trabalho e entre amigos. Quanto mais lugares, menores foram depressão, ideação e comportamento suicida — e os valores mais baixos foram de quem usava o nome nos quatro. Um relato do estudo aponta queda de {3}% na ideação e de {4}% no comportamento suicida por cada lugar a mais. O desenho é transversal e a amostra é pequena: mostra que as coisas andam juntas, não que uma causa a outra. Na mesma direção, uma revisão sistemática de {5} ligou apoio de mãe, pai ou responsável a menos suicidalidade, e notou que esse apoio é procurado e raramente oferecido.  
EN: A study of {0} trans youth aged {1} to {2}, in three cities, asked in how many places the person could use their chosen name: home, school, work and among friends. The more places, the lower the depression, ideation and suicidal behavior — and the lowest values were among those who used their name in all four. One report of the study notes a {3}% drop in ideation and {4}% in suicidal behavior for each additional place. The design is cross-sectional and the sample is small: it shows that things go together, not that one causes the other. In the same direction, a systematic review from {5} linked support from mothers, fathers or guardians to less suicidality, and noted that this support is sought and rarely offered.

**linha 609**  
PT: "Hormônio enfraquece o osso" é o contrário do que os estudos acharam  
EN: "Hormones weaken bone" is the opposite of what studies found

**linha 610**  
PT: A revisão que reúne o assunto, de {0}, conclui que a hormonização afirmativa em pessoas adultas não está associada a perda óssea importante. Para quem usa testosterona existe meta-análise: {1} estudos, {2} homens trans, e a densidade óssea não mudou de forma significativa na coluna, no quadril, no colo do fêmur nem no corpo inteiro depois de {3} e de {4} meses — e o P{5}NP, que é marcador de formação de osso, subiu. Para mulheres trans o quadro é diferente do que o boato sugere: a massa óssea baixa costuma já estar lá ANTES de começar. No estudo brasileiro do Hospital de Clínicas de Porto Alegre, {6}% das {7} mulheres trans avaliadas tinham massa óssea baixa para a idade, contra nenhuma do grupo de comparação, e isso apareceu ligado a massa magra menor, não ao hormônio. O que a literatura de fato aponta como risco é o oposto: passar tempo sem hormônio nenhum, sobretudo depois de cirurgia que retira ovário ou testículo. Em adolescentes, o bloqueio puberal isolado prejudica o desenvolvimento do osso, com recuperação ao menos parcial quando a hormonização começa.  
EN: The review that brings the topic together, from {0}, concludes that gender-affirming hormone therapy in adults is not associated with significant bone loss. For people on testosterone there's a meta-analysis: {1} studies, {2} trans men, and bone density didn't change significantly at the spine, hip, femoral neck or whole body after {3} and {4} months — and P{5}NP, a bone-formation marker, went up. For trans women the picture is different from what the rumor suggests: low bone mass is usually already there BEFORE starting. In the Brazilian study from Hospital de Clínicas de Porto Alegre, {6}% of the {7} trans women assessed had low bone mass for their age, versus none in the comparison group, and it appeared linked to lower lean mass, not to the hormone. What the literature actually points to as a risk is the opposite: spending time with no hormone at all, especially after surgery that removes the ovaries or testicles. In adolescents, puberty blockers alone impair bone development, with at least partial recovery when hormone therapy starts.

**linha 611**  
PT: Três coisas práticas. A primeira: se alguém usa osso como argumento para você não começar ou não continuar, o argumento não se sustenta — e você pode levar os estudos. A segunda, que é a que de fato importa: interromper por conta própria, ou ficar meses sem conseguir a medicação, não é neutro, e falta de medicação por desabastecimento ou fila é motivo de consulta, não de esperar passar. A terceira: a parte que depende de você é cálcio, vitamina D e treino de força — e treino de força é o que mais aparece nos estudos de osso.  
EN: Three practical things. First: if someone uses bone as an argument for you not to start or not to continue, the argument doesn't hold — and you can bring the studies. Second, the one that really matters: stopping on your own, or going months unable to get the medication, isn't neutral, and running out of medication because of shortages or queues is a reason to see someone, not to wait it out. Third: the part that depends on you is calcium, vitamin D and strength training — and strength training is what shows up most in bone studies.

**linha 616**  
PT: Creatina não é esteroide e não faz mal ao rim — mas ela altera um exame de rim  
EN: Creatine isn't a steroid and doesn't harm the kidney — but it changes a kidney test

**linha 619**  
PT: As dúvidas sobre creatina têm resposta reunida num artigo da International Society of Sports Nutrition que pega as doze mais comuns uma por uma: se ela é esteroide anabolizante, se causa dano ao rim, se causa queda de cabelo, se causa cãibra e desidratação, se engorda, se precisa de fase de saturação, se funciona só para homens, se as versões caras são melhores que a monoidratada. A conclusão é que são mitos, e o position stand da mesma sociedade registra que o uso de curto e de longo prazo é seguro e bem tolerado em pessoas saudáveis. Existe um ponto real, e é outro: a creatina se degrada em creatinina, que é exatamente a substância que o laboratório mede para estimar como está o rim. Quem toma creatina costuma ver esse valor subir um pouco sem ter nenhuma lesão renal. O efeito sobre músculo, medido direto por ressonância e ultrassom, é pequeno: {0} em desvio padrão, com intervalo passando pelo zero, e de {1} a {2} cm de espessura. Quem mais ganha é quem come pouca ou nenhuma carne, porque começa com a reserva mais baixa.  
EN: The questions about creatine have answers gathered in an International Society of Sports Nutrition article that takes the twelve most common ones one by one: whether it's an anabolic steroid, whether it damages the kidney, whether it causes hair loss, whether it causes cramps and dehydration, whether it makes you gain weight, whether it needs a loading phase, whether it works only for men, whether the expensive versions are better than monohydrate. The conclusion is that they're myths, and the same society's position stand records that short- and long-term use is safe and well tolerated in healthy people. There is a real point, and it's a different one: creatine breaks down into creatinine, which is exactly the substance the lab measures to estimate how the kidney is doing. People who take creatine usually see this value rise a little without any kidney injury. The effect on muscle, measured directly by MRI and ultrasound, is small: {0} standard deviations, with an interval crossing zero, and {1} to {2} cm of thickness. Whoever gains most is whoever eats little or no meat, because they start with a lower reserve.

**linha 620**  
PT: Se você usa creatina, diga isso a quem te acompanha antes de coletar exame — senão a creatinina alterada vira susto, ou vira investigação que não precisava acontecer. Isso vale em dobro aqui, porque creatinina faz parte do acompanhamento de quem está em hormonização. Sobre começar: {0} a {1} g por dia da monoidratada, todo dia, sem fase de saturação e sem ciclo de pausa. E sobre não começar: se você ainda não treina com regularidade, não bate a proteína do dia ou dorme mal, ela não vai aparecer em nada. Uma ressalva de leitura: quase todos os autores dessas revisões declaram ligação com empresas que fabricam creatina, e a declaração está impressa nos próprios artigos.  
EN: If you use creatine, tell whoever follows your care before getting tests drawn — otherwise the altered creatinine becomes a scare, or an investigation that didn't need to happen. That counts double here, because creatinine is part of follow-up for people on hormone therapy. On starting: {0} to {1} g a day of monohydrate, every day, with no loading phase and no cycling off. And on not starting: if you don't yet train regularly, don't hit your daily protein or sleep badly, it won't show up in anything. A reading caveat: almost all the authors of these reviews declare ties to companies that make creatine, and the declaration is printed in the articles themselves.

**linha 640**  
PT: Proteína em {0} g por quilo — a meta-análise com {1} estudos coloca o ponto em que o ganho para de crescer perto de {2} g/kg, e em déficit o valor sobe porque a proteína é o que protege a massa magra.  
EN: Protein at {0} g per kilogram — the meta-analysis of {1} studies puts the point where the gain stops growing near {2} g/kg, and in a deficit the value goes up because protein is what protects lean mass.

**linha 641**  
PT: Gordura em {0} g por quilo; o restante vira carboidrato. Quando a meta é baixa, gordura e proteína descem para o carboidrato não ficar abaixo de {1} g. Água pela ingestão adequada de referência da EFSA, já descontando a que vem da comida.  
EN: Fat at {0} g per kilogram; the rest becomes carbs. When the goal is low, fat and protein come down so carbs don't fall below {1} g. Water from the EFSA adequate-intake reference, already discounting what comes from food.

**linha 663**  
PT: Déficit moderado com proteína alta, para perder gordura segurando a massa magra. Com travas: o app não desce abaixo do seu gasto em repouso.  
EN: Moderate deficit with high protein, to lose fat while holding on to lean mass. With safeguards: the app doesn't go below your resting expenditure.

**linha 665**  
PT: Caloria na manutenção, foco em constância e caminhada. É a meta com melhor evidência para humor, sono e dor.  
EN: Calories at maintenance, focus on consistency and walking. It's the goal with the best evidence for mood, sleep and pain.

**linha 701**  
PT: Tira empurrar e puxar pesado enquanto o peito não libera. Converse com quem te operou antes de voltar.  
EN: Removes heavy pushing and pulling until your chest is cleared. Talk to whoever operated on you before going back.

**linha 704**  
PT: Isto não é avaliação de ninguém e não diagnostica nada. É só uma lista de exclusão para o plano parar de te oferecer o que te machuca. Dor que não passa, ou que aparece sempre no mesmo movimento, é assunto de fisioterapeuta.  
EN: This isn't anyone's assessment and doesn't diagnose anything. It's just an exclusion list so the plan stops offering what hurts you. Pain that doesn't go away, or that always shows up on the same movement, is a physical therapist's matter.

**linha 781**  
PT: Este app conta caloria, pesa porção e desenha gráfico de peso. Para parte das pessoas isso ajuda, e para parte isso é o próprio problema. As respostas aqui decidem <0>o que o app mostra para você</0> — e nada mais.  
EN: This app counts calories, weighs portions and draws weight charts. For some people that helps, and for others it is the problem itself. The answers here decide <0>what the app shows you</0> — and nothing else.

**linha 782**  
PT: <0>Não é teste e não dá nota.</0> O app pergunta e acredita na sua resposta. Diagnóstico é consulta, não app.  
EN: <0>It's not a test and it doesn't give a score.</0> The app asks and believes your answer. A diagnosis is a consultation, not an app.

**linha 799**  
PT: Peso, percentual de gordura, medidas, caloria e gráficos <0>aparecem normalmente</0>. O app não parte do princípio de que você tem transtorno alimentar.  
EN: Weight, body fat percentage, measurements, calories and charts <0>appear normally</0>. The app doesn't assume you have an eating disorder.

**linha 817**  
PT: O app marca com aviso tudo que pode te machucar se for usado errado, e cada aviso traz o estudo por trás. Você pode esconder os que já sabe de cor.  
EN: The app flags with a warning everything that can hurt you if used wrong, and each warning brings the study behind it. You can hide the ones you already know by heart.

**linha 818**  
PT: Dois não somem nunca: <0>não treinar de binder apertado</0> e <1>voz treinada não dói</1>. Esses são instrução de segurança ligada a uma atividade — esconder pode custar costela ou prega vocal, e isso é diferente de esconder um número que te incomoda.  
EN: Two never disappear: <0>don't train in a tight binder</0> and <1>a trained voice doesn't hurt</1>. These are safety instructions tied to an activity — hiding them could cost a rib or a vocal fold, and that's different from hiding a number that bothers you.

**linha 886**  
PT: Dois avisos não têm botão de esconder: o de não treinar de binder e o de não forçar a voz. Os dois existem porque ignorar machuca de verdade.  
EN: Two warnings have no hide button: not training in a binder and not straining the voice. Both exist because ignoring them really does hurt.

**linha 888**  
PT: Pare e procure ajuda se aparecer dor articular, tontura ou falta de ar no treino, dor ou rouquidão que não passa, ou irritação forte na pele.  
EN: Stop and get help if joint pain, dizziness or shortness of breath show up during a workout, pain or hoarseness that doesn't go away, or strong skin irritation.

**linha 890**  
PT: Como você registrou terapia hormonal: a composição corporal muda bastante no primeiro ano, então vale refazer estas contas a cada dois ou três meses.  
EN: Since you logged hormone therapy: body composition changes a lot in the first year, so it's worth redoing these calculations every two or three months.

---

## Privacidade e segurança — 25 linhas

Quem revisa: quem cuida de segurança digital e profissional de saúde.

**linha 4018**  
PT: Peso, percentual de gordura, medidas e caloria vêm <0>desligados</0>, e não voltam com um toque.  
EN: Weight, body fat percentage, measurements and calories come <0>turned off</0>, and don't come back with a tap.

**linha 4019**  
PT: Para quem tem histórico de transtorno alimentar, ver estes números todo dia é o gatilho. O app continua registrando e calculando tudo por baixo: as porções, as receitas e o plano seguem certos. Ele só não devolve o número para a tela.  
EN: For people with a history of an eating disorder, seeing these numbers every day is the trigger. The app keeps recording and calculating everything underneath: portions, recipes and the plan stay correct. It just doesn't hand the number back to the screen.

**linha 4020**  
PT: Se você quiser mesmo assim, peça a senha por e-mail. A demora da resposta é de propósito: num dia ruim, religar no impulso é o que a trava evita.  
EN: If you want it anyway, ask for the password by email. The delay in the reply is on purpose: on a bad day, turning it back on impulsively is exactly what the lock prevents.

**linha 4204**  
PT: Dos passos desta rotina, dois têm ensaio randomizado atrás: filtro solar diário e retinoide para acne. O resto é cuidado razoável, com evidência bem mais fina.  
EN: Of the steps in this routine, two have a randomized trial behind them: daily sunscreen and a retinoid for acne. The rest is reasonable care, with much thinner evidence.

**linha 4223**  
PT: O passo mais importante de todos, e o que mais se erra é a quantidade: dois dedos cheios para o rosto. O FPS do rótulo é medido com uma camada que quase ninguém aplica, e meia camada protege bem menos que metade. Reaplique se ficar no sol, suar ou entrar na água.  
EN: The most important step of all, and the one most often gotten wrong is the amount: two full fingers for the face. The SPF on the label is measured with a layer almost nobody applies, and half a layer protects far less than half. Reapply if you stay in the sun, sweat or get in the water.

**linha 4231**  
PT: Escolha UM ativo por noite. Nunca misture retinoide com ácido na mesma aplicação. Comece {0} vezes por semana e aumente aos poucos.  
EN: Choose ONE active per night. Never mix a retinoid with an acid in the same application. Start {0} times a week and increase gradually.

**linha 4232**  
PT: Adapaleno {0}% (Differin) — alterne noites  
EN: Adapalene {0}% (Differin) — alternate nights

**linha 4233**  
PT: Ácido salicílico {0}% (Effaclar Sérum)  
EN: Salicylic acid {0}% (Effaclar Serum)

**linha 4246**  
PT: <0>Como usar:</0> À noite, na pele seca, duas noites por semana no começo e subindo devagar. De manhã, o protetor solar não é opcional.  
EN: <0>How to use:</0> At night, on dry skin, two nights a week at first and building up slowly. In the morning, sunscreen is not optional.

**linha 4247**  
PT: <0>Cuidado:</0> Irrita, descama e deixa a pele mais sensível ao sol nas primeiras semanas. As bulas mandam evitar na gravidez: se você pode engravidar ou está tentando, fale com quem prescreve antes.  
EN: <0>Caution:</0> It irritates, peels and makes skin more sensitive to sun in the first weeks. The package inserts say to avoid it in pregnancy: if you can get pregnant or are trying, talk to whoever prescribes it first.

**linha 4250**  
PT: Age em três frentes: bactéria, inflamação e produção de melanina. Em dezesseis ensaios, reduziu cravos perto de {0}% contra {1}% do veículo.  
EN: Works on three fronts: bacteria, inflammation and melanin production. In sixteen trials, it reduced blackheads by close to {0}% versus {1}% for the vehicle.

**linha 4251**  
PT: <0>Como usar:</0> Pode ser usado de manhã e à noite, e junto com quase tudo. Concentração de {0}% em dermocosmético, {1} a {2}% com receita.  
EN: <0>How to use:</0> Can be used morning and night, and alongside almost everything. {0}% concentration in dermocosmetics, {1} to {2}% by prescription.

**linha 4252**  
PT: <0>Cuidado:</0> Pode arder um pouco nas primeiras aplicações. É a melhor escolha para quem não aguentou o retinoide.  
EN: <0>Caution:</0> It can sting a little in the first applications. It's the best choice for people who couldn't tolerate the retinoid.

**linha 4255**  
PT: Num ensaio contra hidroquinona em melasma, {0}% tiveram melhora boa ou excelente contra {1}% — menos potente, com bem menos efeito indesejado.  
EN: In a trial against hydroquinone in melasma, {0}% had good or excellent improvement versus {1}% — less potent, with far fewer side effects.

**linha 4256**  
PT: <0>Como usar:</0> De manhã ou à noite, {0} a {1}%. Combina com todo o resto.  
EN: <0>How to use:</0> Morning or night, {0} to {1}%. Combines with everything else.

**linha 4257**  
PT: <0>Cuidado:</0> Quase ninguém precisa suspender. Acima de {0}% às vezes irrita sem render mais.  
EN: <0>Caution:</0> Almost nobody needs to stop it. Above {0}% it sometimes irritates without doing more.

**linha 4288**  
PT: Acne com nódulo, cicatriz ou que não melhora em três meses é caso de dermatologista, não de ativo de farmácia. O mesmo vale para mancha que aparece sem motivo.  
EN: Acne with nodules, scarring, or that doesn't improve in three months is a dermatologist's case, not a drugstore active's. The same goes for marks that appear for no reason.

**linha 4298**  
PT: O FPS do rótulo é medido com {0} mg por cm², e na vida real as pessoas passam entre um quarto e um terço disso — um FPS {1} aplicado pela metade se comporta perto de um {2}. A regra dos dois dedos existe para chegar perto da quantidade certa. Já o "reaplique a cada {3} horas" tem base bem mais fina do que parece: as agências mantêm a recomendação, mas é a quantidade que decide.  
EN: The SPF on the label is measured with {0} mg per cm², and in real life people apply between a quarter and a third of that — an SPF {1} applied at half the amount behaves close to an {2}. The two-finger rule exists to get near the right amount. Meanwhile "reapply every {3} hours" has a much thinner basis than it seems: agencies keep the recommendation, but it's the amount that decides.

**linha 4307**  
PT: Esfoliante químico suave (ácido mandélico ou lático) à noite, no lugar do tratamento habitual. Nunca esfoliante de grãos grossos no rosto.  
EN: A mild chemical exfoliant (mandelic or lactic acid) at night, in place of the usual treatment. Never coarse-grain scrubs on the face.

**linha 4317**  
PT: A T aumenta a oleosidade e a acne, principalmente em rosto, costas e peito: numa coorte grande, a acne foi de {0}% para {1}% depois de cerca de {2} anos. Ácido salicílico no corpo (sabonete ou spray) e adapaleno no rosto resolvem a maioria dos casos. Acne nodular ou com cicatriz é assunto de dermatologista — existe tratamento oral eficaz.  
EN: T increases oiliness and acne, mainly on face, back and chest: in a large cohort, acne went from {0}% to {1}% after about {2} years. Salicylic acid on the body (soap or spray) and adapalene on the face solve most cases. Nodular acne or acne with scarring is a dermatologist's matter — there's effective oral treatment.

**linha 4321**  
PT: Suspenda ácidos e retinoides {0} a {1} dias antes e {2} dias depois da sessão. Protetor solar rigoroso na área nas semanas seguintes.  
EN: Stop acids and retinoids {0} to {1} days before and {2} days after the session. Strict sunscreen on the area in the following weeks.

**linha 4323**  
PT: A partir da liberação médica, gel de silicone (Kelo-cote, Cicatricure Gel) por {0} semanas e proteção solar total na cicatriz por pelo menos um ano.  
EN: Once cleared by your doctor, silicone gel (Kelo-cote, Cicatricure Gel) for {0} weeks and full sun protection on the scar for at least a year.

**linha 4329**  
PT: Entre um produto novo e outro, espere duas semanas: assim você sabe o que funcionou e o que irritou. Antes de passar no rosto, teste num ponto discreto do braço, duas vezes por dia, por {0} a {1} dias (é o método da Academia Americana de Dermatologia). Retinoides causam descamação e piora aparente nas primeiras semanas — isso é esperado, mas ardência forte não é. O adapaleno, a tretinoína e qualquer tratamento oral para acne exigem receita e acompanhamento de dermatologista.  
EN: Between one new product and the next, wait two weeks: that way you know what worked and what irritated. Before putting it on your whole face, test on a discreet spot on your arm, twice a day, for {0} to {1} days (it's the American Academy of Dermatology method). Retinoids cause peeling and apparent worsening in the first weeks — that's expected, but strong stinging is not. Adapalene, tretinoin and any oral acne treatment require a prescription and a dermatologist's follow-up.

**linha 4378**  
PT: Novo sem teste de alergia: Adapaleno {0}%. Antes de passar no rosto todo, teste num ponto discreto do braço, duas vezes por dia, por {1} a {2} dias.  
EN: New with no allergy test: Adapalene {0}%. Before putting it on your whole face, test on a discreet spot on your arm, twice a day, for {1} to {2} days.

**linha 4394**  
PT: Teste de alergia: duas vezes por dia, por {0} a {1} dias, num ponto discreto do braço, antes de passar no rosto todo.  
EN: Allergy test: twice a day, for {0} to {1} days, on a discreet spot on your arm, before putting it on your whole face.

---

## Ciência e fontes — 1 linhas

Quem revisa: qualquer pessoa que confira as fontes.

**linha 4179**  
PT: Abaixo de {0} anos o app funciona, mas começa com peso e percentual de gordura escondidos: déficit calórico e número de corpo na adolescência têm risco real de transtorno alimentar. Nessa idade, o ideal é fazer isso com acompanhamento.  
EN: Under {0} years old the app works, but starts with weight and body fat percentage hidden: a calorie deficit and body numbers in adolescence carry a real risk of eating disorders. At that age, the ideal is to do this with supervision.
