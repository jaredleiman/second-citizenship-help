/* Second Citizenship Help: verificador de elegibilidade (versão em português).
 *
 * Toda a lógica é executada no navegador do visitante a partir do objeto
 * de dados seguinte. O verificador não armazena nada, não rastreia nada e
 * não faz nenhuma chamada de rede. Se o visitante seguir a ligação de
 * consulta de um resultado, o resultado e um breve resumo das suas
 * respostas viajam nessa ligação (como parâmetros do URL) e são
 * pré-preenchidos no formulário de consulta do guia do país, onde o
 * visitante pode revê-los, alterá-los ou eliminá-los antes de enviar o
 * que quer que seja. Nada sai desta página a menos que o visitante
 * decida seguir essa ligação.
 *
 * Cada pergunta, critério e nota explicativa provém do guia do país
 * correspondente neste site (a secção de onde cada fluxo provém é
 * nomeada no campo `source` desse fluxo). O verificador apresenta
 * informação geral retirada dos guias; não é aconselhamento jurídico.
 *
 * Efeitos das perguntas:
 *   openIf: 'yes'|'no': essa resposta encerra o fluxo como ABERTO.
 *   failIf: 'yes'|'no': essa resposta encerra o fluxo como ENCERRADO,
 *                           ou como DEPENDE quando failOutcome é 'depends'.
 *   dependsIf: 'yes'|'no': essa resposta assinala um facto que um escritório deve verificar.
 *   anyOf: '<group>': pelo menos uma pergunta do grupo deve ser respondida
 *                           'yes' para que a rota continue aberta.
 *   showIf: { q, is }: perguntar apenas quando a pergunta q foi respondida `is`.
 * Uma resposta 'unsure' a qualquer pergunta assinala DEPENDE, salvo se já
 * tiver sido alcançado um resultado firme de ABERTO ou ENCERRADO.
 */
(function () {
  'use strict';

  var DATA = {
  "countries": [
    {
      "id": "albania",
      "name": "Albânia",
      "guide": "../albania.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por origem (Artigo 6)",
          "source": "Guia de Albânia, «Cidadania por nascimento e por origem albanesa (Artigo 6)»",
          "summary": "Cidadania por origem ao abrigo do Artigo 6 da Lei n.º 113/2020 para cidadãos estrangeiros que comprovem parentesco direto em linha reta até ao terceiro grau (progenitor, avô ou bisavô) com um antepassado de cidadania ou origem albanesa: sem residência de sete anos e sem exame de língua albanesa.",
          "openWhy": "O Artigo 6 da Lei n.º 113/2020 «Sobre a Cidadania» concede cidadania por origem a cidadãos estrangeiros que documentem legalmente um parentesco direto em linha ascendente até ao terceiro grau, inclusive (progenitor, avô ou bisavô), com um antepassado de cidadania ou origem albanesa. Os requerentes por origem estão dispensados do requisito de sete anos de residência contínua e dos exames de língua albanesa e de história constitucional que se aplicam à naturalização ao abrigo do Artigo 8, e a Albânia permite a dupla cidadania.",
          "questions": [
            {
              "id": "direct-line-within-third-degree",
              "text": "O seu antepassado albanês está na sua linha direta dentro do terceiro grau: um progenitor, um avô ou um bisavô?",
              "failIf": "no",
              "note": "O Artigo 6 limita estritamente a cidadania por origem ao terceiro grau de parentesco direto em linha ascendente: progenitor (primeiro grau), avô (segundo grau) ou bisavô (terceiro grau). Os descendentes de quarta geração (trisavôs) e os parentes colaterais, como tias, tios ou primos, não se qualificam ao abrigo do Artigo 6."
            },
            {
              "id": "ancestor-status-proof",
              "text": "Os registos oficiais podem comprovar a cidadania ou a origem albanesa desse antepassado, como registos do estado civil albanês ou registos de arquivo?",
              "dependsIf": "no",
              "note": "O Artigo 6 exige prova documental oficial, legalmente verificável, do estado civil ou histórica que estabeleça a cidadania ou a origem albanesa do antepassado. Tradições familiares, apelidos ou registos estrangeiros não certificados não podem substituir a prova documental oficial do vínculo ancestral."
            },
            {
              "id": "records",
              "text": "Consegue documentar cada elo com certidões de nascimento, casamento e óbito apostiladas que tracem a linha desde o antepassado, com traduções albanesas certificadas e registos criminais limpos?",
              "dependsIf": "no",
              "note": "A prova documental assenta em certidões de nascimento, casamento e óbito apostiladas que tracem cada elo desde o antepassado, em registos oficiais do estado civil albanês ou registos de arquivo que confirmem a cidadania ou a origem albanesa do antepassado, em traduções albanesas certificadas, em registos criminais e em documentos de identidade. Cada processo é também submetido a uma verificação de carácter e de segurança nacional que confirma que o requerente não representa uma ameaça para a ordem pública ou para a segurança nacional."
            }
          ]
        }
      ]
    },
    {
      "id": "antigua-and-barbuda",
      "name": "Antígua e Barbuda",
      "guide": "../antigua-and-barbuda.html",
      "routes": [
        {
          "id": "investment",
          "name": "Programa de Cidadania por Investimento (CIP)",
          "source": "Guia de Antígua e Barbuda, «Quatro vias estatutárias do CIP e a regra obrigatória de presença física de 5 dias»",
          "summary": "Cidadania por investimento ao abrigo da Citizenship by Investment Act de 2013 e das suas alterações de agosto de 2024, administrada pela Citizenship by Investment Unit (CIU): contribuição para o NDF de US$230,000, Fundo UWI de US$260,000, imóveis aprovados de US$300,000, ou investimento empresarial aprovado de US$1,500,000, com uma presença física obrigatória de cinco dias nos primeiros cinco anos.",
          "openWhy": "Os requerentes principais com 18 anos ou mais, com registo criminal limpo e que passem na diligência devida da CIU, podem candidatar-se, juntamente com dependentes elegíveis, ao abrigo das quatro vias estatutárias da Citizenship by Investment Act and Regulations, e Antígua e Barbuda permite a dupla e múltipla cidadania sem exigir a renúncia à nacionalidade anterior. Cada pedido tem de ser apresentado através de um agente licenciado pela CIU: a apresentação direta pelo próprio não é permitida, e os mínimos anunciados nunca são totais com tudo incluído: por cima deles aplicam-se taxas obrigatórias de processamento governamental, de diligência devida, de verificação em entrevista e de agente licenciado. Os mínimos caribenhos de CBI e as regras de verificação continuam sujeitos ao escrutínio regulamentar em curso dos Estados Unidos e da União Europeia e podem ser ainda mais apertados.",
          "questions": [
            {
              "id": "inv-ndf",
              "text": "Consegue fazer a contribuição para o National Development Fund (NDF) de, pelo menos, US$230,000 (abrangendo um requerente individual ou uma família até quatro pessoas)?",
              "anyOf": "investment",
              "note": "O NDF exige uma contribuição mínima não reembolsável de US$230,000 para um requerente individual ou uma família até quatro pessoas, com efeitos a partir de 1 de agosto de 2024 ao abrigo dos regulamentos alterados que se seguiram ao MOA das Caraíbas de março de 2024 (limiar regional de US$200,000)."
            },
            {
              "id": "inv-uwi",
              "text": "Consegue fazer a contribuição para o Fundo da University of the West Indies (UWI) de, pelo menos, US$260,000 (para uma família de seis ou mais pessoas)?",
              "anyOf": "investment",
              "note": "O Fundo UWI exige uma contribuição mínima de US$260,000 para famílias maiores, de seis ou mais membros, e inclui uma bolsa UWI de um ano, apenas para propinas, para um membro da família."
            },
            {
              "id": "inv-real-estate",
              "text": "Consegue comprar, pelo menos, US$300,000 em imóveis aprovados pelo governo e mantê-los durante, pelo menos, cinco anos?",
              "anyOf": "investment",
              "note": "A via de Imóveis Aprovados exige a compra de, pelo menos, US$300,000 num projeto aprovado pelo governo, mantido durante, pelo menos, cinco anos."
            },
            {
              "id": "inv-business",
              "text": "Consegue comprometer, pelo menos, US$1,500,000 como investidor único num investimento empresarial aprovado (ou participar num empreendimento empresarial conjunto aprovado, sujeito ao seu limiar agregado mais elevado)?",
              "anyOf": "investment",
              "note": "A via de Investimento Empresarial Aprovado exige, pelo menos, US$1,500,000 para um investidor único, ou a participação num empreendimento empresarial conjunto aprovado, sujeito a um limiar estatutário agregado mais elevado."
            },
            {
              "id": "agent-and-diligence",
              "text": "Tem 18 anos ou mais e um registo criminal limpo, e consegue apresentar o pedido através de um agente licenciado pela CIU, com registos do estado civil certificados, certificados de registo criminal, documentação verificada da origem dos fundos e do património líquido, e o cumprimento obrigatório da entrevista, conforme indicado pela CIU?",
              "dependsIf": "no",
              "note": "A apresentação direta pelo próprio não é permitida: cada pedido tem de ser apresentado através de um agente licenciado pela CIU, acompanhado de registos do estado civil certificados, certificados de registo criminal de todas as jurisdições relevantes, documentação verificada da origem dos fundos e do património líquido, compromissos de depósito ou de contribuição, e o cumprimento obrigatório da entrevista. Orçamentar apenas a contribuição anunciada ou o preço do imóvel é uma das armadilhas nomeadas no guia."
            },
            {
              "id": "five-day-presence",
              "text": "Vai passar, pelo menos, cinco dias fisicamente presente em Antígua e Barbuda durante os primeiros cinco anos civis após adquirir a cidadania?",
              "dependsIf": "no",
              "note": "Embora não seja exigida residência antes da apresentação do pedido, os passaportes iniciais do CIP mantêm-se válidos por cinco anos, e a renovação do passaporte inicial de cinco anos depende do cumprimento da estadia de cinco dias. O incumprimento expõe o cidadão à privação estatutária (revogação) da cidadania pelo Ministro, com reembolso zero das contribuições ou dos investimentos imobiliários."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "O CIP exige, pelo menos, uma das quatro opções estatutárias: uma contribuição para o NDF de US$230,000, uma contribuição para o Fundo UWI de US$260,000, imóveis aprovados de US$300,000 mantidos durante cinco anos, ou um investimento empresarial aprovado de US$1,500,000 como investidor único. Sem uma delas, o guia não identifica nenhuma via de investimento."
            }
          }
        }
      ]
    },
    {
      "id": "argentina",
      "name": "Argentina",
      "guide": "argentina.html",
      "routes": [
        {
          "id": "option",
          "name": "Cidadania por opção para filhos de argentinos nativos (Article 1(2))",
          "source": "Guia de Argentina, «Cidadania por opção para filhos de argentinos nativos»",
          "summary": "A opção (opción a la nacionalidad) ao abrigo do Artigo 1, Secção 2, da Lei de Cidadania n.º 346: os filhos nascidos no estrangeiro de um progenitor argentino nativo podem optar pela nacionalidade argentina através de um consulado no estrangeiro ou da RENAPER na Argentina, sem residência mínima na Argentina.",
          "openWhy": "O Artigo 1, Secção 2, da Lei de Cidadania n.º 346 concede aos filhos nascidos no estrangeiro de progenitores argentinos nativos o direito legal de optar pela nacionalidade argentina (opción a la nacionalidad argentina): um direito civil fundado na filiação, e não uma concessão discricionária de naturalização, que coloca um requerente aprovado na mesma posição legal de um cidadão argentino nativo. Os pedidos podem ser iniciados fora da Argentina através do consulado argentino que abrange a residência do requerente, ou dentro da Argentina através da RENAPER, sem qualquer estadia mínima de residência na Argentina, e a Lei 346 não exige que o requerente renuncie a uma nacionalidade anterior.",
          "questions": [
            {
              "id": "parent-native",
              "text": "Pelo menos um dos seus progenitores era cidadão argentino nativo (argentino nativo)?",
              "failIf": "no",
              "note": "O fundamento estatutário é estritamente parental e nativo: pelo menos um progenitor tem de ser cidadão argentino nativo (argentino nativo). Ter apenas um avô argentino não acciona diretamente o Artigo 1, Secção 2, se o progenitor intermédio nunca teve o estatuto de argentino nativo."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com prova certificada do nascimento e da identidade argentinos nativos do seu progenitor (uma certidão de nascimento argentina e o DNI) e o seu próprio registo de nascimento estrangeiro, apostilado ou legalizado, que estabeleça a filiação, com traduções juramentadas para espanhol quando os registos não estiverem em espanhol?",
              "dependsIf": "no",
              "note": "Os processos de opção dependem de prova certificada do nascimento e da identidade argentinos nativos do progenitor (uma certidão de nascimento argentina e o DNI), do registo de nascimento estrangeiro do requerente, apostilado ou legalizado, que estabeleça a filiação, de traduções juramentadas para espanhol feitas por um tradutor público quando os registos estrangeiros não estiverem em espanhol, e de documentos de identificação atuais das partes."
            }
          ]
        }
      ]
    },
    {
      "id": "armenia",
      "name": "Armênia",
      "guide": "../armenia.html",
      "routes": [
        {
          "id": "ethnic-descent",
          "name": "Cidadania simplificada para arménios étnicos (Article 13(3))",
          "source": "Guia de Armênia, «Aquisição simplificada ao abrigo do Article 13(3)»",
          "summary": "Aquisição simplificada da cidadania arménia ao abrigo do Article 13(3) da Lei sobre a Cidadania para pessoas de origem étnica arménia, com isenção do período de residência de três anos, do exame de língua arménia e do teste da Constituição: a elegibilidade depende estritamente da prova documental da etnia arménia.",
          "openWhy": "O Article 13(3) da Lei sobre a Cidadania da Armênia concede às pessoas de origem étnica arménia um acesso simplificado à nacionalidade: isenção total do mandato de residência permanente de três anos, dispensa do exame de proficiência em língua arménia e dispensa do teste da Constituição. A cidadania é conferida por decreto presidencial e completa-se com a prestação do juramento de cidadania, a taxa estatal é de 50 000 AMD, e a Armênia permite plenamente a dupla cidadania. Desde janeiro de 2026, a entrada dos pedidos faz-se através do portal eletrónico unificado (mcs-citizenship.am) antes de os originais serem apresentados numa embaixada ou consulado da Armênia no estrangeiro ou na Armênia.",
          "questions": [
            {
              "id": "ethnicity-document",
              "text": "Consegue provar a etnia arménia com um documento oficial: um registo do estado civil (a sua própria certidão de nascimento ou de casamento, ou a de um progenitor, de um avô ou de um irmão) que indique expressamente a etnia ou a nacionalidade arménia, um documento oficial de um Estado estrangeiro que confirme a etnia arménia, ou uma certidão de batismo de uma igreja arménia incluída na lista do governo que declare explicitamente a etnia arménia sua ou do seu progenitor?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "A lei da nacionalidade arménia avalia a herança estritamente através da autoridade documental. Ter um apelido arménio tradicional, falar arménio fluentemente ou invocar a história oral da família tem peso legal independente zero: é obrigatório um registo civil oficial ou um documento de batismo de uma igreja incluída na lista que indique explicitamente a etnia arménia, devidamente apostilado ou legalizado consularmente quando emitido no estrangeiro e acompanhado de uma tradução arménia notarizada. Quais os documentos que existem no caso da sua família, e se contêm a redação de etnia exigida, é um facto que um escritório precisa de verificar."
            },
            {
              "id": "portal-filing",
              "text": "Consegue iniciar o pedido eletronicamente através do portal do Migration and Citizenship Service (mcs-citizenship.am) e depois apresentar os registos originais apostilados e traduzidos pessoalmente numa embaixada ou consulado da Armênia, ou na Armênia?",
              "dependsIf": "no",
              "note": "Com efeitos a partir de janeiro de 2026, ao abrigo do Decreto Governamental n.º 97-N, de 22 de janeiro de 2026, cada requerente tem de se registar, carregar os ficheiros de apoio exigidos e agendar a apresentação digitalmente através de mcs-citizenship.am antes de comparecer com os registos originais apostilados e traduzidos numa embaixada ou consulado da Armênia no estrangeiro ou dentro da Armênia. Não são aceites apresentações em papel sem marcação prévia e sem a etapa do portal."
            }
          ]
        }
      ]
    },
    {
      "id": "austria",
      "name": "Áustria",
      "guide": "austria.html",
      "routes": [
        {
          "id": "section-58c",
          "name": "Restituição por declaração (Section 58c StbG)",
          "source": "Guia de Áustria, «Descendência: restituição ao abrigo da Section 58c e transmissão ordinária»",
          "summary": "Cidadania por declaração para descendentes diretos de vítimas da perseguição nazi que saíram da Áustria em ou antes de 15 de maio de 1955.",
          "openWhy": "A Section 58c StbG permite que descendentes diretos de vítimas da perseguição nazi que saíram da Áustria em ou antes de 15 de maio de 1955 obtenham a cidadania austríaca por declaração (Anzeige): sem limite geracional, sem residência na Áustria, sem exame de língua alemã, e a cidadania existente pode ser mantida.",
          "questions": [
            {
              "id": "direct-descendant",
              "text": "É um descendente em linha direta da pessoa perseguida: o seu filho, neto, bisneto, ou um descendente posterior em linha direta (incluindo adoção enquanto menor)?",
              "failIf": "no",
              "note": "A Section 58c abrange apenas descendentes em linha direta. Irmãos, primos, sobrinhas e sobrinhos de uma pessoa perseguida não satisfazem o teste estatutário de descendente direto."
            },
            {
              "id": "persecuted",
              "text": "O seu antepassado foi perseguido pelo regime nacional-socialista, ou tinha um receio fundado de perseguição, ou foi perseguido por apoiar a República democrática da Áustria?",
              "failIf": "no",
              "note": "A Section 58c é uma via de restituição por perseguição. Um antepassado que emigrou voluntariamente por razões de trabalho ou de família não a abre; esses casos enquadram-se na descendência ordinária, em que a naturalização voluntária do antepassado no estrangeiro encerrava, em regra, a cidadania austríaca para as gerações seguintes."
            },
            {
              "id": "residence-departure",
              "text": "Esse antepassado tinha a sua residência principal no território da República da Áustria, e saiu da Áustria em ou antes de 15 de maio de 1955?",
              "failIf": "no",
              "note": "O estatuto exige a residência principal do antepassado perseguido no território da República da Áustria e a partida em ou antes de 15 de maio de 1955, a data do Tratado de Estado Austríaco."
            },
            {
              "id": "ancestor-status",
              "text": "O antepassado detinha a cidadania austríaca, a cidadania de um Estado sucessor da antiga monarquia austro-húngara, ou o estatuto de apátrida?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "A Section 58c abrange antepassados que detinham a cidadania austríaca, a cidadania de um Estado sucessor austro-húngaro, ou que eram apátridas. Podem ser necessários extratos históricos de registo de residência (Meldezettel) e registos de arquivo para estabelecer qual o estatuto que se aplicava."
            }
          ]
        }
      ]
    },
    {
      "id": "australia",
      "name": "Austrália",
      "guide": "../australia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Section 16)",
          "source": "Guia de Austrália, «Cidadania por descendência e o Form 118»",
          "summary": "Cidadania australiana por descendência ao abrigo da Section 16 do Citizenship Act 2007: uma pessoa nascida fora da Austrália em ou após 26 de janeiro de 1949, cujo progenitor era cidadão australiano à data do nascimento, pode candidatar-se em qualquer idade através do Form 118, com uma condição adicional de presença de dois anos quando o progenitor era, ele próprio, cidadão por descendência ou ao abrigo das disposições sobre adoção.",
          "openWhy": "A Section 16 do Australian Citizenship Act 2007 permite que uma pessoa nascida fora da Austrália em ou após 26 de janeiro de 1949, cujo progenitor era cidadão australiano à data do nascimento, se candidate à cidadania por descendência em qualquer idade, através do Form 118, mediante uma taxa de AUD 380; a cidadania começa quando o pedido é aprovado e registado. A Austrália permite a dupla e múltipla cidadania, pelo que não é exigida a renúncia a outra cidadania.",
          "questions": [
            {
              "id": "parent-citizen-at-birth",
              "text": "Pelo menos um dos seus progenitores era cidadão australiano à data do seu nascimento?",
              "failIf": "no",
              "note": "A Section 16(2) avalia o estatuto do progenitor no momento do nascimento, e não à data do pedido: um progenitor que só se tornou cidadão australiano depois do nascimento não transmite a cidadania por descendência a esse filho. Uma vertente separada da Section 16 abrange pessoas nascidas fora da Austrália ou da Nova Guiné antes de 26 de janeiro de 1949, cujo progenitor era cidadão australiano em 26 de janeiro de 1949."
            },
            {
              "id": "parent-by-descent",
              "text": "Esse progenitor era, ele próprio, cidadão australiano por descendência, ou cidadão ao abrigo das disposições da Lei sobre adoção, à data do seu nascimento?",
              "showIf": {
                "q": "parent-citizen-at-birth",
                "is": "yes"
              },
              "note": "A condição adicional de presença da Section 16(2)(b) aplica-se apenas quando o progenitor detinha a cidadania por descendência ou ao abrigo das disposições sobre adoção. Um progenitor que era cidadão por outra via, por exemplo por nascimento na Austrália ou por concessão, transmite a descendência sem essa condição."
            },
            {
              "id": "parent-two-years",
              "text": "Esse progenitor esteve presente na Austrália, sem ser na qualidade de não cidadão em situação irregular, durante um total de, pelo menos, dois anos em qualquer momento antes de o pedido ser apresentado?",
              "showIf": {
                "q": "parent-by-descent",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "A Section 16(2)(b) condiciona um pedido de segunda geração a que o progenitor tenha passado um total de, pelo menos, dois anos presente na Austrália (os anos não precisam de ser contínuos), e apresentar o pedido sem prova dessa presença convida à recusa. A condição só desaparece quando o requerente nunca foi nacional ou cidadão de qualquer país, pelo que saber se essa exceção de apatridia se aplica, ou como a presença do progenitor pode ser comprovada, é um facto que um escritório precisa de verificar."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com a sua certidão de nascimento completa que nomeie os seus progenitores e com prova de que um progenitor era cidadão australiano quando o senhor nasceu, como o certificado de cidadania ou de naturalização do progenitor, ou a certidão de nascimento australiana completa do progenitor?",
              "dependsIf": "no",
              "note": "As orientações sobre prova do Department of Home Affairs exigem a certidão de nascimento completa do requerente e a prova da cidadania do progenitor à data do nascimento. Quando o progenitor nasceu na Austrália em ou após 20 de agosto de 1986, o processo tem também de mostrar que o progenitor era cidadão ao nascer, através do certificado de cidadania ou da certidão de nascimento australiana do avô; quando o estatuto do próprio progenitor é incerto, um pedido de prova de cidadania através do Form 119 (taxa de AUD 290) pode estabelecê-lo primeiro."
            }
          ]
        }
      ]
    },
    {
      "id": "belgium",
      "name": "Bélgica",
      "guide": "../belgium.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e conservação aos 28 anos (Articles 8 e 22)",
          "source": "Guia de Bélgica, «Descendência: filiação ao abrigo do Article 8 e conservação aos 28 anos ao abrigo do Article 22»",
          "summary": "Cidadania belga por descendência ao abrigo do Código da Nacionalidade Belga: transmissão automática de um progenitor belga ao abrigo do Article 8 (com uma declaração de atribuição antes dos 5 anos quando o progenitor também nasceu no estrangeiro), e perda automática aos 28 anos para os binacionais nascidos no estrangeiro que não tomem nenhuma medida de conservação entre os 18 e os 28 anos ao abrigo do Article 22.",
          "openWhy": "Ao abrigo do Article 8 do Código da Nacionalidade Belga, um filho nascido na Bélgica de um progenitor belga, ou nascido no estrangeiro de um progenitor belga que nasceu na Bélgica, é belga automaticamente ao nascer; quando o progenitor belga também nasceu no estrangeiro, uma declaração de atribuição assinada antes do quinto aniversário do filho produz o mesmo resultado. Os binacionais nascidos no estrangeiro só mantêm essa cidadania para lá dos 28 anos se tomarem uma das medidas de conservação do Article 22 entre os 18 e os 28 anos. A Bélgica permite a plena dupla nacionalidade desde 28 de abril de 2008.",
          "questions": [
            {
              "id": "parent-belgian",
              "text": "Pelo menos um dos seus progenitores era cidadão belga quando o senhor nasceu?",
              "note": "A cidadania belga por descendência está ancorada na geração dos progenitores ao abrigo do Article 8. Um avô belga não confere nada diretamente; o que importa é o estatuto do próprio progenitor e, quando o progenitor nasceu no estrangeiro, se a posição do próprio progenitor foi assegurada."
            },
            {
              "id": "parent-born-in-belgium",
              "text": "O seu progenitor belga nasceu na Bélgica, ou o senhor nasceu na Bélgica?",
              "showIf": {
                "q": "parent-belgian",
                "is": "yes"
              },
              "note": "Um filho nascido na Bélgica de um progenitor belga, ou nascido no estrangeiro de um progenitor belga que nasceu pessoalmente na Bélgica, é belga automaticamente ao nascer ao abrigo do Article 8: não é necessária nenhuma declaração. A declaração de atribuição só importa quando o progenitor belga também nasceu fora da Bélgica."
            },
            {
              "id": "attribution-declaration",
              "text": "O seu progenitor belga assinou uma declaração formal de atribuição num consulado belga ou num município belga antes do seu quinto aniversário?",
              "showIf": {
                "q": "parent-born-in-belgium",
                "is": "no"
              },
              "failIf": "no",
              "note": "Quando o progenitor belga também nasceu fora da Bélgica (após 1 de janeiro de 1985) e o filho nasce no estrangeiro, a transmissão automática para: o progenitor tem de assinar uma declaração de atribuição estritamente antes do quinto aniversário do filho. Quando o filho atinge os 5 anos sem essa declaração, a via administrativa de atribuição desaparece."
            },
            {
              "id": "retention-28-parent",
              "text": "Nasceu fora da Bélgica após 1 de janeiro de 1967 e detém também outra cidadania? Se sim, manteve a nacionalidade belga para lá dos 28 anos: entre os seus 18.º e 28.º aniversários, viveu principalmente na Bélgica, trabalhou no estrangeiro para o governo belga ou para uma empresa ou associação de direito belga, assinou uma declaração de conservação num consulado belga, ou obteve um passaporte belga ou um eID (a medida do passaporte/eID só conta se ainda não tinha feito 28 anos em 12 de julho de 2018)? Responda Sim se nasceu na Bélgica, se detém apenas a cidadania belga, ou se ainda tem menos de 28 anos.",
              "showIf": {
                "q": "parent-born-in-belgium",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "note": "Ao abrigo do Article 22, parágrafo 1(5), os binacionais nascidos no estrangeiro após 1 de janeiro de 1967 perdem automaticamente a nacionalidade belga no seu 28.º aniversário, salvo se tomaram uma das medidas de conservação entre os 18 e os 28 anos. A Lei de 18 de junho de 2018 fez de um passaporte belga ou de um eID obtido nessa janela uma medida de conservação válida, mas apenas para pessoas que ainda não tinham feito 28 anos em 12 de julho de 2018; qualquer pessoa que fez 28 anos antes dessa data sem residência na Bélgica, sem emprego qualificado numa entidade belga, ou sem uma declaração de conservação, perdeu a nacionalidade automaticamente, mesmo que detivesse um passaporte belga."
            },
            {
              "id": "retention-28-attribution",
              "text": "Nasceu fora da Bélgica após 1 de janeiro de 1967 e detém também outra cidadania? Se sim, manteve a nacionalidade belga para lá dos 28 anos: entre os seus 18.º e 28.º aniversários, viveu principalmente na Bélgica, trabalhou no estrangeiro para o governo belga ou para uma empresa ou associação de direito belga, assinou uma declaração de conservação num consulado belga, ou obteve um passaporte belga ou um eID (a medida do passaporte/eID só conta se ainda não tinha feito 28 anos em 12 de julho de 2018)? Responda Sim se nasceu na Bélgica, se detém apenas a cidadania belga, ou se ainda tem menos de 28 anos.",
              "showIf": {
                "q": "attribution-declaration",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "note": "Ao abrigo do Article 22, parágrafo 1(5), os binacionais nascidos no estrangeiro após 1 de janeiro de 1967 perdem automaticamente a nacionalidade belga no seu 28.º aniversário, salvo se tomaram uma das medidas de conservação entre os 18 e os 28 anos. A Lei de 18 de junho de 2018 fez de um passaporte belga ou de um eID obtido nessa janela uma medida de conservação válida, mas apenas para pessoas que ainda não tinham feito 28 anos em 12 de julho de 2018; qualquer pessoa que fez 28 anos antes dessa data sem residência na Bélgica, sem emprego qualificado numa entidade belga, ou sem uma declaração de conservação, perdeu a nacionalidade automaticamente, mesmo que detivesse um passaporte belga."
            },
            {
              "id": "grandparent-belgian",
              "text": "Pelo menos um dos seus avós era cidadão belga?",
              "showIf": {
                "q": "parent-belgian",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sem um progenitor belga ou um avô belga, o guia da Bélgica não identifica nenhuma via de descendência. A Bélgica não tem uma via própria para avós ou para descendentes de emigrantes; um avô só importa através do estatuto do progenitor."
            },
            {
              "id": "parent-held-at-birth",
              "text": "O seu progenitor, o filho desse avô belga, detinha a cidadania belga quando o senhor nasceu (incluindo cidadania que detinha porque foi feita uma declaração de atribuição para ele enquanto criança, ou porque tomou as suas próprias medidas de conservação ao abrigo do Article 22)?",
              "showIf": {
                "q": "grandparent-belgian",
                "is": "yes"
              },
              "failIf": "no",
              "note": "O Article 8 transmite a cidadania de um progenitor que a detinha ao nascimento do filho. Um avô belga cujo próprio filho nunca deteve a cidadania belga, ou que a perdeu aos 28 anos ao abrigo do Article 22 antes de o senhor nascer, não lhe transmite nada, e o guia não identifica nenhuma via direta por avô."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos do registo civil belga que comprovem a nacionalidade e o local de nascimento do progenitor, e a sua própria certidão de nascimento legalizada ou apostilada e traduzida para francês, neerlandês ou alemão?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os processos ao abrigo do Article 8 assentam em extratos do registo civil belga que comprovem a nacionalidade e o local de nascimento do progenitor, na certidão de nascimento estrangeira completa do filho, legalizada ou apostilada e traduzida para francês, neerlandês ou alemão e, nos casos de conservação, num passaporte ou eID emitido entre os 18 e os 28 anos, numa declaração consular de conservação, ou em prova municipal e de emprego."
            }
          ]
        }
      ]
    },
    {
      "id": "bolivia",
      "name": "Bolívia",
      "guide": "../bolivia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por nascimento através de um progenitor boliviano (Article 141)",
          "source": "Guia de Bolívia, «Cidadania por descendência (Nacionalidad por Nacimiento)»",
          "summary": "Nacionalidade boliviana por nascimento ao abrigo do Article 141 da Constituição de 2009 para qualquer pessoa nascida no estrangeiro de mãe ou pai boliviano: sem limite geracional e sem prazo de idade no texto constitucional, mas a transmissão corre sequencialmente através de cada progenitor, e os requerentes com mais de 12 anos registam-se através da verificação administrativa da SERECI, e não da inscrição consular direta.",
          "openWhy": "O Article 141(I) da Constituição da Bolívia de 2009 torna boliviana por nascimento (nacionalidad por nacimiento) qualquer pessoa nascida fora do território boliviano de, pelo menos, uma mãe boliviana ou um pai boliviano, sem limite geracional e sem prazo de idade, e o Article 143(I) protege a dupla e múltipla cidadania. Como a nacionalidade flui de um progenitor, os pedidos de várias gerações seguem uma cadeia sequencial: o próprio nascimento e a nacionalidade bolivianos do progenitor intermédio têm de ser formalmente inscritos na SERECI antes de esse progenitor transmitir o estatuto documentado à geração seguinte.",
          "questions": [
            {
              "id": "parent-bolivian",
              "text": "Pelo menos um dos seus progenitores era cidadão boliviano?",
              "failIf": "no",
              "note": "O Article 141 liga a nacionalidade por nascimento a uma mãe ou a um pai boliviano, e não diretamente a um avô. Sem um progenitor boliviano, o guia não identifica nenhuma via de descendência; os cidadãos estrangeiros sem filiação boliviana enquadram-se, em vez disso, nas regras de naturalização por residência do Article 142."
            },
            {
              "id": "chain-registered",
              "text": "Se a sua ligação boliviana passa por um avô ou por um antepassado anterior, o próprio nascimento e a nacionalidade bolivianos do progenitor intermédio foram formalmente inscritos na SERECI?",
              "showIf": {
                "q": "parent-bolivian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os netos nascidos no estrangeiro não podem saltar diretamente dos registos de um avô boliviano; o próprio nascimento e a nacionalidade bolivianos do progenitor intermédio têm de ser formalmente inscritos primeiro na SERECI, antes de esse progenitor transmitir o estatuto documentado à geração seguinte. As famílias que tentam registar um neto usando apenas as certidões de um avô ficam bloqueadas até essa etapa estar feita."
            },
            {
              "id": "age-track",
              "text": "Tem (ou a criança que está a ser registada tem) 12 anos ou menos, de modo que se aplica a inscrição consular direta de nascimento?",
              "showIf": {
                "q": "parent-bolivian",
                "is": "yes"
              },
              "note": "Embora o Article 141 não contenha nenhum limite de idade, a prática consular restringe a inscrição consular simples de nascimento a crianças até aos 12 anos, com a criança, o progenitor ou progenitores bolivianos e duas testemunhas adultas sem parentesco presentes. Os requerentes dos 12 aos 18 anos e os adultos com 18 anos ou mais completam, em vez disso, uma verificação administrativa mais rigorosa da SERECI que confirma a filiação e verifica que não existe já nenhuma entrada anterior de nascimento boliviano: um pedido de adulto continua a ser possível, mas na via de verificação, e não no registo consular no próprio dia."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma certidão de nascimento original ou legalizada do registo civil estrangeiro, apostilada ou legalizada com uma tradução oficial para espanhol quando emitida noutra língua, mais a prova da nacionalidade do seu progenitor boliviano (uma cédula de identidad boliviana, um passaporte boliviano válido, ou uma certidão de nascimento da SERECI)?",
              "dependsIf": "no",
              "note": "A prova central centra-se na certidão de nascimento do requerente do registo civil estrangeiro, apostilada ou legalizada e acompanhada de uma tradução oficial para espanhol sempre que emitida noutra língua, na prova da nacionalidade do progenitor boliviano, como uma cédula de identidad, um passaporte boliviano válido ou uma certidão de nascimento da SERECI, juntamente com o certificado hospitalar de nado-vivo (certificado de nacido vivo) e a certidão de casamento dos progenitores, quando aplicável. Registos abreviados, não traduzidos ou não apostilados interrompem a entrada consular."
            }
          ]
        }
      ]
    },
    {
      "id": "bosnia",
      "name": "Bósnia e Herzegovina",
      "guide": "../bosnia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por origem (Article 6)",
          "source": "Guia de Bósnia e Herzegovina, «Cidadania por origem e registo da diáspora»",
          "summary": "Cidadania por origem ao abrigo do Article 6 da Lei sobre a Cidadania da Bósnia e Herzegovina para filhos de cidadãos da BiH nascidos no estrangeiro: automática quando ambos os progenitores eram cidadãos da BiH, mas um filho nascido no estrangeiro de apenas um progenitor cidadão da BiH tem de ser registado antes de fazer 23 anos.",
          "openWhy": "Ao abrigo do Article 6 da Lei sobre a Cidadania da Bósnia e Herzegovina, um filho nascido de dois progenitores cidadãos da BiH adquire a cidadania da BiH por descendência independentemente do local de nascimento, sem limite de idade para a posterior entrada no registo de cidadãos; um filho nascido na BiH com, pelo menos, um progenitor cidadão da BiH, ou nascido no estrangeiro de um progenitor cidadão da BiH que, de outro modo, seria apátrida, adquire igualmente a cidadania por origem. Um filho nascido no estrangeiro de apenas um progenitor cidadão da BiH que detenha outra nacionalidade só a adquire se o registo for apresentado antes dos 23 anos.",
          "questions": [
            {
              "id": "parent-bih",
              "text": "Pelo menos um dos seus progenitores era cidadão da Bósnia e Herzegovina quando o senhor nasceu?",
              "failIf": "no",
              "note": "A origem ao abrigo do Article 6 depende da cidadania da BiH de um progenitor à data do nascimento. Para lá da origem parental de primeira geração, a Bósnia e Herzegovina não mantém um regime ilimitado de cidadania da diáspora de várias gerações sem o registo parental intermédio; sem um progenitor da BiH, o guia não identifica nenhuma via de descendência."
            },
            {
              "id": "both-parents-or-born-in-bih",
              "text": "Ambos os seus progenitores eram cidadãos da Bósnia e Herzegovina quando o senhor nasceu, ou o senhor nasceu na Bósnia e Herzegovina?",
              "showIf": {
                "q": "parent-bih",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "Um filho nascido de dois progenitores cidadãos da BiH adquire a cidadania da BiH por descendência, independentemente de o nascimento ter ocorrido dentro da Bósnia e Herzegovina ou no estrangeiro, e a posterior entrada no registo de cidadãos não está barrada pelo limite dos 23 anos. Um filho nascido dentro da Bósnia e Herzegovina com, pelo menos, um progenitor cidadão da BiH adquire igualmente a cidadania por origem."
            },
            {
              "id": "age-23-registration",
              "text": "Nasceu no estrangeiro de apenas um progenitor cidadão da BiH: foi apresentado um pedido para registar a sua cidadania à autoridade nacional competente ou a uma missão diplomático-consular antes do seu 23.º aniversário, ou ainda tem menos de 23 anos e consegue apresentá-lo antes dele?",
              "showIf": {
                "q": "both-parents-or-born-in-bih",
                "is": "no"
              },
              "failIf": "no",
              "note": "Ao abrigo do Article 6(1)(d), um filho nascido no estrangeiro de apenas um progenitor cidadão da BiH que detenha outra nacionalidade ao nascer só adquire a cidadania da BiH por descendência se for apresentado um pedido de registo da cidadania antes de o requerente atingir os 23 anos. Não apresentar o pedido antes de fazer 23 anos fecha permanentemente essa via estatutária de descendência por um só progenitor. (Um filho que, de outro modo, seria apátrida é tratado de forma diferente ao abrigo do Article 6.)"
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos civis municipais que confirmem a cidadania registada e o registo de entidade do seu progenitor da BiH (Federação da BiH, Republika Srpska ou Distrito de Brčko), uma certidão de nascimento estrangeira apostilada, e traduções certificadas para uma língua oficial da BiH?",
              "dependsIf": "no",
              "note": "Como a cidadania da BiH ao nível do Estado funciona em paralelo com a cidadania de entidade, os processos de descendência dependem de extratos civis municipais que confirmem a cidadania registada e o registo de entidade do progenitor da BiH, de certidões de nascimento estrangeiras apostiladas do filho, de registos de casamento quando relevantes, de traduções certificadas para uma língua oficial da BiH, e de registos de identidade válidos. Casamentos parentais não registados, discrepâncias de nomes ou lacunas da era do conflito nos livros municipais interrompem os pedidos até os registos civis nacionais subjacentes serem verificados ou repostos."
            }
          ]
        }
      ]
    },
    {
      "id": "brazil",
      "name": "Brasil",
      "guide": "brazil.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Naturalização através do casamento ou da união estável",
          "source": "Guia de Brasil, «Naturalização através do casamento ou da união estável»",
          "summary": "Naturalização ordinária encurtada de quatro anos para um ano de residência por prazo indeterminado no Brasil para cônjuges e parceiros em união estável de cidadãos brasileiros.",
          "openWhy": "Ao abrigo da Lei n.º 13.445/2017, um requerente legalmente casado com um cidadão brasileiro, ou a viver numa união estável reconhecida (união estável) com ele, sem que o casal esteja judicialmente nem de facto separado à data em que a nacionalidade é concedida, precisa apenas de um ano de residência por prazo indeterminado no Brasil, em vez dos quatro anos ordinários, contado a partir da data em que os registos da Polícia Federal refletem o estatuto de residência por prazo indeterminado (residência por prazo indeterminado), documentado através do Cartão de Registo Migratório Nacional (CRNM). O requerente tem também de ter plena capacidade civil, registos criminais limpos, e a capacidade de comunicar em português; os cidadãos de países de língua portuguesa estão isentos do exame de língua e qualificam-se igualmente para a redução para um ano.",
          "questions": [
            {
              "id": "indefinite-residence",
              "text": "Detém residência por prazo indeterminado no Brasil há, pelo menos, um ano, conforme consta dos registos da Polícia Federal e do seu Cartão de Registo Migratório Nacional (CRNM)?",
              "failIf": "no",
              "note": "O relógio conjugal de um ano corre estritamente a partir da data em que os registos da Polícia Federal refletem o estatuto de residência por prazo indeterminado (residência por prazo indeterminado), documentado através do CRNM. O tempo no Brasil com um estatuto temporário não o inicia, e o casamento por si só, sem esse ano de residência, não abre nada."
            },
            {
              "id": "union-standing",
              "text": "Está legalmente casado com um cidadão brasileiro, ou vive numa união estável reconhecida (união estável) com ele, e não está judicialmente nem de facto separado?",
              "failIf": "no",
              "note": "A redução aplica-se quando o requerente estrangeiro está legalmente casado com um cidadão brasileiro ou vive numa união estável reconhecida (uniao estavel) com ele, e o casal não está judicialmente nem de facto separado à data em que a nacionalidade é concedida."
            },
            {
              "id": "portuguese",
              "text": "Consegue comunicar em português, comprovado por uma credencial aceite, como o exame Celpe-Bras ou um certificado de um curso de ensino superior brasileiro acreditado, ou é cidadão de um país de língua portuguesa?",
              "dependsIf": "no",
              "note": "Para lá do ano de residência, o requerente tem de provar a capacidade de comunicar em português através de uma credencial aceite, como o exame Celpe-Bras ou um certificado de um curso de ensino superior brasileiro acreditado. Os cidadãos de países de língua portuguesa estão isentos do exame de língua."
            },
            {
              "id": "criminal-record",
              "text": "Consegue apresentar registos criminais limpos do Brasil e do seu país de origem?",
              "dependsIf": "no",
              "note": "Os registos da naturalização conjugal centram-se no cartão CRNM que verifica a residência indeterminada, numa certidão de casamento brasileira atualizada ou numa escritura pública de união estável, em registos criminais brasileiros e estrangeiros devidamente legalizados ou apostilados e com tradução juramentada para português, na prova de proficiência em português, e em registos de residência local."
            }
          ]
        }
      ]
    },
    {
      "id": "bulgaria",
      "name": "Bulgária",
      "guide": "bulgaria.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e origem búlgara (Article 15)",
          "source": "Guia de Bulgária, «Cidadania por descendência e origem búlgara»",
          "summary": "Naturalização facilitada ao abrigo do Article 15 da Lei da Cidadania Búlgara para pessoas de origem étnica búlgara, pessoas cujo progenitor é ou foi cidadão búlgaro, e pessoas adotadas plenamente por um cidadão búlgaro: com o parentesco direto em linha ascendente limitado ao terceiro grau e a origem verificada pelo Ministério da Justiça desde a reforma de 2021.",
          "openWhy": "O Article 15 da Lei da Cidadania Búlgara estabelece uma via de naturalização facilitada para indivíduos de origem étnica búlgara, indivíduos cujo progenitor é cidadão búlgaro ou morreu como cidadão búlgaro, e indivíduos adotados por um cidadão búlgaro em adoção plena. Os requerentes ao abrigo do Article 15 não precisam de cinco anos de residência permanente na Bulgária, de prova de rendimento ou de emprego búlgaros, nem de um certificado formal de exame de língua, e estão explicitamente isentos de renunciar à sua nacionalidade estrangeira existente. Desde as alterações de março de 2021 (Diário do Estado n.º 21/2021), a origem é verificada diretamente pelo Ministério da Justiça num procedimento de etapa única: a antiga etapa do Certificado de Origem Búlgara da SABA foi abolida.",
          "questions": [
            {
              "id": "qualifying-link",
              "text": "Enquadra-se num dos grupos do Article 15: uma pessoa de origem étnica búlgara, uma pessoa cujo progenitor é ou foi cidadão búlgaro, ou uma pessoa adotada plenamente por um cidadão búlgaro?",
              "failIf": "no",
              "note": "O Article 15 abrange três grupos definidos: indivíduos de origem étnica búlgara, indivíduos cujo progenitor é cidadão búlgaro ou morreu como cidadão búlgaro, e indivíduos adotados por um cidadão búlgaro em adoção plena. Um filho de um cidadão búlgaro adquire também a cidadania búlgara diretamente por origem ao nascer. Fora destes grupos, o guia identifica apenas a via de naturalização por residência do Article 12."
            },
            {
              "id": "within-third-degree",
              "text": "Num pedido por origem étnica, o antepassado búlgaro está na sua linha direta ascendente dentro do terceiro grau: um progenitor, um avô ou um bisavô?",
              "showIf": {
                "q": "qualifying-link",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Ao abrigo do Article 15(2) alterado, os requerentes por origem étnica têm de provar um parentesco direto em linha ascendente até ao terceiro grau, inclusive (um progenitor, um avô ou um bisavô), com, pelo menos, um antepassado de origem búlgara. Parentes colaterais, como tias, tios ou primos, não se qualificam, nem os descendentes de quarta geração."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com certidões oficiais de nascimento, casamento e óbito do estado civil que liguem cada geração até ao terceiro grau, mais documentos oficiais municipais, civis, de arquivo ou históricos que verifiquem a cidadania búlgara ou a origem étnica búlgara do antepassado?",
              "dependsIf": "no",
              "note": "Ao abrigo do Article 15(2) alterado, tradições familiares ou declarações não fundamentadas de herança búlgara não têm peso: o Ministério da Justiça exige registos oficiais públicos, municipais, eclesiásticos ou históricos que estabeleçam que um ascendente direto deteve a cidadania búlgara ou registou origem búlgara. Os processos incluem também registos criminais limpos, certificação médica, dados autobiográficos e traduções búlgaras certificadas, e os procedimentos do Ministério da Justiça e consulares envolvem uma entrevista administrativa conduzida em búlgaro."
            }
          ]
        }
      ]
    },
    {
      "id": "canada",
      "name": "Canadá",
      "guide": "canada.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Bill C-3)",
          "source": "Guia de Canadá, «Cidadania por descendência e o Formulário CIT 0001»",
          "summary": "Prova de cidadania canadiana para descendentes nascidos ou adotados no estrangeiro, ao abrigo da Citizenship Act, na redação dada pelo Bill C-3 em 15 de dezembro de 2025.",
          "openWhy": "Desde que o Bill C-3 entrou em vigor em 15 de dezembro de 2025, os descendentes nascidos ou adotados no estrangeiro antes dessa data detêm a cidadania canadiana automaticamente, sem limite geracional, sem teste de presença física e sem prazo de apresentação. Requerem a prova com o Formulário CIT 0001, mediante uma taxa governamental de CA$75 por pessoa, e o Canadá não impõe qualquer restrição à nacionalidade dupla ou múltipla.",
          "questions": [
            {
              "id": "canadian-ancestor",
              "text": "Tem um progenitor, um avô ou uma avó, ou um antepassado direto mais distante que fosse cidadão canadiano (nascido ou naturalizado no Canadá)?",
              "failIf": "no",
              "note": "As pretensões por descendência remontam a um antepassado nascido ou naturalizado no Canadá, na linha direta; sem esse antepassado, não existe linha que o Bill C-3 possa reconhecer."
            },
            {
              "id": "born-before-cutoff",
              "text": "Nasceu ou foi adotado fora do Canadá antes de 15 de dezembro de 2025?",
              "openIf": "yes",
              "note": "Qualquer pessoa nascida ou adotada fora do Canadá antes de 15 de dezembro de 2025 que teria detido a cidadania não fosse o antigo limite de primeira geração tornou-se cidadã canadiana automaticamente quando o Bill C-3 entrou em vigor: sem limite geracional, sem teste de presença e sem prazo de apresentação."
            },
            {
              "id": "parent-born-in-canada",
              "text": "O seu progenitor canadiano nasceu no Canadá, em vez de também ter nascido ou sido adotado no estrangeiro?",
              "showIf": {
                "q": "born-before-cutoff",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Uma criança nascida no estrangeiro, filha de um progenitor nascido no Canadá, é cidadã de primeira geração à nascença. O teste de ligação substancial aplica-se apenas a partir da segunda geração nascida no estrangeiro, e apenas a nascimentos ou adoções ocorridos em ou após 15 de dezembro de 2025."
            },
            {
              "id": "presence-test",
              "text": "O seu progenitor pode documentar pelo menos 1,095 dias cumulativos de presença física no Canadá antes do seu nascimento ou da sua adoção, ou estava, nessa altura, a prestar serviço no estrangeiro ao serviço da Coroa, no governo canadiano ou nas Forças Armadas?",
              "showIf": {
                "q": "parent-born-in-canada",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para nascimentos ou adoções de segunda geração ou posterior ocorridos em ou após 15 de dezembro de 2025, o progenitor transmissor que também nasceu ou foi adotado fora do Canadá tem de documentar pelo menos 1,095 dias cumulativos de presença física no Canadá antes do nascimento ou da adoção da criança. Os progenitores canadianos a prestar serviço no estrangeiro ao serviço da Coroa, no governo ou nas Forças Armadas, estão isentos."
            },
            {
              "id": "records",
              "text": "Pode obter registos civis de formato longo emitidos diretamente pelos serviços originais de registo civil ou pelos arquivos governamentais, em vez de impressões de sítios Web de genealogia?",
              "dependsIf": "no",
              "note": "O IRCC exige registos civis de formato longo de nascimento, casamento e alteração de nome, emitidos diretamente pela autoridade emissora original. As impressões de serviços comerciais de genealogia não têm proveniência oficial, e as linhagens que vão além dos avós exigem apresentação em papel com adendas de linhagem estruturadas, porque o Formulário CIT 0001 abrange apenas até aos avós."
            }
          ]
        }
      ]
    },
    {
      "id": "chile",
      "name": "Chile",
      "guide": "../chile.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por descendência (Artigo 10.º, n.º 2)",
          "source": "Guia de Chile, «Cidadania por descendência para filhos e netos»",
          "summary": "Nacionalidade chilena ao abrigo do artigo 10.º, n.º 2, da Constituição para pessoas nascidas no estrangeiro cujo progenitor ou avô ou avó adquiriu a nacionalidade chilena por nascimento no Chile, por Carta de Nacionalización, ou por graça especial, documentada por inscrição consular de nascimento, com registo sequencial quando o vínculo é um avô ou uma avó.",
          "openWhy": "Ao abrigo do artigo 10.º, n.º 2, da Constituição do Chile, as pessoas nascidas fora do Chile, filhas de mãe ou pai chileno, detêm a nacionalidade chilena desde que pelo menos um ascendente direto de primeiro ou segundo grau (um progenitor ou um avô ou uma avó) tenha adquirido a nacionalidade chilena por nascimento em território chileno, por Carta de Nacionalización, ou por graça especial. A regra abrange filhos e netos de chilenos nascidos ou naturalizados no Chile, documentados através da inscrição consular de nascimento (Inscripción Consular de Nacimiento) num consulado chileno no estrangeiro ou diretamente perante o Registo Civil no Chile, sem limite dos 18 anos para a própria inscrição.",
          "questions": [
            {
              "id": "qualifying-ascendant",
              "text": "Tem um progenitor ou um avô ou uma avó que tenha adquirido a nacionalidade chilena por nascimento no Chile, por Carta de Nacionalización, ou por graça legislativa especial?",
              "failIf": "no",
              "note": "O artigo 10.º, n.º 2, ancora expressamente a descendência num ascendente direto de primeiro ou segundo grau (progenitor ou avô ou avó) que se tornou chileno por nascimento em território chileno, por carta de naturalização, ou por graça especial. Os bisnetos cujos progenitores e avós nasceram todos no estrangeiro ficam fora da cláusula constitucional de descendência e têm, em vez disso, de recorrer às vias de residência."
            },
            {
              "id": "chain-registered",
              "text": "Se o vínculo que o qualifica é um avô ou uma avó, o nascimento do progenitor interveniente já foi inscrito nos registos civis chilenos? (Responda Sim se o vínculo que o qualifica for um progenitor.)",
              "showIf": {
                "q": "qualifying-ascendant",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Quando o vínculo territorial que qualifica o requerente é um avô ou uma avó, e não um progenitor, a cadeia não pode saltar uma geração: o progenitor interveniente tem primeiro de ter o seu próprio nascimento inscrito nos registos civis chilenos antes de a inscrição do neto ser processada. Um pedido de um neto apresentado enquanto o progenitor interveniente permanecer sem registo fica parado até que o registo do progenitor seja estabelecido primeiro."
            },
            {
              "id": "records",
              "text": "Pode documentar a pretensão com registos chilenos certificados de nascimento ou naturalização do progenitor ou do avô ou avó que o qualifica, certidões de nascimento estrangeiras apostiladas de cada geração até si, e traduções espanholas certificadas, quando aplicável?",
              "dependsIf": "no",
              "note": "As inscrições consulares e do registo civil assentam em registos chilenos certificados de nascimento ou naturalização do progenitor ou do avô ou avó que qualifica, certidões de nascimento estrangeiras apostiladas de cada geração até ao requerente, traduções espanholas certificadas, quando aplicável, e documentos de identificação válidos dos declarantes e dos requerentes."
            }
          ]
        }
      ]
    },
    {
      "id": "colombia",
      "name": "Colômbia",
      "guide": "../colombia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por nascimento no estrangeiro (Artigo 96)",
          "source": "Guia de Colômbia, «Nacionalidade colombiana por nascimento no estrangeiro (Artigo 96)»",
          "summary": "Nacionalidade colombiana por nascimento ao abrigo do artigo 96 da Constituição para filhos nascidos no estrangeiro, filhos de mãe ou pai colombiano, documentada pelo registo do nascimento num consulado colombiano ou pelo estabelecimento de domicílio na Colômbia.",
          "openWhy": "O artigo 96 da Constituição Política da Colômbia estabelece que os filhos nascidos fora da Colômbia, filhos de pai ou mãe colombiano, adquirem a nacionalidade colombiana por nascimento quando posteriormente estabelecem domicílio em território colombiano ou registam o seu nascimento num serviço consular colombiano. O registo civil consular de nascimento (Registro Civil de Nacimiento) formaliza a cidadania diretamente, sem taxa consular, tanto para menores como para adultos que se apresentem pessoalmente, e o artigo 96 protege a nacionalidade dupla: a aquisição de outra nacionalidade nunca causa a perda do estatuto colombiano.",
          "questions": [
            {
              "id": "parent-colombian",
              "text": "Pelo menos um dos seus progenitores era cidadão colombiano?",
              "failIf": "no",
              "note": "O artigo 96 liga o estatuto por nascimento no estrangeiro diretamente a um progenitor colombiano. Ter apenas um avô ou uma avó nascido na Colômbia não abre a via de registo, a menos que o progenitor interveniente detenha primeiro a cidadania colombiana documentada, e, sem um progenitor colombiano, o guia não identifica nenhuma via de descendência."
            },
            {
              "id": "chain-documented",
              "text": "Se a sua ligação à Colômbia passa por um avô ou uma avó, o progenitor interveniente já detém a cidadania colombiana documentada (comprovada por uma cédula de ciudadanía colombiana original)? (Responda Sim se o seu progenitor for diretamente o cidadão colombiano.)",
              "showIf": {
                "q": "parent-colombian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Quando um avô ou uma avó nasceu na Colômbia e o progenitor interveniente, nascido no estrangeiro, nunca documentou a cidadania colombiana, esse progenitor tem primeiro de se registar e obter a documentação colombiana antes de transmitir o estatuto à geração seguinte: um neto não pode contornar um progenitor não documentado."
            },
            {
              "id": "records",
              "text": "Pode completar a etapa de registo, registando o seu nascimento num consulado colombiano ou estabelecendo domicílio na Colômbia, com a sua certidão de nascimento civil estrangeira apostilada ou legalizada (com tradução oficial para espanhol, se emitida noutra língua) e a cédula de ciudadanía original do seu progenitor colombiano?",
              "dependsIf": "no",
              "note": "Sem um dos dois atos jurídicos, o registo consular ou o domicílio na Colômbia, o nascimento no estrangeiro, filho de um progenitor colombiano, não produz nacionalidade colombiana documentada: saltar o registo deixa o requerente sem registo civil colombiano, sem cédula e sem passaporte. Os processos de registo assentam na certidão de nascimento civil estrangeira do requerente, apostilada ou legalizada, com tradução oficial para espanhol, se emitida noutra língua, na cédula de ciudadanía original do progenitor colombiano (e num passaporte estrangeiro válido para qualquer progenitor não colombiano), em documentos de identidade válidos para registandos adultos, e no grupo sanguíneo e fator Rh verificados do registando."
            }
          ]
        }
      ]
    },
    {
      "id": "costa-rica",
      "name": "Costa Rica",
      "guide": "../costa-rica.html",
      "routes": [
        {
          "id": "descent",
          "name": "Registo por nascimento antes dos 25 anos (Artigo 13(2))",
          "source": "Guia de Costa Rica, «Cidadania por descendência e o limite constitucional dos 25 anos»",
          "summary": "Cidadania costa-riquenha por nascimento ao abrigo do artigo 13(2) da Constituição para filhos nascidos no estrangeiro, filhos de um progenitor costa-riquenho por nascimento, detida apenas se o nascimento for registado junto do TSE ou de um consulado costa-riquenho antes de a criança completar 25 anos.",
          "openWhy": "Ao abrigo do artigo 13(2) da Constituição Política da Costa Rica, uma criança nascida fora da Costa Rica, filha de pai ou mãe costa-riquenho por nascimento, detém a cidadania costa-riquenha por nascimento apenas se for oficialmente registada antes dos 25 anos: pelo progenitor costa-riquenho, enquanto a criança for menor, ou pessoalmente pela criança já adulta, através da Opción de Nacionalidad, junto do Registo Civil e da Sección de Opciones y Naturalizaciones do TSE, ou de um consulado costa-riquenho, antes do 25.º aniversário. A Costa Rica permite a cidadania dupla e múltipla na íntegra; ao abrigo dos artigos 16 e 17, a nacionalidade costa-riquenha é irrenunciable e sobrevive à naturalização estrangeira.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "Pelo menos um dos seus progenitores era costa-riquenho por nascimento?",
              "failIf": "no",
              "note": "O registo por nascimento ao abrigo do artigo 13(2) passa por um pai ou uma mãe costa-riquenho por nascimento. Sem um progenitor nessas condições, o guia não identifica nenhuma via de descendência; a via restante é a naturalização por residência ao abrigo do artigo 14."
            },
            {
              "id": "registered-before-25",
              "text": "O seu nascimento foi registado através do Tribunal Supremo de Elecciones (TSE) ou de um consulado costa-riquenho antes do seu 25.º aniversário, ou ainda tem menos de 25 anos e pode completar o registo antes dele?",
              "failIf": "no",
              "note": "O limite dos 25 anos é absoluto: completar 25 anos sem completar o registo fecha permanentemente a via por nascimento. As pessoas não registadas com 25 anos ou mais não têm opção retroativa de descendência e têm, em vez disso, de se mudar e procurar a naturalização por residência ao abrigo do artigo 14, que exige cinco anos de residência oficial para centro-americanos, ibero-americanos e espanhóis por nascimento, ou sete anos para cidadãos dos Estados Unidos e de outras nacionalidades."
            },
            {
              "id": "records",
              "text": "Pode documentar a pretensão com prova oficial da nacionalidade costa-riquenha por nascimento do seu progenitor e a sua própria certidão de nascimento estrangeira apostilada e oficialmente traduzida?",
              "dependsIf": "no",
              "note": "Os pedidos atempados, anteriores aos 25 anos, assentam em prova oficial da nacionalidade costa-riquenha por nascimento do progenitor, na certidão de nascimento estrangeira do requerente, apostilada e oficialmente traduzida, em identificação atual, e em documentos formais de registo apresentados ao TSE ou a um serviço consular."
            }
          ]
        }
      ]
    },
    {
      "id": "croatia",
      "name": "Croácia",
      "guide": "croatia.html",
      "routes": [
        {
          "id": "article-11",
          "name": "Descendentes de emigrantes (Artigo 11)",
          "source": "Guia de Croácia, «Descendência: emigrantes do Artigo 11 e croatas étnicos do Artigo 16»",
          "summary": "Naturalização para emigrantes que deixaram o território croata permanentemente antes de 8 de outubro de 1991, e para os seus descendentes diretos em linha reta.",
          "openWhy": "O artigo 11 permite que um emigrante que deixou permanentemente o território da atual República da Croácia antes de 8 de outubro de 1991, e os descendentes diretos em linha reta desse emigrante, se naturalizem sem limite geracional fixo desde 1 de janeiro de 2020, sem residência na Croácia, sem exame de língua ou cultura croata, e sem renúncia à cidadania existente.",
          "questions": [
            {
              "id": "emigrant",
              "text": "O seu antepassado deixou permanentemente o território da atual República da Croácia antes de 8 de outubro de 1991, com a intenção de se estabelecer permanentemente no estrangeiro?",
              "failIf": "no",
              "note": "O artigo 11 assenta na definição legal de emigrante: partida permanente do território da atual República da Croácia antes de 8 de outubro de 1991. Um antepassado que partiu mais tarde, que partiu de fora das fronteiras da Croácia atual, ou que se mudou apenas para outra república dentro da antiga Jugoslávia não cumpre essa definição. Os croatas étnicos sem um antepassado emigrante nesses termos são avaliados ao abrigo do artigo 16, que assenta na etnia croata declarada em registos históricos."
            },
            {
              "id": "lineal-descendant",
              "text": "É descendente direto em linha reta desse emigrante: filho, neto, bisneto, ou mais além, em linha direta?",
              "failIf": "no",
              "note": "O artigo 11 abrange o emigrante e os seus descendentes diretos em linha reta. Os cônjuges dos requerentes que se qualificam ao abrigo do artigo 11 têm a sua própria elegibilidade derivada ao abrigo do artigo 11, que o guia explica."
            },
            {
              "id": "records",
              "text": "Pode documentar cada geração com certidões de nascimento, casamento e óbito apostiladas, mais registos que confirmem a emigração permanente antes de 8 de outubro de 1991?",
              "dependsIf": "no",
              "note": "A prova ao abrigo do artigo 11 assenta em certidões civis apostiladas que ligam cada geração, registos de arquivo ou de passageiros que confirmam a emigração permanente do território croata antes de 8 de outubro de 1991, certificados de antecedentes criminais limpos, e uma narrativa biográfica."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Cidadania através do casamento (Artigo 10)",
          "source": "Guia de Croácia, «Cidadania através do casamento»",
          "summary": "Naturalização conjugal ao abrigo do artigo 10 para um cônjuge estrangeiro que detém residência permanente aprovada na Croácia e vive no país.",
          "openWhy": "Ao abrigo do artigo 10 da Lei da Cidadania Croata, um cônjuge estrangeiro que obteve residência permanente aprovada na República da Croácia e vive fisicamente no país qualifica-se para a naturalização com um alívio significativo face à naturalização comum: isenção do requisito de oito anos de residência contínua, isenção da libertação da nacionalidade estrangeira, e isenção do exame de língua e cultura croata, mantendo-se, ainda assim, sujeito às verificações de idoneidade jurídica e de respeito pela ordem constitucional.",
          "questions": [
            {
              "id": "permanent-residence",
              "text": "Obteve residência permanente aprovada na Croácia e vive fisicamente na Croácia?",
              "failIf": "no",
              "note": "O casamento com um cidadão croata não concede a cidadania automaticamente nem permite a naturalização a partir de fora da Croácia. Um cônjuge estrangeiro só se qualifica ao abrigo do artigo 10 depois de obter residência permanente aprovada na República da Croácia e de viver fisicamente no país."
            },
            {
              "id": "marriage-registered",
              "text": "O seu casamento está oficialmente registado na Croácia e pode documentar a cidadania croata do seu cônjuge?",
              "dependsIf": "no",
              "note": "Os registos principais de um pedido ao abrigo do artigo 10 incluem a certidão de casamento oficial registada na Croácia, prova da cidadania croata do cônjuge, a aprovação da residência permanente e o registo de morada local na Croácia, certificados de antecedentes criminais, e documentos de identidade."
            },
            {
              "id": "legal-standing",
              "text": "Pode passar nas verificações de idoneidade jurídica e de respeito pela ordem constitucional que o artigo 10 continua a aplicar?",
              "dependsIf": "no",
              "note": "O artigo 10 isenta o cônjuge do requisito de oito anos de residência, da libertação da nacionalidade estrangeira, e do exame de língua e cultura croata, mantendo-se, ainda assim, as verificações de idoneidade jurídica e de respeito pela ordem constitucional."
            }
          ]
        }
      ]
    },
    {
      "id": "cyprus",
      "name": "Chipre",
      "guide": "../cyprus.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e registo",
          "source": "Guia de Chipre, «Cidadania por descendência e registo consular»",
          "summary": "Registo como cidadão da República de Chipre ao abrigo da Civil Registry Law para pessoas nascidas, filhas de um progenitor cidadão cipriota, e para adultos de origem cipriota descendentes de antepassados cipriotas que se qualificam, sem investimento e sem anos de residência na ilha.",
          "openWhy": "Ao abrigo da Civil Registry Law, administrada pelo Civil Registry Department do Ministério do Interior, as pessoas nascidas, filhas de um progenitor cidadão cipriota, e os adultos de origem cipriota descendentes de antepassados cipriotas que se qualificam podem registar-se como cidadãos da República de Chipre sem investir capital nem completar anos de residência na ilha, e Chipre permite a cidadania dupla. As categorias de registo diferem consoante a idade do requerente, o local de nascimento, a data histórica de nascimento, e a forma como o progenitor cipriota detinha ou adquiriu a cidadania, pelo que cada categoria aplica o seu próprio teste legal. Chipre não tem nenhum programa de cidadania por investimento: o Cyprus Investment Programme encerrou permanentemente em 1 de novembro de 2020, e a via de investimento da Regulation 6(2) confere apenas residência permanente.",
          "questions": [
            {
              "id": "cypriot-parent-or-ancestor",
              "text": "Nasceu, filho de um progenitor cidadão cipriota, ou descende de um antepassado cipriota que se qualifica?",
              "failIf": "no",
              "note": "O registo por descendência ao abrigo da Civil Registry Law destina-se a pessoas nascidas, filhas de um progenitor cidadão cipriota, e a adultos de origem cipriota descendentes de antepassados cipriotas que se qualificam. Sem um progenitor ou antepassado nesses termos, o guia não identifica nenhuma via de descendência, e não existe nenhuma via de investimento para a cidadania, uma vez que o Cyprus Investment Programme foi abolido permanentemente em 1 de novembro de 2020."
            },
            {
              "id": "ancestor-registry-entry",
              "text": "A entrada exata do seu progenitor ou antepassado no registo civil cipriota pode ser confirmada, incluindo a forma como detinham ou adquiriram a cidadania cipriota (por exemplo, nascido em Chipre, por descendência, ou através do estatuto histórico de súbdito britânico ligado a Chipre)?",
              "dependsIf": "no",
              "note": "Como cada categoria de registo aplica o seu próprio teste legal, confirmar a entrada exata do progenitor ou do antepassado no registo civil cipriota vem primeiro. Identificar erradamente a categoria de registo é uma falha comum: o registo depende da idade e do local de nascimento do requerente, e de o progenitor cipriota deter a cidadania à data do nascimento do requerente ou através de um estatuto histórico anterior, e extratos incompletos do registo civil cipriota ou casamentos estrangeiros não registados impedem o Civil Registry Department de validar a linhagem."
            },
            {
              "id": "records",
              "text": "Pode documentar a pretensão com registos oficiais cipriotas de nascimento e cidadania do progenitor ou do antepassado que se qualifica, certidões civis estrangeiras apostiladas de nascimento e casamento que traçam uma filiação ininterrupta, e traduções certificadas quando os registos não estão em inglês ou grego?",
              "dependsIf": "no",
              "note": "Os processos de descendência assentam em registos oficiais cipriotas de nascimento e cidadania do progenitor ou do antepassado que se qualifica, certidões civis estrangeiras apostiladas de nascimento e casamento que traçam uma filiação ininterrupta, cópias da identidade dos progenitores, traduções certificadas quando surgem registos que não estão em inglês nem em grego, e documentos de identidade válidos."
            }
          ]
        }
      ]
    },
    {
      "id": "czechia",
      "name": "Tchéquia",
      "guide": "czechia.html",
      "routes": [
        {
          "id": "section-31",
          "name": "Cidadania por declaração (Secção 31(3))",
          "source": "Guia de Tchéquia, «Cidadania por declaração e descendência comum»",
          "summary": "Aquisição da cidadania checa por declaração ao abrigo da secção 31(3) da Lei n.º 186/2013 Coll. para filhos e netos de antigos cidadãos checos ou checoslovacos que perderam a nacionalidade antes de 1 de janeiro de 2014, sem residência na Tchéquia, sem exame de língua checa, e sem renúncia.",
          "openWhy": "Desde a alteração de setembro de 2019 (Lei n.º 207/2019 Coll.), a secção 31(3) da Lei da Cidadania Checa permite que uma pessoa declare a cidadania checa se pelo menos um progenitor ou avô ou avó deteve a cidadania checa ou checoslovaca e a perdeu antes de 1 de janeiro de 2014. As declarações ao abrigo da secção 31 não impõem nenhum período prévio de residência na Tchéquia, nenhum exame de língua checa, e nenhuma obrigação de renunciar à cidadania estrangeira existente. Separadamente, as crianças nascidas, filhas de pelo menos um cidadão checo, adquirem a cidadania checa diretamente à nascença ao abrigo da Lei n.º 186/2013 Coll.",
          "questions": [
            {
              "id": "former-citizen-ancestor",
              "text": "Pelo menos um dos seus progenitores ou avós deteve a cidadania checa ou checoslovaca e perdeu-a antes de 1 de janeiro de 2014?",
              "failIf": "no",
              "note": "A secção 31(3) liga a elegibilidade ao antigo cidadão original, anterior a 2014: o progenitor ou o avô ou avó tem de ter detido a cidadania checa ou checoslovaca e de a ter perdido antes de 1 de janeiro de 2014. Os bisnetos continuam excluídos ao abrigo da lei atual e não podem contornar o limite de duas gerações fazendo com que um progenitor vivo declare primeiro, porque a elegibilidade não se transmite em cascata entre gerações adultas."
            },
            {
              "id": "disqualifiers",
              "text": "Aplica-se algum fator de exclusão da secção 31: o antepassado perdeu a cidadania checoslovaca ao abrigo dos Decretos Beneš de 1945 ou do tratado checoslovaco-soviético de 1946 relativo à Ucrânia Transcarpática; o antepassado tornou-se, ou teria vindo a tornar-se, cidadão da República Socialista Eslovaca em 1 de janeiro de 1969; ou detém a cidadania eslovaca?",
              "failIf": "yes",
              "note": "A secção 31 impede expressamente as declarações quando o antepassado perdeu a cidadania checoslovaca ao abrigo dos Decretos Beneš de 1945 (que afetam pessoas de nacionalidade alemã ou húngara) ou do tratado de 1946, quando o vínculo jurídico do antepassado coube à República Socialista Eslovaca em 1 de janeiro de 1969, ou quando o declarante detém a cidadania eslovaca. As famílias com antepassados nascidos na atual Eslováquia têm de analisar, em vez disso, a Lei da Cidadania separada da Eslováquia."
            },
            {
              "id": "records",
              "text": "Pode documentar a pretensão com registos vitais checos ou checoslovacos históricos e confirmações arquivísticas de cidadania e da sua perda, que estabeleçam como e quando o progenitor ou o avô ou avó deixou de ser cidadão antes de 1 de janeiro de 2014, mais certidões de nascimento e casamento estrangeiras apostiladas que ligam cada geração?",
              "dependsIf": "no",
              "note": "Provar o nascimento em território checo não satisfaz, por si só, a secção 31: as autoridades exigem prova documental que estabeleça tanto que o progenitor ou o avô ou avó deteve a cidadania checa ou checoslovaca como a data exata e a base legal em que essa cidadania foi perdida antes de 1 de janeiro de 2014. Os dossiês de declaração assentam em registos vitais checos ou checoslovacos históricos, confirmações arquivísticas de cidadania e da sua perda, certidões de nascimento e casamento estrangeiras apostiladas que ligam cada geração, traduções checas certificadas, e registos de identidade válidos."
            }
          ]
        }
      ]
    },
    {
      "id": "denmark",
      "name": "Dinamarca",
      "guide": "../denmark.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e conservação aos 22 anos (Secções 1 e 8)",
          "source": "Guia de Dinamarca, «Descendência: transmissão parental da Secção 1 e marcos de conservação da Secção 8»",
          "summary": "Cidadania dinamarquesa por descendência ao abrigo da secção 1 da Lei da Nacionalidade Dinamarquesa (Indfødsretsloven), transmitida automaticamente por um progenitor dinamarquês à nascença, sujeita às regras anteriores a 1 de julho de 2014 para pais dinamarqueses não casados no estrangeiro e à perda automática aos 22 anos ao abrigo da secção 8 para binacionais nascidos no estrangeiro sem vínculos legais à Dinamarca ou a outro país nórdico.",
          "openWhy": "Ao abrigo da secção 1 da Indfødsretsloven, cada criança nascida em ou após 1 de julho de 2014 recebe a cidadania dinamarquesa à nascença se o pai, a mãe ou a co-mãe detiver a cidadania dinamarquesa, independentemente de os progenitores serem casados ou do local onde o nascimento ocorre, e a Dinamarca permite a cidadania dupla plena desde 1 de setembro de 2015. Os binacionais nascidos no estrangeiro só conservam essa cidadania depois dos 22 anos se cumprirem um marco da secção 8 ou obtiverem a conservação junto do Ministério da Imigração e Integração antes do 22.º aniversário.",
          "questions": [
            {
              "id": "parent-danish",
              "text": "Pelo menos um dos seus progenitores detinha a cidadania dinamarquesa quando nasceu?",
              "failIf": "no",
              "note": "A secção 1 transmite a cidadania dinamarquesa de um progenitor à nascença; não existe via direta através dos avós. Os antigos nacionais dinamarqueses que adquiriram voluntariamente outra cidadania antes de 1 de setembro de 2015 perderam, em geral, a nacionalidade dinamarquesa no momento dessa naturalização estrangeira, pelo que um progenitor que perdeu o estatuto dinamarquês antes do seu nascimento não o pôde transmitir."
            },
            {
              "id": "pre-2014-father-bar",
              "text": "Nasceu fora da Dinamarca antes de 1 de julho de 2014, filho de um pai dinamarquês não casado e de uma mãe estrangeira?",
              "showIf": {
                "q": "parent-danish",
                "is": "yes"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "A transmissão automática neutra quanto ao género a partir de um pai dinamarquês não casado no estrangeiro começou em 1 de julho de 2014. Uma criança nascida fora da Dinamarca antes dessa data, filha de um pai dinamarquês não casado e de uma mãe estrangeira, não adquiriu a nacionalidade dinamarquesa automaticamente à nascença ao abrigo das regras matrimoniais históricas: saber se algum outro fundamento se aplica a um caso desses é um facto que um escritório de advogados tem de verificar à luz das regras em vigor à data do nascimento."
            },
            {
              "id": "retention-22",
              "text": "Nasceu fora da Dinamarca e também detém outra cidadania? Se sim, conservou a cidadania dinamarquesa depois dos 22 anos: antes do seu 22.º aniversário, completou pelo menos três meses de residência contínua na Dinamarca registada no CPR, acumulou pelo menos doze meses de visitas à Dinamarca, viveu pelo menos sete anos noutro país nórdico (Noruega, Suécia, Finlândia ou Islândia), ou obteve uma decisão de conservação do Ministério da Imigração e Integração (recomenda-se a apresentação entre os 20 e os 21 anos)? Responda Sim se nasceu na Dinamarca, detém apenas a cidadania dinamarquesa, ou ainda tem menos de 22 anos.",
              "showIf": {
                "q": "parent-danish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo da secção 8, a menos que perder a cidadania dinamarquesa deixasse a pessoa apátrida, a nacionalidade caduca automaticamente ao completar 22 anos sem um dos marcos legais: três meses de residência na Dinamarca registada no CPR, doze meses de visitas cumulativas, ou sete anos de residência noutro país nórdico ao abrigo da secção 8, stk. 3. A residência num Estado da UE não nórdico não conta como equivalência legal. No entanto, o acórdão do Tribunal de Justiça da União Europeia de 5 de setembro de 2023, no processo C-689/21, exige uma apreciação individualizada de proporcionalidade à luz do direito da UE nos casos dos 22 anos que se qualificam, permitindo que recusas anteriores elegíveis peçam a reabertura: pelo que saber se o seu caso pode ser reaberto ou apreciado proporcionalmente é um facto que um escritório de advogados tem de verificar."
            },
            {
              "id": "records",
              "text": "Pode documentar a pretensão com extratos do CPR, um certificado de cidadania, ou o historial de passaportes que prove a nacionalidade dinamarquesa do seu progenitor à data do seu nascimento, juntamente com a sua certidão de nascimento completa (e, para linhas paternas anteriores a 1 de julho de 2014, a certidão de casamento dos seus progenitores)?",
              "dependsIf": "no",
              "note": "A confirmação por nascimento exige extratos do CPR, certificados de cidadania, ou o historial de passaportes que prove a nacionalidade dinamarquesa do progenitor à data de nascimento do requerente, juntamente com uma certidão de nascimento completa e (para linhagens paternas anteriores a 1 de julho de 2014) a certidão de casamento dos progenitores. Os pedidos de conservação assentam no historial de registo no CPR, em registos de viagens e estadias, em registos de domicílio nórdico, em documentação da língua dinamarquesa, e em prova de vínculos familiares ou profissionais na UE quando se invoca a proporcionalidade do processo C-689/21."
            }
          ]
        }
      ]
    },
    {
      "id": "dominica",
      "name": "Dominica",
      "guide": "../dominica.html",
      "routes": [
        {
          "id": "investment",
          "name": "Cidadania por investimento",
          "source": "Guia de Dominica, «Vias de cidadania por investimento da Dominica»",
          "summary": "Cidadania direta por investimento ao abrigo da secção 101 da Constituição de 1978, da secção 20 da Citizenship Act, e dos Citizenship by Investment Regulations 2024 (S.R.O. No. 8 of 2024): uma contribuição para o Economic Diversification Fund a partir de US$200,000 ou imobiliário aprovado a partir de US$200,000, mais taxas governamentais, com uma conclusão do programa negociada com a UE agendada para 1 de janeiro de 2030.",
          "openWhy": "O regime da Dominica concede a nacionalidade direta através de uma contribuição para o Economic Diversification Fund ou de imobiliário aprovado, sem estadia física obrigatória antes ou depois da aprovação, e a nacionalidade dupla e múltipla é permitida ao abrigo do Capítulo VII da Constituição e da Citizenship Act, pelo que os investidores aprovados conservam as cidadanias anteriores sem renúncia. Em 29 de novembro de 2026, a Dominica anunciou formalmente uma conclusão estruturada negociada com a UE, com efeitos a partir de 1 de janeiro de 2030; os mínimos legais existentes, as entrevistas obrigatórias e as verificações reforçadas de antecedentes permanecem plenamente aplicáveis durante todo o período de transição.",
          "questions": [
            {
              "id": "inv-edf",
              "text": "Pode fazer a contribuição não reembolsável para o Economic Diversification Fund (EDF): US$200,000 para um requerente sozinho, ou US$250,000 para um requerente principal com até três dependentes elegíveis (com US$25,000 por cada dependente adicional com menos de 18 anos ou US$40,000 por cada dependente adicional com 18 anos ou mais)?",
              "anyOf": "investment",
              "note": "As contribuições mínimas para o EDF ao abrigo da S.R.O. No. 8 of 2024 são de US$200,000 para um requerente sozinho e de US$250,000 para um requerente principal que se candidata juntamente com até três dependentes elegíveis; cada dependente elegível adicional acrescenta US$25,000 se tiver menos de 18 anos ou US$40,000 se tiver 18 anos ou mais. As brochuras que citavam preços anteriores a 2024 foram substituídas em 28 de junho de 2024."
            },
            {
              "id": "inv-real-estate",
              "text": "Pode comprar uma unidade aprovada ou uma participação no capital de um empreendimento imobiliário designado pela CBIU por pelo menos US$200,000, mais as taxas obrigatórias de administração governamental na aprovação (US$75,000 para um requerente sozinho, ou US$100,000 para um requerente principal mais até três dependentes, mais encargos por dependentes extra), e deter o imóvel durante pelo menos três anos (cinco anos se revender a um requerente CBI subsequente)?",
              "anyOf": "investment",
              "note": "O valor imobiliário de US$200,000 é apenas o preço mínimo de compra que qualifica; a S.R.O. No. 8 of 2024 impõe taxas obrigatórias separadas de administração governamental na aprovação, e o imóvel aprovado tem de ser detido durante pelo menos três anos a contar da concessão da cidadania, prazo que se estende a cinco anos se o proprietário planear revender a participação a um requerente CBI subsequente."
            },
            {
              "id": "agent-and-interview",
              "text": "Pode apresentar o dossiê através de um Authorised Agent licenciado pela CBIU (com a taxa de processamento de US$1,000 por pedido), e cada requerente com 16 anos ou mais no processo pode completar a entrevista obrigatória?",
              "dependsIf": "no",
              "note": "A apresentação direta pelo próprio junto da CBIU é proibida; cada dossiê tem de ser apresentado através de um Authorised Agent licenciado pela CBIU, juntamente com uma taxa de processamento de US$1,000 por pedido e os registos de diligência devida que o sustentam, e cada requerente com 16 anos ou mais tem de completar uma entrevista obrigatória. Os nacionais estrangeiros que já residem na Dominica não recebem nenhuma redução nos mínimos de capital do CBI nem nos mandatos de Authorised Agent."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "O programa da Dominica exige um de dois canais de capital que qualificam: uma contribuição para o Economic Diversification Fund (a partir de US$200,000) ou uma compra de imobiliário aprovado (a partir de US$200,000 mais taxas de administração governamental). Sem um desses canais, o guia não identifica nenhuma via de investimento."
            }
          }
        }
      ]
    },
    {
      "id": "dominican-republic",
      "name": "República Dominicana",
      "guide": "../dominican-republic.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por origem e transcrição de nascimento (Artigo 18(4))",
          "source": "Guia de República Dominicana, «Nacionalidade por origem e transcrição de nascimento (descendência)»",
          "summary": "Nacionalidade dominicana por origem ao abrigo do artigo 18(4) da Constituição para filhos nascidos no estrangeiro, filhos de um progenitor dominicano, convertida em registos civis dominicanos, numa cédula e num passaporte através de uma declaração consular de nascimento do MIREX ou de uma transcrição, feita pela JCE, do registo de nascimento estrangeiro.",
          "openWhy": "Ao abrigo do artigo 18, números 1 e 4, da Constituição, os filhos e filhas de um pai ou de uma mãe dominicana são nacionais dominicanos por origem, independentemente de terem nascido em território dominicano ou no estrangeiro, e independentemente de adquirirem outra nacionalidade do seu país de nascimento; o artigo 20 permite expressamente a nacionalidade dupla. Os filhos nascidos no estrangeiro, filhos de progenitores dominicanos, não pedem residência: registam o seu nascimento através de uma Declaração Consular de Nascimento num consulado dominicano, ao abrigo do MIREX, ou através da Transcrição do Registo de Nascimento Estrangeiro (Transcripción de Acta de Nacimiento Extranjera) apresentada junto da Junta Central Eleitoral (JCE), após o que a JCE emite o extrato de nascimento dominicano transcrito, usado para obter uma cédula de identidad y electoral e um passaporte dominicano.",
          "questions": [
            {
              "id": "parent-dominican",
              "text": "Pelo menos um dos seus progenitores era nacional dominicano?",
              "failIf": "no",
              "note": "O vínculo constitucional passa por um progenitor dominicano: o artigo 18(4) liga a nacionalidade por origem, para nascidos no estrangeiro, ao facto de se ter um pai ou uma mãe dominicana. Ter um avô ou uma avó nascido na República Dominicana não abre diretamente o artigo 18(4) quando o progenitor interveniente nunca deteve a nacionalidade dominicana documentada."
            },
            {
              "id": "chain-documented",
              "text": "Se a sua ligação dominicana passa por um avô ou uma avó, a nacionalidade dominicana do progenitor interveniente já foi transcrita e documentada nos registos da JCE? (Responda Sim se o seu progenitor for diretamente o nacional dominicano.)",
              "showIf": {
                "q": "parent-dominican",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Um progenitor interveniente nascido no estrangeiro precisa, em geral, de transcrever e documentar a sua própria nacionalidade dominicana junto da JCE antes de o nascimento do seu filho poder ser registado como filho de um cidadão dominicano."
            },
            {
              "id": "records",
              "text": "Pode completar a etapa de documentação, uma declaração consular de nascimento ou uma transcrição na JCE, com uma certidão de nascimento estrangeira original e atualizada com apostila (ou legalização consular e do MIREX para jurisdições não aderentes à Convenção de Haia), uma tradução oficial para espanhol quando o registo não está em espanhol, e a cédula válida ou o passaporte dominicano do seu progenitor dominicano?",
              "dependsIf": "no",
              "note": "O estatuto constitucional e a documentação oficial de identidade são coisas distintas: o estatuto ao abrigo do artigo 18(4), por si só, não emite documentos de viagem ou de identidade. Sem completar primeiro uma declaração consular de nascimento do MIREX ou uma transcrição, feita pela JCE, do registo de nascimento estrangeiro apostilado, um requerente não pode obter uma cédula ou um passaporte dominicano. Os processos assentam também no extrato de nascimento dominicano do progenitor dominicano, quando necessário, em prova de identidade estrangeira para registandos com mais de 15 anos, e numa testemunha detentora de uma cédula dominicana quando a declaração é feita através de um consulado."
            }
          ]
        }
      ]
    },
    {
      "id": "ecuador",
      "name": "Equador",
      "guide": "../ecuador.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Naturalização através do casamento ou de união de facto",
          "source": "Guia de Equador, «Naturalização por casamento ou união de facto»",
          "summary": "Nacionalidade equatoriana por casamento ou união de facto registada ao abrigo da Lei Orgânica de Mobilidade Humana: dois anos a contar da inscrição do casamento ou da união, domicílio principal no Equador, e um estatuto de residência regular válido.",
          "openWhy": "Ao abrigo da Lei Orgânica de Mobilidade Humana (LOMH), administrada pela Cancilleria, um nacional estrangeiro casado com um cidadão equatoriano, ou unido numa união de facto legalmente registada (union de hecho), pode pedir a nacionalidade equatoriana depois de decorridos pelo menos dois anos desde a cerimónia de casamento ou a inscrição da união no registo civil, desde que o domicílio principal do casal se situe no Equador e o cônjuge estrangeiro detenha um estatuto migratório regular válido no momento da apresentação. O processo inclui uma verificação formal de documentos e uma entrevista pessoal com a Cancilleria, e a nacionalidade equatoriana nunca se perde pela aquisição de outra nacionalidade.",
          "questions": [
            {
              "id": "two-years",
              "text": "Decorreram pelo menos dois anos desde o seu casamento com um cidadão equatoriano, ou desde a inscrição no registo civil da sua união de facto registada (union de hecho) com um cidadão equatoriano?",
              "failIf": "no",
              "note": "O prazo de dois anos da LOMH conta-se a partir da cerimónia de casamento ou da inscrição da union de hecho no registo civil. O casamento com um cidadão equatoriano, por si só, antes de esse prazo decorrer, não confere nada, e a naturalização não pode ser reclamada a partir do estrangeiro."
            },
            {
              "id": "domicile-ecuador",
              "text": "O seu domicílio principal, o seu e o do seu cônjuge, situa-se no Equador?",
              "failIf": "no",
              "note": "O casamento com um cidadão equatoriano não confere a naturalização a partir do estrangeiro. O casal tem de manter o seu domicílio principal no Equador."
            },
            {
              "id": "regular-status",
              "text": "Detém um estatuto migratório regular válido ao abrigo da LOMH, que não seja uma estadia temporária de visitante nem uma categoria de requerente de asilo ou de proteção internacional?",
              "failIf": "no",
              "note": "O requerente estrangeiro tem de deter uma categoria válida de residência regular ao abrigo da LOMH no momento da apresentação. As estadias temporárias de visitante e as categorias de requerente de asilo ou de proteção internacional estão expressamente excluídas da elegibilidade."
            },
            {
              "id": "interview-records",
              "text": "Pode completar a verificação formal de documentos e a entrevista pessoal da Cancilleria, com um dossiê composto por uma certidão de casamento equatoriana atualizada ou pelo registo da união registada, prova do seu estatuto de residência e do domicílio, certidões de nascimento estrangeiras apostiladas e traduzidas, certificados de antecedentes criminais limpos, e documentos de identidade de ambos os cônjuges?",
              "dependsIf": "no",
              "note": "Os requerentes completam uma verificação formal de documentos e uma entrevista pessoal conduzida pela Cancilleria; uma vez emitido o ato administrativo de naturalização, o registo para uma cedula equatoriana junto do Registo Civil é obrigatório. Os dossiês dependem do registo atualizado do casamento ou da união que mostre os dois anos decorridos, da prova de residência e domicílio, de certidões de nascimento apostiladas e traduzidas, de certificados de antecedentes criminais limpos, e de documentos de identidade de ambos os cônjuges."
            }
          ]
        }
      ]
    },
    {
      "id": "el-salvador",
      "name": "El Salvador",
      "guide": "../el-salvador.html",
      "routes": [
        {
          "id": "investment",
          "name": "Naturalização por contribuição do Freedom Visa (Artigo 156)",
          "source": "Guia de El Salvador, «Adoção dos termos do Freedom Visa de El Salvador»",
          "summary": "Naturalização acelerada por contribuição financeira através do Adopting El Salvador Freedom Visa, fundamentada no artigo 156 da Ley Especial de Migración y Extranjería, na redação dada pelo Decreto Legislativo n.º 918: uma contribuição não reembolsável de US$1,000,000 em Bitcoin (BTC) ou Tether (USDT), limitada a 1,000 concessões por ano, sem regulamento de execução publicado, pelo que os aspetos operacionais específicos são confirmados caso a caso.",
          "openWhy": "O Freedom Visa é um mecanismo de naturalização baseado numa contribuição, administrado através de adoptingelsalvador.gob.sv ao abrigo do artigo 156 reformado: uma contribuição não reembolsável de US$1,000,000 em BTC ou USDT que abrange o requerente principal, um cônjuge e filhos dependentes com menos de 18 anos, sujeita a um limite anual rígido de 1,000 participantes por ano. A lei salvadorenha não exige que os candidatos à naturalização pelo Freedom Visa renunciem às cidadanias existentes. Dois avisos do guia enquadram toda a via: El Salvador não publicou nenhum regulamento de execução abrangente (reglamento), pelo que a mecânica processual, as listas de documentos e as expectativas de verificação são esclarecidas estritamente caso a caso; e os cidadãos naturalizados estão sujeitos às regras de perda irrevogável do artigo 94 da Constituição.",
          "questions": [
            {
              "id": "contribution",
              "text": "Pode fazer a contribuição não reembolsável de US$1,000,000 em Bitcoin (BTC) ou Tether (USDT)?",
              "failIf": "no",
              "note": "A lei e o portal estabelecem uma contribuição não reembolsável de US$1,000,000 que abrange o requerente principal, um cônjuge e filhos dependentes com menos de 18 anos, sujeita a um limite anual rígido de 1,000 participantes por ano. Tanto o depósito como a contribuição principal são denominados no portal estritamente em BTC ou USDT, não obstante a reforma da Lei do Bitcoin de 29 de janeiro de 2025 (Decreto Legislativo n.º 199)."
            },
            {
              "id": "deposit-and-thin-rules",
              "text": "Pode começar com o depósito inicial não reembolsável de US$999, de candidatura e processamento, em BTC ou USDT (imputado aos US$1,000,000 se for aprovado), aceitando que não existe nenhum regulamento público codificado, prazos de processamento vinculativos, nem tabelas de taxas exaustivas, e que os requisitos de verificação são confirmados caso a caso durante a admissão?",
              "dependsIf": "no",
              "note": "A apresentação abre com uma submissão em linha e um depósito não reembolsável de US$999 pagável em BTC ou USDT. Para além da alteração legal constante do Decreto n.º 918 e do breve resumo em adoptingelsalvador.gob.sv, as autoridades salvadorenhas não publicaram sub-regras de elegibilidade codificadas, prazos de processamento vinculativos, nem tabelas exaustivas de taxas secundárias; qualquer alegação de terceiros sobre semanas fixas de processamento ou isenções não publicadas não tem respaldo regulamentar oficial."
            },
            {
              "id": "article-94-loss",
              "text": "Pode evitar os fatores de perda do artigo 94 da Constituição para cidadãos naturalizados: residir durante mais de dois anos consecutivos no seu país de origem, ou permanecer fora de El Salvador durante mais de cinco anos consecutivos sem autorização legal?",
              "dependsIf": "no",
              "note": "Os salvadorenhos naturalizados não partilham a proteção permanente que o artigo 91 confere aos salvadorenhos por nascimento: ao abrigo do artigo 94, a cidadania naturalizada perde-se permanente e irrecuperavelmente se o titular residir mais de dois anos consecutivos no seu país de origem ou permanecer ausente de El Salvador durante mais de cinco anos consecutivos sem autorização legal, sem direito a recuperá-la."
            }
          ]
        }
      ]
    },
    {
      "id": "estonia",
      "name": "Estônia",
      "guide": "../estonia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por nascimento e continuidade jurídica anterior a 1940",
          "source": "Guia de Estônia, «Cidadania por nascimento e continuidade jurídica anterior a 1940»",
          "summary": "Confirmação da cidadania estoniana por nascimento através de uma continuidade jurídica ininterrupta a partir de cidadãos da República da Estônia anteriores à ocupação soviética de 16 de junho de 1940: sem limite geracional fixo, estabelecida perante a Police and Border Guard Board (PPA) e não por naturalização.",
          "openWhy": "O direito da nacionalidade estoniana assenta na doutrina da continuidade do Estado, que liga a atual República da Estônia diretamente à república independente que existia antes de 16 de junho de 1940: uma criança adquire a cidadania estoniana à nascença sempre que pelo menos um dos progenitores detinha a cidadania estoniana no momento do nascimento da criança, pelo que os cidadãos anteriores a 1940 e os seus descendentes formam uma cadeia ininterrupta de cidadãos por nascimento, sem limite numérico fixo de gerações. Os descendentes elegíveis não requerem a naturalização; estabelecem o seu estatuto preexistente de direito por nascimento perante a Police and Border Guard Board (PPA) para obter um passaporte ou cartão de cidadão estoniano.",
          "questions": [
            {
              "id": "pre-1940-chain",
              "text": "Descende, numa linha ininterrupta, de um cidadão da República da Estônia anterior a 16 de junho de 1940, ou seja, o progenitor de cada geração detinha a cidadania estoniana no momento do nascimento da criança seguinte?",
              "failIf": "no",
              "note": "A via da continuidade jurídica aplica-se estritamente a pessoas que eram cidadãos da República da Estônia antes de 16 de junho de 1940 e aos seus descendentes ininterruptos. Os antepassados que se mudaram para a Estônia durante a ocupação soviética sem cidadania estoniana anterior a 1940 não abrem a via da descendência por direito de nascimento, e uma quebra na cadeia, uma geração cujo progenitor não detinha a cidadania estoniana no momento do seu nascimento, quebra a transmissão por direito de nascimento."
            },
            {
              "id": "dual-status",
              "text": "Detém também outra nacionalidade?",
              "note": "A dupla cidadania exige uma precisão jurídica cuidadosa na Estônia. A Lei da Cidadania estabelece que um cidadão estoniano não pode deter a cidadania de outro país, mas a Constituição prevê que a cidadania adquirida por nascimento não pode ser retirada: assim, uma pessoa que detém a cidadania estoniana por nascimento juntamente com outra nacionalidade adquirida à nascença não pode ser privada à força da cidadania estoniana. A Estônia não aprova, contudo, a aquisição voluntária de nacionalidades adicionais fora dessa salvaguarda por nascimento, e a naturalização na Estônia exige estritamente a renúncia à nacionalidade anterior. Nunca presuma que o estatuto duplo se aplica de forma idêntica a todas as histórias pessoais."
            },
            {
              "id": "records",
              "text": "Consegue documentar a cadeia com registos dos Arquivos Nacionais da Estônia que provem a cidadania estoniana do seu antepassado anterior a 16 de junho de 1940 (como listas populacionais, passaportes anteriores à guerra ou registos paroquiais) e com certidões civis de nascimento e de casamento ininterruptas que liguem todas as gerações?",
              "dependsIf": "no",
              "note": "A prova arquivística centra-se nos registos dos Arquivos Nacionais da Estônia que provam a cidadania estoniana do antepassado anterior a 16 de junho de 1940 (como listas populacionais, passaportes anteriores à guerra ou registos paroquiais), em certidões civis de nascimento e de casamento ininterruptas que liguem todas as gerações, em traduções certificadas e em documentos de identidade. Note que o programa e-Residency da Estônia fornece apenas autenticação digital para empresas e não confere direitos de residência física nem qualquer via para a cidadania."
            }
          ]
        }
      ]
    },
    {
      "id": "finland",
      "name": "Finlândia",
      "guide": "../finland.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendência, conservação aos 22 anos e declaração de antigo cidadão (Secções 9, 34 e 29)",
          "source": "Guia de Finlândia, «Descendência: filiação na Secção 9, conservação aos 22 anos na Secção 34 e âmbito da Secção 29»",
          "summary": "Cidadania finlandesa por descendência ao abrigo da Kansalaisuuslaki 359/2003: transmissão limitada à geração dos progenitores ao abrigo da Secção 9, perda automática aos 22 anos para cidadãos com dupla nacionalidade nascidos no estrangeiro sem uma ligação suficiente ao abrigo da Secção 34, e reaquisição por declaração ao abrigo da Secção 29 apenas para antigos cidadãos finlandeses. Os netos adultos não têm uma via direta para a cidadania; existe, em alternativa, uma autorização de residência separada da Migri para descendentes.",
          "openWhy": "A Lei da Nacionalidade da Finlândia (Kansalaisuuslaki 359/2003) limita a cidadania por descendência à geração dos progenitores ao abrigo da Secção 9, mantém os cidadãos com dupla nacionalidade nascidos no estrangeiro para além dos 22 anos apenas quando é mantida a ligação suficiente prevista na Secção 34, e permite que antigos cidadãos finlandeses readiquiram a cidadania por declaração ao abrigo da Secção 29 (formulário KAN_7, sem exigência de residência na Finlândia). A Finlândia aceita a dupla cidadania desde 1 de junho de 2003. Para descendentes para além da geração dos progenitores, a via que o guia identifica é a autorização de residência para descendentes da Migri, que confere direitos de trabalho sem restrições na Finlândia e conduz à naturalização (oito anos, ou cinco com conhecimentos de finlandês ou de sueco).",
          "questions": [
            {
              "id": "parent-finnish",
              "text": "Pelo menos um dos seus progenitores era cidadão finlandês quando nasceu?",
              "note": "A Secção 9 transmite a cidadania finlandesa apenas a partir de um progenitor. A transmissão é automática quando a mãe é finlandesa, ou quando o pai finlandês era casado com a mãe no momento do nascimento; uma criança nascida no estrangeiro fora do casamento, de pai finlandês e mãe estrangeira, em 1 de junho de 2003 ou depois dessa data, não é cidadã automaticamente: a paternidade tem de ser legalmente confirmada e tem de ser apresentada uma declaração de cidadania junto da Migri (um pedido completo para nascimentos anteriores a 1 de junho de 2003). Não existe uma via direta de descendência a partir de um avô ou de uma avó."
            },
            {
              "id": "retention-kept",
              "text": "Nasceu fora da Finlândia e detém também outra cidadania? Se sim, conservou a sua cidadania finlandesa para além dos 22 anos: sete anos a viver na Finlândia ou noutro país nórdico antes de completar 22 anos, ou um dos passos dados entre os 18 e os 21 anos (obter um passaporte ou cartão de cidadão finlandês, cumprir o serviço militar ou o serviço civil finlandês, ou apresentar um aviso escrito de conservação junto da DVV ou de uma missão finlandesa)? Responda Sim se nasceu na Finlândia, se detém apenas a cidadania finlandesa ou se ainda tem menos de 22 anos.",
              "showIf": {
                "q": "parent-finnish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo da Secção 34, um cidadão com dupla nacionalidade nascido no estrangeiro perde automaticamente a cidadania finlandesa aos 22 anos sem uma ligação suficiente: sete anos de residência na Finlândia ou noutro país nórdico antes dos 22 anos, ou um passo afirmativo entre os 18 e os 21 anos (um passaporte ou cartão de cidadão finlandês, o serviço militar ou o serviço civil finlandês, ou um aviso escrito de conservação dirigido à DVV ou a uma missão diplomática finlandesa). Perder a cidadania aos 22 anos torna-o um antigo cidadão finlandês, e os antigos cidadãos podem readquiri-la por declaração ao abrigo da Secção 29: um escritório tem de confirmar o seu estatuto e qual o pedido aplicável."
            },
            {
              "id": "former-citizen",
              "text": "Deteve pessoalmente a cidadania finlandesa em algum momento no passado, por exemplo, nasceu finlandês e perdeu-a mais tarde?",
              "showIf": {
                "q": "parent-finnish",
                "is": "no"
              },
              "openIf": "yes",
              "note": "A reaquisição ao abrigo da Secção 29 está reservada estritamente a pessoas que detiveram pessoalmente a cidadania finlandesa antes, incluindo as que a perderam aos 22 anos ao abrigo da Secção 34. Apresentam o formulário de declaração KAN_7 através do Enter Finland ou de uma missão finlandesa, com verificação de identidade presencial e sem exigência de residência na Finlândia; desde 17 de dezembro de 2025, as declarações são submetidas a uma avaliação de segurança nacional pela Supo e pela NBI. Os filhos menores de 18 anos à guarda do antigo cidadão podem juntar-se como copeticionários, mas a Secção 29 nunca abrange filhos adultos nem netos."
            },
            {
              "id": "grandparent-finnish",
              "text": "Pelo menos um dos seus avós era cidadão finlandês por nascimento?",
              "showIf": {
                "q": "former-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sem um progenitor finlandês e sem antiga cidadania finlandesa própria, um avô ou uma avó finlandesa é a única ligação restante que o guia aborda, e ela sustenta uma autorização de residência, não a cidadania. Sem um avô ou uma avó finlandesa também, o guia não identifica nenhuma via."
            },
            {
              "id": "residence-permit",
              "text": "Consideraria mudar-se para a Finlândia ao abrigo da autorização de residência para descendentes da Migri, uma autorização apresentada em papel para descendentes de um cidadão finlandês por nascimento, com direitos de trabalho sem restrições na Finlândia e uma via para a naturalização mais tarde (oito anos, ou cinco com conhecimentos de finlandês ou de sueco)?",
              "showIf": {
                "q": "grandparent-finnish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Trata-se de uma autorização de residência, não de cidadania. A Finlândia não concede cidadania direta por descendência a netos adultos, e as declarações ao abrigo da Secção 29 estão reservadas aos próprios antigos cidadãos finlandeses. A autorização de residência separada para descendentes da Migri, destinada a um descendente de um cidadão finlandês por nascimento (progenitor ou avô/avó) ou de um antigo cidadão finlandês, é a única via para descendentes que o guia identifica; confere direitos de trabalho sem restrições e conduz à naturalização ao abrigo das regras de residência em vigor desde 1 de outubro de 2024."
            }
          ]
        }
      ]
    },
    {
      "id": "france",
      "name": "França",
      "guide": "france.html",
      "routes": [
        {
          "id": "descent-cnf",
          "name": "Nacionalidade por filiação (prova através de um CNF)",
          "source": "Guia de França, «Nacionalidade por filiação e prova através de um CNF»",
          "summary": "Nacionalidade francesa transmitida por filiação a partir de um progenitor francês, provada, para adultos nascidos no estrangeiro, através de um certificat de nationalité française (CNF): sujeita ao impedimento por não utilização de cinquenta anos previsto no Artigo 30-3.",
          "openWhy": "Ao abrigo do Artigo 18 do Código Civil francês, uma criança é francesa à nascença sempre que pelo menos um dos progenitores detinha a nacionalidade francesa na data do nascimento, e o direito francês não fixa um limite geracional para a própria filiação, desde que cada elo da cadeia tenha permanecido legalmente francês quando a criança seguinte nasceu. Os adultos nascidos no estrangeiro provam esse estatuto através de um certificat de nationalité française (CNF) emitido pelo escrivão do tribunal judicial competente. A França permite nacionalidades múltiplas.",
          "questions": [
            {
              "id": "parent-french",
              "text": "Pelo menos um dos seus progenitores detinha a nacionalidade francesa na data do seu nascimento, com a sua filiação legal estabelecida durante a sua menoridade?",
              "openIf": "yes",
              "note": "Ao abrigo do Artigo 18 do Código Civil, uma criança é francesa à nascença sempre que pelo menos um dos progenitores detém a nacionalidade francesa na data do nascimento, desde que a filiação legal seja validamente estabelecida durante a menoridade da criança. Um adulto nascido no estrangeiro prova esse estatuto com um certificat de nationalité française (CNF); os consulados raramente emitem um primeiro passaporte francês apenas com base no extrato civil de nascimento de um antepassado."
            },
            {
              "id": "direct-line",
              "text": "Tem um antepassado francês na sua linha direta, um avô, uma avó ou um antepassado anterior, a partir do qual a nacionalidade francesa poderia ter sido transmitida, geração após geração, até si?",
              "showIf": {
                "q": "parent-french",
                "is": "no"
              },
              "failIf": "no",
              "note": "A própria filiação não tem um limite numérico fixo de gerações, mas a nacionalidade tem de ter sido transmitida através de todas as gerações: cada elo da cadeia tem de ter permanecido legalmente francês quando a criança seguinte nasceu. Sem um antepassado francês na linha direta, não existe estatuto que um CNF possa atestar."
            },
            {
              "id": "fifty-years",
              "text": "A sua família viveu continuamente fora de França durante mais de cinquenta anos?",
              "showIf": {
                "q": "direct-line",
                "is": "yes"
              },
              "note": "O Artigo 30-3 do Código Civil é acionado quando os ascendentes franceses residiram continuamente fora de França durante mais de cinquenta anos. Dentro desse período, o impedimento dos cinquenta anos não se aplica, embora a cadeia ainda tenha de ser provada elo a elo antes de um CNF poder ser emitido."
            },
            {
              "id": "possession-detat",
              "text": "Durante esse tempo, o senhor, ou o progenitor que lhe transmitiria a nacionalidade, demonstrou possession d’état de Français, por exemplo, detendo um passaporte ou cartão de cidadão nacional francês, ou estando ativamente registado num consulado francês?",
              "showIf": {
                "q": "fifty-years",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Quando os ascendentes franceses residiram continuamente fora de França durante mais de cinquenta anos, um descendente não pode provar a nacionalidade francesa por filiação, a menos que o requerente ou o progenitor capaz de transmitir a nacionalidade tenha demonstrado possession d’état de Français durante esse meio século, como deter um passaporte francês, um cartão de cidadão nacional ou um registo consular ativo. Sem isso, o Artigo 30-3 impede por completo a prova da filiação, e os tribunais podem registar a perda por desuso ao abrigo do Artigo 23-6."
            },
            {
              "id": "records",
              "text": "Consegue documentar a cadeia com extratos completos do registo civil francês, prova da nacionalidade francesa do progenitor transmissor e registos estrangeiros de nascimento e de casamento legalizados para cada geração?",
              "dependsIf": "no",
              "note": "Os processos de CNF assentam em extratos completos do registo civil francês, na prova da nacionalidade francesa do progenitor transmissor, em registos consulares ou de identidade históricos que estabeleçam a possession d’état quando relevante, e em registos vitais estrangeiros legalizados. O CNF não cria a cidadania; atesta formalmente que o titular já possui a nacionalidade francesa."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Aquisição da nacionalidade por casamento (Artigo 21-2)",
          "source": "Guia de França, «Aquisição da nacionalidade francesa por casamento»",
          "summary": "Aquisição da nacionalidade francesa por declaração para o cônjuge estrangeiro de um cidadão francês, após quatro ou cinco anos de casamento, apresentável a partir de França ou do estrangeiro.",
          "openWhy": "O Artigo 21-2 do Código Civil permite que o cônjuge estrangeiro de um cidadão francês adquira a nacionalidade por declaração, e não por naturalização discricionária, e a França permite que os cônjuges elegíveis apresentem o pedido a partir de França ou do estrangeiro. O período de espera normal é de quatro anos a contar da data do casamento, prorrogado para cinco anos quando as condições de residência ou de registo consular não são cumpridas, pressupondo uma comunidade de vida afetiva e material ininterrupta (communauté de vie) e que o cônjuge francês manteve a nacionalidade francesa ao longo de todo o período. Os casamentos estrangeiros têm de ser transcritos nos registos do estado civil francês antes da declaração e, desde 1 de janeiro de 2026, os cônjuges têm de provar um nível B2 de francês, tanto na expressão oral como na escrita.",
          "questions": [
            {
              "id": "married-four-years",
              "text": "Está casado com o seu cônjuge cidadão francês há pelo menos quatro anos?",
              "failIf": "no",
              "note": "O período de espera normal ao abrigo do Artigo 21-2 é de quatro anos a contar da data do casamento, pressupondo uma comunidade de vida afetiva e material ininterrupta (communauté de vie) e confirmando que o cônjuge francês manteve a nacionalidade francesa ao longo de todo o período."
            },
            {
              "id": "married-five-years",
              "text": "Está casado há pelo menos cinco anos?",
              "note": "O período exigido estende-se a cinco anos de casamento se o cônjuge estrangeiro não viveu legal e continuamente em França durante pelo menos três anos desde o casamento, a menos que o casal tenha residido no estrangeiro e o cônjuge francês tenha permanecido continuamente inscrito no registo consular dos cidadãos franceses no estrangeiro durante esse período. Cinco anos completos de casamento satisfazem o teste da duração em qualquer dos casos."
            },
            {
              "id": "residence-or-consular",
              "text": "Desde o casamento, viveu legal e continuamente em França durante pelo menos três anos, ou, se viveu no estrangeiro, o seu cônjuge francês permaneceu continuamente inscrito no registo consular dos cidadãos franceses no estrangeiro durante esse período?",
              "showIf": {
                "q": "married-five-years",
                "is": "no"
              },
              "failIf": "no",
              "note": "Quando o casamento tem menos de cinco anos, a via dos quatro anos depende de pelo menos três anos de residência legal e contínua em França desde o casamento, ou da inscrição contínua do cônjuge francês no registo consular dos cidadãos franceses no estrangeiro enquanto o casal residiu no estrangeiro. Sem uma dessas condições, aplica-se, em alternativa, o período de cinco anos."
            },
            {
              "id": "community-of-life",
              "text": "A sua comunidade de vida com o seu cônjuge, afetiva e material, foi ininterrupta desde o casamento, e o seu cônjuge manteve a nacionalidade francesa ao longo de todo o período?",
              "failIf": "no",
              "note": "O Artigo 21-2 pressupõe uma comunidade de vida afetiva e material ininterrupta (communauté de vie) e a confirmação de que o cônjuge francês manteve a nacionalidade francesa ao longo de todo o casamento."
            },
            {
              "id": "transcription-b2",
              "text": "O seu casamento foi transcrito nos registos do estado civil francês e consegue provar um nível B2 de francês, tanto na expressão oral como na escrita?",
              "dependsIf": "no",
              "note": "Os casamentos estrangeiros têm de ser transcritos nos registos do estado civil francês antes da declaração. Desde 1 de janeiro de 2026, os cônjuges têm também de provar um nível B2 de francês, tanto na expressão oral como na escrita. Os documentos exigidos incluem o extrato de casamento transcrito em França, a prova da nacionalidade francesa do cônjuge, provas conjuntas de residência e financeiras da vida em comum, a confirmação do registo consular quando vive no estrangeiro, a certificação linguística de nível B2 e os certificados de registo criminal."
            }
          ]
        }
      ]
    },
    {
      "id": "germany",
      "name": "Alemanha",
      "guide": "germany.html",
      "routes": [
        {
          "id": "restoration",
          "name": "Restituição por perseguição nazi (Artigo 116(2) / Secção 15 StAG)",
          "source": "Guia de Alemanha, «Cidadania por descendência, declaração e restituição»",
          "summary": "Restituição da cidadania alemã para pessoas perseguidas pelo regime nazi entre 1933 e 1945, e para os seus descendentes.",
          "openWhy": "O Artigo 116(2) da Lei Fundamental e a Secção 15 StAG restituem a cidadania a pessoas perseguidas pelo regime nazi e aos seus descendentes, sem prazo de caducidade, sem exame de língua e sem exigência de residência na Alemanha. A Alemanha permite a dupla cidadania ao abrigo da sua atual Lei da Nacionalidade.",
          "questions": [
            {
              "id": "persecuted",
              "text": "O seu antepassado era um cidadão alemão que foi perseguido pelo regime nazi por motivos políticos, raciais ou religiosos entre 30 de janeiro de 1933 e 8 de maio de 1945?",
              "failIf": "no",
              "note": "A restituição ao abrigo do Artigo 116(2) e da Secção 15 StAG está limitada a antepassados perseguidos por motivos políticos, raciais ou religiosos durante o período nazi. Outros casos de ascendência alemã enquadram-se na descendência ordinária ao abrigo da Secção 4 StAG ou, em alternativa, na declaração da Secção 5."
            },
            {
              "id": "loss",
              "text": "O seu antepassado perdeu a cidadania alemã, ou esta foi-lhe recusada, em ligação com essa perseguição, por exemplo, foi formalmente privado dela, ou perdeu-a através da fuga, da naturalização no estrangeiro ou do casamento?",
              "dependsIf": "no",
              "note": "O Artigo 116(2) aplica-se quando o antepassado foi formalmente privado da cidadania alemã; a Secção 15 StAG abrange antepassados perseguidos e descendentes que perderam a cidadania ou foram excluídos dela fora das listas formais de privação, como refugiados que se naturalizaram no estrangeiro ou mulheres que perderam o estatuto através do casamento antes de 26 de fevereiro de 1955. Se o seu antepassado manteve a cidadania alemã e a transmitiu, a descendência ordinária pode ser a via determinante: um escritório tem de identificar o diploma correto, porque apresentar o pedido ao abrigo do diploma errado atrasa a avaliação."
            },
            {
              "id": "descendant",
              "text": "É descendente desse antepassado perseguido?",
              "failIf": "no",
              "note": "Tanto o Artigo 116(2) da Lei Fundamental como a Secção 15 StAG estendem o direito à restituição aos descendentes da vítima."
            },
            {
              "id": "records",
              "text": "Consegue documentar a linha com registos como os registos populacionais alemães (Melderegister), registos históricos de identidade alemães e certidões de nascimento e de casamento de cada geração?",
              "dependsIf": "no",
              "note": "Os processos de restituição assentam em registos populacionais alemães (Melderegister), registos históricos de identidade alemães, certidões de nascimento e de casamento de várias gerações, registos de emigração ou de naturalização e certificados de registo criminal."
            }
          ]
        },
        {
          "id": "section-5",
          "name": "Declaração para casos de discriminação de género (Secção 5 StAG)",
          "source": "Guia de Alemanha, «Cidadania por descendência, declaração e restituição»",
          "summary": "Aquisição por declaração para pessoas excluídas por regras de cidadania discriminatórias em razão do género no passado, e para os seus descendentes. O prazo para a declaração encerra em 19 de agosto de 2031.",
          "openWhy": "A Secção 5 StAG concede a aquisição por declaração a pessoas nascidas depois de 23 de maio de 1949 que foram afetadas pela discriminação histórica de género, e aos seus descendentes, desde que a declaração chegue à autoridade até 19 de agosto de 2031. A Alemanha permite a dupla cidadania ao abrigo da sua atual Lei da Nacionalidade.",
          "questions": [
            {
              "id": "born-after-1949",
              "text": "O seu pedido passa por uma pessoa nascida depois de 23 de maio de 1949: o senhor, ou o antepassado cuja exclusão da cidadania alemã herda?",
              "failIf": "no",
              "note": "A Secção 5 StAG abrange pessoas nascidas depois de 23 de maio de 1949 que foram afetadas pelas regras históricas de discriminação de género, e os seus descendentes."
            },
            {
              "id": "category",
              "text": "A sua família corresponde a uma das situações da Secção 5: uma criança nascida dentro do casamento antes de 1 de janeiro de 1975, de mãe alemã e pai estrangeiro; uma criança nascida fora do casamento antes de 1 de julho de 1993, de pai alemão e mãe estrangeira; ou uma mãe alemã que perdeu a sua cidadania ao casar com um estrangeiro antes de a criança nascer?",
              "failIf": "no",
              "note": "A Secção 5 está limitada às categorias legais de discriminação de género. As famílias fora dessas categorias têm de recorrer à descendência ordinária ao abrigo da Secção 4 StAG ou, em casos de perseguição, ao Artigo 116(2) ou à Secção 15 StAG."
            },
            {
              "id": "deadline",
              "text": "Consegue apresentar a sua declaração de modo que ela chegue à autoridade alemã até 19 de agosto de 2031?",
              "dependsIf": "no",
              "note": "Ao contrário da restituição relativa à era nazi, as declarações ao abrigo da Secção 5 caducam por força da lei em 19 de agosto de 2031. A obtenção de documentos arquivísticos em registos alemães e estrangeiros pode demorar bastante tempo, pelo que esperar até ao final da década arrisca falhar o prazo legal de receção."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalização facilitada para cônjuges (Secção 9 StAG)",
          "source": "Guia de Alemanha, «Naturalização facilitada para cônjuges»",
          "summary": "Naturalização abreviada para o cônjuge estrangeiro ou parceiro civil registado de um cidadão alemão: três anos de residência legal na Alemanha e dois anos de casamento.",
          "openWhy": "Ao abrigo da Secção 9 StAG, o cônjuge estrangeiro ou parceiro civil registado de um cidadão alemão é elegível para a naturalização abreviada após três anos de residência habitual legal na Alemanha e dois anos de casamento ou de parceria. Os requerentes têm também de cumprir os critérios da Secção 10(1) StAG: proficiência em alemão de nível B1, aprovação no exame cívico de naturalização, afirmação da Lei Fundamental, registo criminal limpo e sustento independente do agregado familiar sem prestações sociais.",
          "questions": [
            {
              "id": "residence-three-years",
              "text": "Viveu legal e habitualmente na Alemanha durante pelo menos três anos?",
              "failIf": "no",
              "note": "O casamento com um cidadão alemão não confere cidadania automática e exige viver na Alemanha. A Secção 9 StAG abrevia a naturalização para um cônjuge apenas após três anos de residência habitual legal na Alemanha."
            },
            {
              "id": "married-two-years",
              "text": "Está casado, ou numa parceria civil registada, com o seu cônjuge alemão há pelo menos dois anos?",
              "failIf": "no",
              "note": "A Secção 9 StAG exige dois anos de casamento ou de parceria registada, juntamente com os três anos de residência habitual legal na Alemanha."
            },
            {
              "id": "b1-civic",
              "text": "Consegue cumprir os critérios linguísticos e cívicos, alemão de nível B1 e aprovação no exame cívico de naturalização, e afirmar a Lei Fundamental?",
              "dependsIf": "no",
              "note": "Os requerentes têm de cumprir os critérios da Secção 10(1) StAG: proficiência em alemão de nível B1, aprovação no exame cívico de naturalização e afirmação da Lei Fundamental. A documentação exigida abrange o registo de residência, os registos civis de casamento, os certificados de língua e de conhecimentos cívicos e a prova do rendimento do agregado familiar."
            },
            {
              "id": "self-support",
              "text": "Consegue sustentar o seu agregado familiar de forma independente, sem prestações sociais, e demonstrar um registo criminal limpo?",
              "dependsIf": "no",
              "note": "Os critérios da Secção 10(1) StAG transpostos para a Secção 9 incluem um registo criminal limpo e o sustento independente do agregado familiar sem prestações sociais."
            }
          ]
        }
      ]
    },
    {
      "id": "greece",
      "name": "Grécia",
      "guide": "greece.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência",
          "source": "Guia de Grécia, «Cidadania por descendência e registos municipais»",
          "summary": "Reconhecimento da cidadania grega para descendentes de nacionais gregos ao abrigo do Código da Nacionalidade Grega (Lei 3284/2004), dependente do registo municipal.",
          "openWhy": "O Código da Nacionalidade Grega (Lei 3284/2004) não fixa um limite legal de gerações para a cidadania por descendência: netos, bisnetos e descendentes posteriores podem invocar a cidadania, desde que cada geração da linhagem seja reconhecida em sequência e o antepassado esteja registado num registo municipal grego.",
          "questions": [
            {
              "id": "descendant",
              "text": "É descendente direto, filho, neto, bisneto ou posterior, de um cidadão grego?",
              "failIf": "no",
              "note": "A cidadania grega por descendência corre de uma mãe ou de um pai grego pela linha direta, sem um limite geracional fixo ao abrigo do Código da Nacionalidade."
            },
            {
              "id": "municipal-roll",
              "text": "O seu antepassado grego consta do Registo Municipal (Dimotologio) de um município grego ou, nas linhas masculinas históricas, do Registo Municipal Masculino (Mitroo Arrenon)?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "O reconhecimento depende do registo municipal, e não apenas de certidões vitais estrangeiras isoladas. Sem uma inscrição verificada no Dimotologio ou no Mitroo Arrenon, a cidadania por descendência não pode ser registada até que o registo municipal subjacente seja localizado ou reconstruído: o guia identifica este como o obstáculo decisivo nos casos gregos."
            },
            {
              "id": "chain-recorded",
              "text": "Todos os casamentos e nascimentos intermédios da sua linha foram registados nos registos civis gregos (através de um consulado e do Registo Civil Especial, o Eidiko Lixiarcheio), ou esses registos ainda podem ser efetuados?",
              "dependsIf": "no",
              "note": "Quando um antepassado emigrou há gerações, todos os casamentos e nascimentos subsequentes até ao requerente têm de ser registados através dos canais consulares gregos e do Registo Civil Especial (Eidiko Lixiarcheio), para que o município possa registar o estado civil da família de forma contínua."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalização através do casamento",
          "source": "Guia de Grécia, «Naturalização através do casamento»",
          "summary": "Naturalização baseada na residência para cônjuges de cidadãos gregos que vivem na Grécia: um período de residência abreviado de três anos com um filho comum, caso contrário os sete anos normais.",
          "openWhy": "Ao abrigo do Código da Nacionalidade Grega, o casamento interage com as regras gregas de naturalização por residência: um cônjuge estrangeiro que resida permanente e legalmente na Grécia é elegível para um período de residência abreviado de três anos apenas quando o casal tem um filho comum; quando não há um filho comum, aplica-se o período normal de sete anos de residência legal contínua. Em qualquer dos casos, o casamento tem de ser transcrito no Registo Civil Especial grego, e o requerente tem de deter uma autorização de residência elegível, ser aprovado nos exames nacionais de língua grega (nível B1) e de história e instituições cívicas gregas, demonstrar integração económica e fiscal e passar nas verificações do registo criminal.",
          "questions": [
            {
              "id": "resident-greece",
              "text": "Vive permanente e legalmente na Grécia, detendo uma autorização de residência elegível?",
              "failIf": "no",
              "note": "O casamento com um cidadão grego nunca concede a cidadania automaticamente, e o direito grego não permite que cônjuges estrangeiros residentes no estrangeiro se naturalizem através do casamento. A via conjugal é a naturalização por residência dentro da Grécia, ao abrigo do Código da Nacionalidade Grega."
            },
            {
              "id": "common-child",
              "text": "O senhor e o seu cônjuge grego têm um filho comum?",
              "note": "Um cônjuge estrangeiro que resida permanente e legalmente na Grécia é elegível para um período de residência abreviado de três anos apenas quando o casal tem um filho comum. Quando um casal casado não tem um filho comum, o cônjuge estrangeiro permanece sujeito ao período normal de sete anos de residência legal contínua."
            },
            {
              "id": "residence-three-years",
              "text": "Completou três anos de residência legal na Grécia?",
              "showIf": {
                "q": "common-child",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Com um filho comum, o período de qualificação abreviado é de três anos de residência permanente e legal na Grécia."
            },
            {
              "id": "residence-seven-years",
              "text": "Completou sete anos de residência legal contínua na Grécia?",
              "showIf": {
                "q": "common-child",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sem um filho comum, o cônjuge estrangeiro permanece sujeito ao período normal de sete anos de residência legal contínua."
            },
            {
              "id": "exams-transcription",
              "text": "O seu casamento foi transcrito no Registo Civil Especial grego e consegue ser aprovado nos exames nacionais de língua grega (B1) e de história e instituições cívicas gregas, com integração económica e fiscal demonstrada?",
              "dependsIf": "no",
              "note": "Em qualquer dos casos, o casamento tem de ser transcrito no Registo Civil Especial grego, e o requerente tem de deter uma autorização de residência elegível, ser aprovado nos exames nacionais de língua grega (nível B1) e de história e instituições cívicas gregas, demonstrar integração económica e fiscal e passar nas verificações do registo criminal."
            }
          ]
        }
      ]
    },
    {
      "id": "grenada",
      "name": "Granada",
      "guide": "../grenada.html",
      "routes": [
        {
          "id": "investment",
          "name": "Cidadania por investimento",
          "source": "Guia de Granada, «Categorias de cidadania por investimento de Granada»",
          "summary": "Cidadania direta por investimento ao abrigo da Citizenship by Investment Act, 2013 e da Secção 99 da Constituição de 1973, administrada pela Investment Migration Agency (IMA Grenada): uma contribuição para o National Transformation Fund de US$235,000, ou imóveis aprovados pela IMA a partir de US$270,000 (partilhado) ou US$350,000 (propriedade exclusiva), mais uma contribuição governamental de US$50,000 e uma detenção de cinco anos.",
          "openWhy": "Granada concede a cidadania diretamente após a aprovação, e não um cartão de residência provisório, e a Secção 99 da Grenada Constitution Order 1973, juntamente com a Citizenship Act, permite explicitamente a nacionalidade dupla e múltipla, pelo que os candidatos aprovados mantêm as cidadanias existentes sem renúncia e não enfrentam qualquer pré-requisito de residência anterior. Um limite que o guia enuncia claramente: ao abrigo da Secção 5902 da US AMIGOS Act (Pub. L. 117-263), uma pessoa que adquiriu a nacionalidade granadina por investimento financeiro e que nunca deteve anteriormente o estatuto E dos Estados Unidos tem de estabelecer domicílio contínuo em Granada durante pelo menos três anos antes de ser elegível para um visto de tratado E-1 ou E-2 dos Estados Unidos. A Circular n.º 4 de 2026 da IMA Grenada (1 de dezembro de 2026) também dá conta do calendário de transição proposto pela Comissão Europeia (receção de pedidos até 31 de janeiro de 2029, conclusão dos processos até 31 de dezembro de 2029, encerramento proposto em 1 de janeiro de 2030), enquanto as discussões bilaterais prosseguem sem um acordo finalizado de extinção gradual.",
          "questions": [
            {
              "id": "inv-ntf",
              "text": "Consegue fazer a contribuição única e não reembolsável para o National Transformation Fund (NTF) de US$235,000 (abrangendo um requerente individual ou um agregado familiar de até quatro pessoas, com encargos suplementares para dependentes adicionais)?",
              "anyOf": "investment",
              "note": "A via do NTF implica uma transferência única e não reembolsável de US$235,000, abrangendo um requerente individual ou um agregado familiar de até quatro pessoas (requerente principal mais até três dependentes), com encargos suplementares para dependentes adicionais, ao abrigo dos regulamentos de alteração de 1 de julho de 2024 (S.R.O. n.º 12 e n.º 15 de 2024)."
            },
            {
              "id": "inv-real-estate",
              "text": "Consegue investir num projeto de alojamento turístico ou imobiliário aprovado pela IMA, uma unidade de coinvestimento partilhada ou fracionada a partir de US$270,000, ou uma unidade de propriedade exclusiva a partir de US$350,000, mais a contribuição governamental obrigatória separada de US$50,000 (para o investidor principal e até três dependentes), e deter o ativo durante cinco anos?",
              "anyOf": "investment",
              "note": "US$270,000 aplica-se estritamente a unidades aprovadas de coinvestimento partilhado ou fracionado, enquanto a propriedade exclusiva começa em US$350,000; ambas as opções exigem uma contribuição governamental adicional de US$50,000 para até quatro requerentes e um período vinculativo de detenção de cinco anos. Confundir o escalão partilhado, a propriedade exclusiva e a taxa estatal de US$50,000 é um dos obstáculos nomeados pelo guia."
            },
            {
              "id": "agent-and-interview",
              "text": "Consegue apresentar o pedido exclusivamente através de um Authorised Local Agent registado na IMA, e o requerente principal, o cônjuge, os patrocinadores financeiros e os dependentes com 17 anos ou mais conseguem completar as entrevistas online obrigatórias?",
              "dependsIf": "no",
              "note": "A IMA Grenada não aceita pedidos diretos de particulares; todas as apresentações passam por Authorised Local Agents registados na IMA. Ao abrigo da Circular n.º 9 de 2023 da IMA Grenada, as entrevistas online obrigatórias aplicam-se aos requerentes principais, aos cônjuges, aos patrocinadores financeiros e aos dependentes com 17 anos ou mais. Os documentos exigidos abrangem documentos de identidade e de estado civil, provas de dependência, certificados de registo criminal, provas da origem dos fundos e contratos de depósito ou de compra de empreendimentos aprovados."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "O programa de Granada exige uma de duas vias legais: uma contribuição para o National Transformation Fund de US$235,000, ou um investimento imobiliário aprovado pela IMA (a partir de US$270,000 em partilhado ou US$350,000 em propriedade exclusiva, mais uma contribuição governamental de US$50,000 e uma detenção de cinco anos). Sem uma dessas vias, o guia não identifica nenhuma via de investimento."
            }
          }
        }
      ]
    },
    {
      "id": "guatemala",
      "name": "Guatemala",
      "guide": "../guatemala.html",
      "routes": [
        {
          "id": "descent",
          "name": "Registo de guatemalteco de origen (Artigo 144)",
          "source": "Guia de Guatemala, «Registo de Guatemalteco de Origen através do MINEX e do RENAP»",
          "summary": "Registo da nacionalidade guatemalteca de origem ao abrigo do Artigo 144 da Constituição para filhos nascidos no estrangeiro de pai ou mãe guatemalteca, inscritos no RENAP na Guatemala ou através de transmissão diplomática pelos consulados do MINEX: sem limite de idade, embora as apresentações após 60 dias úteis se tornem registo extemporâneo.",
          "openWhy": "O Artigo 144 da Constituição da Guatemala designa os filhos nascidos no estrangeiro de pai guatemalteco ou de mãe guatemalteca como guatemaltecos de origen, que não podem ser privados dessa nacionalidade, e nenhum limite de idade constitucional extingue esse estatuto. Os nascimentos são inscritos no Registro Nacional de las Personas (RENAP), na Guatemala ou através de transmissão diplomática pelos consulados do Ministério dos Negócios Estrangeiros (MINEX), que atribuem um Código Único de Identificación (CUI). A dupla cidadania está salvaguardada para os guatemaltecos de origen ao abrigo do Artigo 144 e dos Artigos 3 e 5 da Ley de Nacionalidad (Decreto 1613, com a redação dada pelo Decreto 86-96).",
          "questions": [
            {
              "id": "parent-guatemalan",
              "text": "Pelo menos um dos seus progenitores era cidadão guatemalteco?",
              "failIf": "no",
              "note": "A concessão constitucional opera estritamente de progenitor para filho ao abrigo do Artigo 144. Um neto não pode registar-se diretamente a partir da inscrição civil de um avô ou de uma avó guatemalteca; sem um progenitor guatemalteco, o guia não identifica nenhuma via de descendência."
            },
            {
              "id": "chain-inscribed",
              "text": "Se a sua ligação à Guatemala passa por um avô ou uma avó, o progenitor intermédio já foi inscrito no RENAP como cidadão guatemalteco? (Responda Sim se o seu progenitor é diretamente o cidadão guatemalteco.)",
              "showIf": {
                "q": "parent-guatemalan",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os netos nascidos no estrangeiro têm de construir uma cadeia registal sequencial ininterrupta: o progenitor intermédio tem primeiro de ser inscrito no RENAP como cidadão guatemalteco, para que um progenitor guatemalteco registado conste dos registos oficiais. Apresentar a certidão de nascimento estrangeira de um neto juntamente com o registo no RENAP de um avô ou de uma avó falha, a menos que o progenitor intermédio já tenha concluído o registo no RENAP."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma certidão de nascimento estrangeira completa, de formato longo, apostilada ou legalizada com uma tradução oficial ajuramentada para espanhol quando exigida, mais uma certificação recente de nascimento do RENAP e um DPI ou passaporte guatemalteco válido do seu progenitor guatemalteco?",
              "dependsIf": "no",
              "note": "O RENAP e o MINEX exigem uma certificação recente de nascimento do RENAP e um DPI ou passaporte guatemalteco válido para o progenitor guatemalteco, mais um passaporte estrangeiro válido (e a certidão de nascimento quando solicitada) para o progenitor não guatemalteco. O momento determina o procedimento, embora nunca revogue a nacionalidade: os nascimentos apresentados dentro de 60 dias úteis seguem a inscrição ordinária, enquanto as apresentações posteriores são extemporâneas (inscripción extemporánea), com uma taxa base de registo tardio do RENAP de Q25.00 e exigindo frequentemente, para requerentes adultos, a protocolização notarial (testimonio de protocolización) por um notário guatemalteco antes de o RENAP inscrever o nascimento. Resumos de formato curto sem os dados completos dos progenitores, apostilas em falta ou discrepâncias ortográficas interrompem rotineiramente a inscrição até serem corrigidos."
            }
          ]
        }
      ]
    },
    {
      "id": "honduras",
      "name": "Honduras",
      "guide": "../honduras.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendência por direito de nascimento (Artigo 23(2))",
          "source": "Guia de Honduras, «Descendência por direito de nascimento (Por Nacimiento) e o limite dos 21 anos do RNP»",
          "summary": "Nacionalidade hondurenha por nascimento ao abrigo do Artigo 23(2) da Constituição de 1982 para filhos nascidos no estrangeiro de pai ou mãe hondurenha por nascimento: os consulados registam requerentes com menos de 21 anos, enquanto os adultos com 21 anos ou mais apresentam o pedido diretamente perante a Secretaría General do RNP nas Honduras.",
          "openWhy": "O Artigo 23(2) da Constituição de 1982 concede a nacionalidade por direito de nascimento (hondureño por nacimiento) a filhos nascidos no estrangeiro quando pelo menos um dos progenitores é hondurenho por nascimento, e o Decreto Interpretativo n.º 13-2001 confirma que um progenitor que nasceu ele próprio no estrangeiro pode transmitir esse estatuto, uma vez que acredite legalmente a sua própria condição de jus sanguinis como hondurenho por nascimento. Ao abrigo do Artigo 28, nenhum hondurenho por nascimento pode ser privado da nacionalidade, e os cidadãos por direito de nascimento conservam a cidadania hondurenha mesmo depois de adquirirem uma nacionalidade estrangeira.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "Pelo menos um dos seus progenitores era hondurenho por nascimento (por nacimiento), incluindo um progenitor nascido no estrangeiro que acreditou legalmente o seu próprio estatuto de hondurenho por nascimento ao abrigo do Decreto n.º 13-2001?",
              "failIf": "no",
              "note": "O Artigo 23(2) restringe estritamente a transmissão por direito de nascimento no estrangeiro a filhos de pai ou mãe hondurenha por nacimiento. Os filhos nascidos no estrangeiro de um progenitor que obteve a nacionalidade hondurenha apenas através da naturalização ao abrigo do Artigo 24 estão impedidos de aceder à descendência por direito de nascimento e não são elegíveis para o registo por direito de nascimento."
            },
            {
              "id": "filing-jurisdiction",
              "text": "Tem menos de 21 anos?",
              "note": "A idade determina onde um pedido tem de ser apresentado, e não se o direito de nascimento existe. Os consulados hondurenhos no estrangeiro tratam do registo ordinário de nascimento para requerentes com menos de 21 anos e remetem essas inscrições ao Registro Nacional de las Personas (RNP) central. Quando um requerente completa 21 anos, a receção consular ordinária encerra: os requerentes com 21 anos ou mais têm de peticionar a Secretaría General do RNP dentro das Honduras, comparecendo pessoalmente ou atuando através de um advogado hondurenho habilitado, autorizado por procuração (carta poder)."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma certidão de nascimento estrangeira apostilada ou legalizada (com uma tradução oficial para espanhol autenticada pela SRECI quando apresentada nas Honduras) e com uma certidão de nascimento hondurenha certificada (certificación de acta de nacimiento) que prove o estatuto por nacimiento do seu progenitor?",
              "dependsIf": "no",
              "note": "Os processos de apoio exigem uma certidão de nascimento estrangeira apostilada ou legalizada, uma tradução oficial para espanhol autenticada pela Secretaría de Relaciones Exteriores y Cooperación Internacional (SRECI) sempre que apresentada nas Honduras, uma certidão de nascimento hondurenha certificada que prove o estatuto por nacimiento do progenitor, cópias válidas do DNI ou do passaporte hondurenho do progenitor hondurenho, uma cópia do passaporte do progenitor estrangeiro e uma petição formal dirigida aos Comissários do RNP (com carta poder se representado aos 21 anos ou mais)."
            }
          ]
        }
      ]
    },
    {
      "id": "hungary",
      "name": "Hungria",
      "guide": "hungary.html",
      "routes": [
        {
          "id": "simplified-naturalisation",
          "name": "Naturalização simplificada por descendência",
          "source": "Guia de Hungria, «Cidadania por descendência: naturalização simplificada e verificação»",
          "summary": "Naturalização simplificada para descendentes de cidadãos húngaros: sem residência na Hungria e sem limite geracional, mas com uma entrevista em húngaro falado não negociável e uma biografia manuscrita em húngaro. Uma via separada de verificação confirma a cidadania já detida por nascimento, sem entrevista de língua.",
          "openWhy": "A naturalização simplificada ao abrigo da Lei LV de 1993 (com a redação dada em 2010) permite a um não cidadão que documente a descendência de um antepassado que deteve cidadania húngara naturalizar-se sem residir na Hungria e sem um limite geracional fixo, desde que o requerente consiga conversar em húngaro na entrevista e apresente uma biografia manuscrita em húngaro. Quando a cidadania já foi transmitida por nascimento através de uma cadeia ininterrupta, a verificação da cidadania húngara (állampolgárság megállapítása) confirma-a, em vez disso, e não se aplica nenhuma entrevista de língua. A Hungria permite a cidadania dupla e múltipla.",
          "questions": [
            {
              "id": "hungarian-ancestor",
              "text": "Tem um antepassado que deteve cidadania húngara, incluindo um antepassado nascido em território que pertencia ao Reino da Hungria antes das alterações fronteiriças posteriores à Primeira Guerra Mundial?",
              "failIf": "no",
              "note": "A naturalização simplificada aplica-se a não cidadãos que consigam documentar a descendência de um antepassado que deteve cidadania húngara, incluindo antepassados nascidos em territórios que pertenceram ao Reino da Hungria antes das alterações fronteiriças posteriores à Primeira Guerra Mundial, ou que estabeleçam de forma credível a origem húngara. Sem esse antepassado, as vias de ascendência não se abrem; a naturalização ordinária é uma via separada que exige oito anos de residência registada contínua na Hungria."
            },
            {
              "id": "unbroken-chain",
              "text": "Poderá já ser cidadão húngaro por nascimento, através de um progenitor ou avô húngaro cuja cidadania foi transmitida a cada geração sem caducar ao abrigo das regras históricas de perda?",
              "note": "A verificação da cidadania húngara confirma a nacionalidade já detida desde o nascimento através de uma cadeia jurídica ininterrupta a partir de um progenitor ou avô húngaro e, por confirmar uma nacionalidade preexistente em vez de conceder a naturalização, não se aplica nenhuma entrevista de língua húngara aos casos de verificação. O facto de uma linha familiar ter permanecido ininterrupta depende das regras históricas de nacionalidade em vigor nas datas de emigração, casamento e nascimento de cada geração: as partidas históricas e as leis sobre o casamento anteriores a 1957 quebram frequentemente a cadeia."
            },
            {
              "id": "spoken-hungarian",
              "text": "Consegue manter uma conversa genuína, não preparada e nos dois sentidos em húngaro com um funcionário consular sobre a sua vida e a história da sua família, e escrever à mão uma breve declaração autobiográfica (önéletrajz) em húngaro?",
              "showIf": {
                "q": "unbroken-chain",
                "is": "no"
              },
              "failIf": "no",
              "note": "O rastreio linguístico na naturalização simplificada não é negociável: os funcionários consulares conduzem uma conversa nos dois sentidos em húngaro sobre a vida e a história familiar do requerente e exigem uma declaração autobiográfica manuscrita redigida em húngaro. Não são exigidos certificados académicos formais de língua, mas um requerente que não consiga manter uma troca não preparada em húngaro não passará na admissão e, quando a cadeia de cidadania foi quebrada, a naturalização simplificada é a única via de ascendência, pelo que esta barreira decide o caso."
            },
            {
              "id": "records",
              "text": "Consegue documentar cada geração com registos civis ou eclesiásticos de nascimento, casamento e óbito, extratos de arquivo que mostrem o estatuto húngaro do antepassado e traduções oficiais para húngaro?",
              "dependsIf": "no",
              "note": "Ambas as vias assentam em registos históricos eclesiásticos ou civis de nascimento, casamento e óbito de cada geração, extratos dos registos de arquivo que mostrem o estatuto húngaro do antepassado, traduções oficiais para húngaro e uma situação limpa quanto ao registo criminal. Os registos de antepassados dos territórios do Reino da Hungria anteriores a 1920 encontram-se frequentemente guardados em arquivos na atual Eslováquia, Roménia, Sérvia, Ucrânia ou Croácia, e registos vitais incompletos ou grafias divergentes travam a verificação do vínculo ancestral."
            }
          ]
        }
      ]
    },
    {
      "id": "india",
      "name": "Índia",
      "guide": "../india.html",
      "routes": [
        {
          "id": "oci",
          "name": "Registo como Overseas Citizen of India (OCI): um estatuto, não cidadania",
          "source": "Guia de Índia, «Estatuto de Overseas Citizen of India (OCI) ao abrigo da Secção 7A»",
          "summary": "Registo como titular de cartão de Overseas Citizen of India (OCI) ao abrigo da Secção 7A da Citizenship Act, 1955: um estatuto de visto vitalício de entradas múltiplas, não a cidadania indiana. A Índia proíbe estritamente a dupla cidadania, e no guia não figura nenhuma via de cidadania por descendência, casamento, residência ou investimento.",
          "openWhy": "Apesar do título, o OCI é um estatuto de visto vitalício de entradas múltiplas e não a cidadania indiana: ao abrigo da Secção 7B, um titular de cartão OCI continua a ser cidadão estrangeiro e não nacional indiano, com ampla paridade com os Non-Resident Indians (NRIs) nos domínios económico, financeiro e educativo, mas sem direito de voto, sem elegibilidade para cargos constitucionais ou governamentais indianos e com uma proibição expressa de comprar terras agrícolas, propriedades de plantação ou quintas na Índia. A Índia proíbe estritamente a dupla cidadania ao abrigo do Artigo 9 da Constituição e da Secção 9 da Citizenship Act, pelo que a aquisição de uma nacionalidade estrangeira faz cessar a cidadania indiana. O registo OCI é administrado pelo Ministry of Home Affairs (MHA) através das missões diplomáticas indianas e do portal oficial OCI Services.",
          "questions": [
            {
              "id": "cat-former-citizen",
              "text": "Foi cidadão da Índia em 26 de janeiro de 1950 ou depois dessa data, era elegível para se tornar cidadão da Índia em 26 de janeiro de 1950, ou pertenceu a um território que passou a fazer parte da Índia depois de 15 de agosto de 1947?",
              "anyOf": "category",
              "note": "A primeira categoria da Secção 7A abrange os antigos cidadãos indianos e a classe de origem com a data de referência de 1950. Os antigos cidadãos indianos que se naturalizaram no estrangeiro sem entregar formalmente o antigo passaporte indiano enfrentam também atrasos de conformidade antes da aprovação do OCI."
            },
            {
              "id": "cat-descendant",
              "text": "É filho, neto ou bisneto de uma pessoa dessa classe com a data de referência de 1950, ou um menor cujos progenitores são cidadãos indianos (ou em que um dos progenitores é cidadão indiano)?",
              "anyOf": "category",
              "note": "A Secção 7A abrange os descendentes em linha reta até aos bisnetos, além dos menores elegíveis. O estatuto OCI nunca se transfere automaticamente por nascimento: cada filho, neto ou bisneto elegível tem de apresentar um pedido individual ao abrigo da Secção 7A com prova geracional completa."
            },
            {
              "id": "cat-spouse",
              "text": "É o cônjuge de origem estrangeira de um cidadão indiano ou de um titular de cartão OCI, cujo casamento foi legalmente registado e subsistiu de forma contínua durante pelo menos dois anos imediatamente antes do pedido?",
              "anyOf": "category",
              "note": "A Secção 7A(1)(d) exige que o casamento de um cônjuge estrangeiro seja legalmente registado e tenha subsistido de forma contínua durante pelo menos dois anos completos antes da apresentação; os casamentos recentes não são elegíveis, e a dissolução acarreta o risco de cancelamento ao abrigo da Secção 7D."
            },
            {
              "id": "pakistan-bangladesh-exclusion",
              "text": "É, ou alguma vez foi, cidadão do Paquistão ou do Bangladeche?",
              "failIf": "yes",
              "note": "A Secção 7A contém uma exclusão legal estrita: nenhuma pessoa que seja ou alguma vez tenha sido cidadã do Paquistão ou do Bangladeche (nem as categorias excluídas por lei através desses países) é elegível para o registo OCI."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com um passaporte estrangeiro atual e a prova da categoria: um passaporte indiano anterior com um certificado de entrega ou de renúncia (para antigos cidadãos), registos civis de nascimento que liguem cada geração de forma limpa ao antepassado indiano elegível (para descendentes), ou uma certidão de casamento legalmente registado que prove pelo menos dois anos contínuos de casamento subsistente (para cônjuges)?",
              "dependsIf": "no",
              "note": "Os pedidos OCI assentam em passaportes estrangeiros atuais, prova documental da antiga cidadania indiana, registos civis de nascimento que liguem cada geração nas pretensões de descendentes, certidões de casamento registado nas apresentações de cônjuges e antigos livretos PIO quando se converte um antigo cartão PIO: os antigos livretos PIO emitidos antes da fusão de janeiro de 2015 já não são válidos para viagens internacionais e têm de ser substituídos por um cartão OCI."
            }
          ],
          "anyGroups": {
            "category": {
              "note": "O registo ao abrigo da Secção 7A exige enquadrar-se em pelo menos uma categoria: antigo cidadão indiano ou origem com a data de referência de 1950; filho, neto ou bisneto dessa pessoa (ou menor elegível, filho de cidadãos indianos); ou cônjuge de origem estrangeira de um cidadão indiano ou de um titular de cartão OCI, com um casamento registado que subsista de forma contínua há pelo menos dois anos. Sem uma dessas categorias, o guia não identifica nenhuma via OCI, nem nenhuma via de cidadania indiana."
            }
          }
        }
      ]
    },
    {
      "id": "ireland",
      "name": "Irlanda",
      "guide": "ireland.html",
      "routes": [
        {
          "id": "descent-fbr",
          "name": "Cidadania por descendência e o Foreign Births Register",
          "source": "Guia de Irlanda, «Cidadania por descendência e o Foreign Births Register»",
          "summary": "Cidadania irlandesa através de um progenitor ou avô nascido na ilha da Irlanda, incluindo o registo no Foreign Births Register.",
          "openWhy": "Ao abrigo da Irish Nationality and Citizenship Act 1956, um progenitor nascido na ilha da Irlanda torna-o cidadão por nascimento, e um avô nascido na ilha da Irlanda abre a inscrição no Foreign Births Register. A Irlanda permite a dupla cidadania, pelo que o registo não exige a renúncia a uma nacionalidade existente ao abrigo da lei irlandesa.",
          "questions": [
            {
              "id": "parent-born",
              "text": "O seu progenitor nasceu na ilha da Irlanda (República da Irlanda ou Irlanda do Norte)?",
              "openIf": "yes",
              "note": "Uma pessoa nascida fora da Irlanda cujo pai ou mãe nasceu na ilha da Irlanda é automaticamente cidadã irlandesa por nascimento. Nesse caso, não é necessário nenhum registo de cidadania; os registos civis que o ligam ao progenitor nascido na Irlanda estabelecem diretamente o direito."
            },
            {
              "id": "grandparent-born",
              "text": "Pelo menos um dos seus avós nasceu na ilha da Irlanda?",
              "openIf": "yes",
              "note": "Quando tanto o requerente como o progenitor de ligação nasceram fora da Irlanda, mas um avô nasceu na ilha da Irlanda, é possível obter a inscrição no Foreign Births Register mantido pelo Department of Foreign Affairs. A cidadania produz efeitos a partir da data do registo, e não a partir do nascimento."
            },
            {
              "id": "great-grandparent-born",
              "text": "Pelo menos um dos seus bisavós nasceu na ilha da Irlanda?",
              "showIf": {
                "q": "grandparent-born",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para além da geração dos avós, a via do Foreign Births Register só funciona quando o progenitor intermédio já estava inscrito no Register antes de a geração seguinte nascer."
            },
            {
              "id": "parent-registered-first",
              "text": "O seu progenitor foi inscrito no Foreign Births Register antes de o requerente nascer?",
              "showIf": {
                "q": "great-grandparent-born",
                "is": "yes"
              },
              "failIf": "no",
              "note": "O Foreign Birth Registration confere a cidadania apenas a partir da data em que a inscrição é registada, e não retroativamente. Um filho nascido antes da data de inscrição do progenitor fica fora da cadeia de descendência: o guia indica esta como a forma mais comum de as pretensões irlandesas falharem."
            },
            {
              "id": "records",
              "text": "Consegue documentar cada elo da cadeia com registos civis completos em formato longo: certidões de nascimento, certidões de casamento quando os apelidos mudaram e certidões de óbito quando um antepassado já faleceu?",
              "dependsIf": "no",
              "note": "Os processos de descendência assentam em registos civis completos em formato longo de cada elo da cadeia que liga o antepassado nascido na Irlanda, através de cada progenitor intermédio, ao requerente, apoiados por documentos de identidade atuais e prova do endereço de residência."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalização por casamento ou parceria civil",
          "source": "Guia de Irlanda, «Naturalização por casamento ou parceria civil»",
          "summary": "Uma via de naturalização abreviada para cônjuges e parceiros civis de cidadãos irlandeses que residem na ilha da Irlanda: três anos de casamento e três anos de residência computável.",
          "openWhy": "A Irish Nationality and Citizenship Act 1956 prevê uma via de naturalização abreviada para cônjuges e parceiros civis de cidadãos irlandeses que residem na ilha da Irlanda: pelo menos três anos de casamento ou parceria civil, coabitação como casal e três anos de residência computável na ilha da Irlanda (o que inclui, de forma única, a residência na Irlanda do Norte, bem como na República da Irlanda) nos cinco anos anteriores ao pedido, com os últimos doze meses imediatamente anteriores ao pedido passados em residência contínua na ilha. Os requerentes têm também de pretender continuar a residir na ilha e de satisfazer os requisitos de bom caráter.",
          "questions": [
            {
              "id": "residence-island",
              "text": "Acumulou três anos de residência computável na ilha da Irlanda (República ou Irlanda do Norte) nos cinco anos anteriores ao pedido, incluindo os últimos doze meses de forma contínua?",
              "failIf": "no",
              "note": "Estar casado com um cidadão irlandês não confere a cidadania automaticamente nem abre uma via de naturalização consular a partir do estrangeiro. O teste legal exige três anos de residência computável na ilha da Irlanda nos cinco anos anteriores ao pedido e, dentro desse total, os últimos doze meses imediatamente anteriores ao pedido têm de ser de residência contínua na ilha da Irlanda."
            },
            {
              "id": "married-three-years",
              "text": "Está casado com o seu cônjuge cidadão irlandês, ou em parceria civil reconhecida com ele, há pelo menos três anos, vivendo juntos como casal?",
              "failIf": "no",
              "note": "O teste legal exige pelo menos três anos de casamento ou parceria civil e coabitação como casal, a par do teste de residência."
            },
            {
              "id": "intention-character",
              "text": "Pretende continuar a residir na ilha da Irlanda e consegue satisfazer os requisitos de bom caráter?",
              "dependsIf": "no",
              "note": "Os requerentes têm de pretender continuar a residir na ilha e de satisfazer os requisitos de bom caráter. Os registos de apoio consistem na certidão civil de casamento ou de parceria civil, na prova da cidadania irlandesa do cônjuge, na prova documental de vida em comum, nas autorizações de residência e na prova da contagem de dias ao longo dos anos elegíveis, e nos registos de conformidade policial e fiscal."
            }
          ]
        }
      ]
    },
    {
      "id": "israel",
      "name": "Israel",
      "guide": "../israel.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Estatuto para cônjuges de cidadãos israelitas (Gradual Process)",
          "source": "Guia de Israel, «Estatuto para cônjuges de cidadãos israelitas (Gradual Process)»",
          "summary": "O Gradual Process (Halich Medorag) de vários anos da PIBA para o cônjuge estrangeiro de um cidadão israelita que não seja independentemente elegível ao abrigo da Law of Return: autorização prévia de entrada, uma fase preliminar B/1 e, depois, quatro anos com uma autorização de residência temporária A/5, com o centro de vida do casal em Israel.",
          "openWhy": "Quando um nacional estrangeiro casa com um cidadão israelita e não é independentemente elegível ao abrigo da Law of Return, a via é o Gradual Process (Halich Medorag) da Population and Immigration Authority, requerido dentro de Israel, com uma autorização prévia de entrada obtida antes de o cônjuge estrangeiro viajar. Para os casais legalmente casados, dura geralmente cerca de quatro anos e meio depois de aprovado: uma fase preliminar de cerca de seis meses com um visto de trabalho B/1 (que não conta para o prazo principal) e, depois, quatro anos com um visto de residência temporária A/5 que confere um número de identidade israelita, autorização de trabalho e cobertura nacional de saúde. Ao satisfazer as regras de presença, residir em Israel durante pelo menos três dos quatro anos A/5, com os últimos dois anos contínuos, o cônjuge estrangeiro pode optar pela cidadania israelita ou pela residência permanente.",
          "questions": [
            {
              "id": "law-of-return",
              "text": "É independentemente elegível ao abrigo da Law of Return, por exemplo, como judeu, filho ou neto de um judeu, ou cônjuge de uma dessas pessoas?",
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "O Gradual Process é a via para o cônjuge estrangeiro de um cidadão israelita que não seja independentemente elegível ao abrigo da Law of Return. A Secção 4A estende os direitos de oleh ao filho de um judeu, ao neto de um judeu, ao cônjuge de um judeu e aos cônjuges de filhos e netos de um judeu, excluindo quem tenha sido judeu e tenha mudado voluntariamente de religião. Se isto o descreve, a Law of Return é a via principal e a elegibilidade é avaliada pela Jewish Agency ou pela Nativ e finalizada pelas autoridades israelitas: um escritório tem de identificar qual das vias se aplica."
            },
            {
              "id": "legally-married",
              "text": "Está legalmente casado com um cidadão israelita?",
              "failIf": "no",
              "note": "O Gradual Process descrito no guia destina-se a casais legalmente casados. O casamento com um cidadão israelita nunca concede cidadania imediata ou automática, e o processo não pode ser concluído a partir do estrangeiro como uma apresentação consular rápida."
            },
            {
              "id": "entry-center-of-life",
              "text": "Consegue obter uma autorização prévia de entrada e realizar o processo dentro de Israel, mantendo o seu centro de vida (merkaz hayim) em Israel durante todo o processo: uma fase preliminar inicial de cerca de seis meses com um visto de trabalho B/1, seguida de quatro anos com uma autorização de residência temporária A/5?",
              "failIf": "no",
              "note": "É exigida uma autorização prévia de entrada antes de o cônjuge estrangeiro viajar para Israel para iniciar a via, e o casal apresenta o pedido dentro de Israel através da PIBA. A fase preliminar B/1 não conta para o prazo principal de quatro anos de residência A/5 e, ao longo desses anos, a PIBA verifica que o casal mantém o seu centro de vida dentro de Israel."
            },
            {
              "id": "presence",
              "text": "Consegue cumprir as regras de presença física: residir em Israel durante pelo menos três dos quatro anos A/5, com os últimos dois anos contínuos?",
              "dependsIf": "no",
              "note": "A cidadania ou a residência permanente no final do Gradual Process depende de satisfazer essas regras de presença ao longo dos quatro anos A/5."
            },
            {
              "id": "genuine-marriage-records",
              "text": "Consegue documentar uma vida partilhada genuína e contínua em Israel, com registos estrangeiros de nascimento, casamento e anterior estado civil de solteiro ou de divórcio apostilados e traduzidos para hebraico, certificados de registo criminal, contratos de arrendamento, extratos de serviços públicos, registos bancários conjuntos, correspondência e declarações pessoais sob juramento, e passar nas entrevistas conjuntas e separadas e nas auditorias periódicas da PIBA?",
              "dependsIf": "no",
              "note": "Ao longo dos anos A/5, a PIBA realiza entrevistas conjuntas e separadas e auditorias periódicas para verificar que o casamento é genuíno e que o centro de vida do casal permanece em Israel; as categorias de registos de apoio indicadas na pergunta são a lista de provas do guia para essa verificação."
            }
          ]
        }
      ]
    },
    {
      "id": "italy",
      "name": "Itália",
      "guide": "italy.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (iure sanguinis)",
          "source": "Guia de Itália, «Cidadania por descendência (iure sanguinis)»",
          "summary": "Reconhecimento da cidadania italiana por descendência ao abrigo da Law 91/1992, com a redação dada pela Law 74/2025, que inseriu o Article 3-bis e restringiu as pretensões de cidadãos duplos nascidos no estrangeiro.",
          "openWhy": "Ao abrigo da Law 91/1992 alterada, uma pessoa nascida no estrangeiro que detenha outra cidadania só é reconhecida por descendência através dos testes do Article 3-bis: um progenitor ou avô que detinha exclusivamente a cidadania italiana, um progenitor italiano que residiu legalmente na Itália durante pelo menos dois anos consecutivos antes do nascimento, ou um pedido, uma marcação consular confirmada ou uma petição judicial iniciados até 27 de março de 2025, e a linha não pode ter sido cortada pela naturalização de um antepassado antes do nascimento da geração seguinte.",
          "questions": [
            {
              "id": "pre-cutoff-filing",
              "text": "Iniciou um pedido, obteve uma marcação consular confirmada ou apresentou uma petição num tribunal italiano para reconhecimento até 27 de março de 2025?",
              "anyOf": "article-3bis",
              "note": "Um pedido, uma marcação consular confirmada ou uma petição num tribunal italiano iniciados até 27 de março de 2025 mantêm uma pretensão ao abrigo das regras anteriores à reforma."
            },
            {
              "id": "exclusive-parent-grandparent",
              "text": "O seu progenitor ou avô detinha exclusivamente a cidadania italiana, ou seja, nenhuma outra nacionalidade ao mesmo tempo?",
              "anyOf": "article-3bis",
              "note": "Um progenitor ou avô que detinha (ou detinha à data da morte) exclusivamente a cidadania italiana satisfaz um dos testes do Article 3-bis."
            },
            {
              "id": "parent-residence",
              "text": "O seu progenitor italiano viveu legal e continuamente na Itália durante pelo menos dois anos consecutivos antes de o requerente nascer?",
              "anyOf": "article-3bis",
              "note": "Um progenitor italiano que residiu legal e continuamente na Itália durante pelo menos dois anos consecutivos depois de adquirir a cidadania e antes do nascimento do filho satisfaz um dos testes do Article 3-bis."
            },
            {
              "id": "naturalization-break",
              "text": "Algum antepassado da sua linha se naturalizou voluntariamente noutro país antes de a geração seguinte da sua linha nascer?",
              "failIf": "yes",
              "note": "A naturalização estrangeira voluntária de um antepassado antes do nascimento da geração seguinte cortou a transmissão da cidadania italiana. Isto aplica-se mesmo às apresentações anteriores a 27 de março de 2025 e às linhagens que de outro modo seriam elegíveis, e as pesquisas incompletas nos arquivos de naturalização fazem frequentemente descarrilar os processos."
            }
          ],
          "anyGroups": {
            "article-3bis": {
              "note": "Para um cidadão duplo nascido no estrangeiro, o Article 3-bis da Law 91/1992 (inserido pela Law 74/2025 e confirmado pelo Constitutional Court Judgment 63/2026) só permite o reconhecimento se pelo menos uma destas condições for verdadeira: um pedido, uma marcação ou uma apresentação judicial anteriores a 27 de março de 2025; um progenitor ou avô que detinha exclusivamente a cidadania italiana; ou um progenitor italiano que viveu legalmente na Itália durante pelo menos dois anos consecutivos antes do seu nascimento. Nenhuma das três foi respondida afirmativamente."
            }
          }
        },
        {
          "id": "marriage",
          "name": "Cidadania por casamento (iure matrimonii)",
          "source": "Guia de Itália, «Cidadania por casamento (iure matrimonii)»",
          "summary": "Cidadania por casamento ao abrigo do Article 5 da Law 91/1992: três anos de casamento no estrangeiro ou dois anos de residência legal na Itália, reduzidos a metade quando o casal tem filhos menores.",
          "openWhy": "O Article 5 da Law 91/1992 permite ao cônjuge estrangeiro de um cidadão italiano apresentar o pedido após três anos de casamento quando vive no estrangeiro, ou dois anos de residência legal na Itália depois do casamento; ambos os períodos são reduzidos a metade (para dezoito meses no estrangeiro ou um ano na Itália) se o casal tiver filhos menores em comum. O casamento tem de permanecer legalmente intacto, sem separação, até à emissão do decreto, e as condições legais incluem proficiência certificada de italiano de nível B1, registos criminais limpos, a transcrição do casamento estrangeiro no registo civil de um município italiano e, para os casais residentes no estrangeiro, um registo AIRE atual do cônjuge italiano.",
          "questions": [
            {
              "id": "duration",
              "text": "Está casado com o seu cônjuge cidadão italiano há pelo menos três anos enquanto vive no estrangeiro, ou viveu legalmente na Itália durante pelo menos dois anos depois do casamento, ou metade desses períodos (dezoito meses no estrangeiro, um ano na Itália) se tiverem filhos menores em comum?",
              "failIf": "no",
              "note": "O Article 5 permite ao cônjuge estrangeiro apresentar o pedido após três anos de casamento quando vive no estrangeiro, ou dois anos de residência legal na Itália depois do casamento. Ambos os períodos são reduzidos a metade (para dezoito meses no estrangeiro ou um ano na Itália) se o casal tiver filhos menores em comum."
            },
            {
              "id": "marriage-intact",
              "text": "O seu casamento continua legalmente intacto, sem separação, e prevê-se que assim permaneça até à emissão do decreto de cidadania?",
              "failIf": "no",
              "note": "O casamento tem de permanecer legalmente intacto, sem separação, até à emissão do decreto."
            },
            {
              "id": "b1-italian",
              "text": "Consegue provar proficiência certificada de italiano de nível B1?",
              "dependsIf": "no",
              "note": "As condições legais para a cidadania por casamento incluem proficiência certificada de italiano de nível B1."
            },
            {
              "id": "transcription-aire",
              "text": "O seu casamento estrangeiro foi transcrito no registo civil de um município italiano e, se vive no estrangeiro, o registo AIRE do seu cônjuge italiano está atual?",
              "dependsIf": "no",
              "note": "As condições legais incluem a transcrição do casamento estrangeiro no registo civil de um município italiano. Os casais residentes no estrangeiro têm também de manter atual o registo AIRE do cônjuge italiano."
            },
            {
              "id": "criminal-record",
              "text": "Consegue apresentar registos criminais limpos do seu país de origem e de todos os países onde residiu desde os catorze anos?",
              "dependsIf": "no",
              "note": "As condições legais incluem registos criminais limpos dos países de origem e de residência desde os catorze anos."
            }
          ]
        }
      ]
    },
    {
      "id": "jamaica",
      "name": "Jamaica",
      "guide": "../jamaica.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Registo como cidadão por casamento (Form R1)",
          "source": "Guia de Jamaica, «Registo como cidadão por casamento»",
          "summary": "Registo como cidadão jamaicano por casamento no Form R1 através da PICA, para maridos e mulheres de cidadãos jamaicanos: sem duração mínima de casamento e sem residência prévia na Jamaica indicadas, com taxas publicadas de JMD $50,000 na apresentação local ou USD $300 na apresentação no estrangeiro.",
          "openWhy": "O casamento com um cidadão jamaicano torna um cônjuge elegível para requerer o registo como cidadão por casamento: não confere a cidadania automaticamente na data do casamento. Desde a alteração constitucional de 1993 que igualou os géneros, tanto os maridos como as mulheres requerem no Form R1, apresentado em duplicado diretamente nos serviços da PICA na Jamaica ou através de um posto diplomático ou consular jamaicano no estrangeiro; não é exigida residência prévia na Jamaica, e a Jamaica permite a dupla cidadania. As taxas publicadas são de JMD $50,000 quando apresentado localmente na PICA ou de USD $300 quando apresentado no estrangeiro através de embaixadas e consulados jamaicanos nos Estados Unidos.",
          "questions": [
            {
              "id": "spouse-jamaican",
              "text": "Está casado com um cidadão jamaicano?",
              "failIf": "no",
              "note": "O registo por casamento está aberto ao marido ou à mulher de um cidadão jamaicano, e o guia não indica nenhuma duração mínima de casamento para o Form R1. O casamento, por si só, confere elegibilidade para requerer, e não a cidadania em si."
            },
            {
              "id": "police-record",
              "text": "Consegue obter um certificado de registo criminal do seu país de residência emitido nos últimos seis meses?",
              "dependsIf": "no",
              "note": "O processo do Form R1 exige um certificado de registo criminal recente, emitido nos seis meses anteriores, do país de residência do requerente; um registo mais antigo não cumpre o requisito indicado."
            },
            {
              "id": "dossier",
              "text": "Consegue reunir o processo completo do Form R1: o pedido em duplicado, uma certidão de casamento original ou certificada, certidões de nascimento originais e passaportes válidos de ambos os cônjuges, duas fotografias tipo passe certificadas e uma carta formal de apresentação dirigida ao Minister of National Security and Justice?",
              "dependsIf": "no",
              "note": "Um processo completo de casamento do Form R1 contém exatamente esses itens, apresentado na PICA na Jamaica (JMD $50,000) ou através de uma embaixada ou consulado jamaicano no estrangeiro (USD $300 nos Estados Unidos). As diferenças de nome entre os registos de nascimento e de casamento precisam de certidões de casamento oficiais ou de deed polls que liguem cada alteração, caso contrário o pedido fica travado."
            }
          ]
        }
      ]
    },
    {
      "id": "kosovo",
      "name": "Kosovo",
      "guide": "../kosovo.html",
      "routes": [
        {
          "id": "article-6",
          "name": "Registo por filiação (Article 6)",
          "source": "Guia de Kosovo, «Descendência: registo de nascimento ao abrigo do Artigo 6 e naturalização da diáspora ao abrigo do Artigo 15»",
          "summary": "Registo de nascimento ao abrigo do Article 6 da Law No. 10/L-023 para filhos nascidos de pelo menos um progenitor cidadão do Kosovo: o registo normal aplica-se até aos 18 anos (alargado até aos 23 apenas quando o filho ficaria de outro modo apátrida), com o consentimento escrito de ambos os progenitores quando um dos progenitores é nacional estrangeiro.",
          "openWhy": "O Article 6 da Law No. 10/L-023 on Citizenship of the Republic of Kosovo (publicada em 6 de maio de 2026) abrange os filhos nascidos de pelo menos um progenitor cidadão do Kosovo, bem como os filhos com direito a registo quando um progenitor detinha o estatuto de residente permanente adquirido por origem. As apresentações podem ser feitas através das missões diplomáticas ou consulares do Kosovo no estrangeiro ou diretamente junto do Ministry of Internal Affairs and Civil Registration Agency no Kosovo, e o Article 4 permite a cidadania múltipla plena.",
          "questions": [
            {
              "id": "parent-kosovar",
              "text": "Pelo menos um dos seus progenitores era cidadão do Kosovo (ou detinha o estatuto de residente permanente no Kosovo adquirido por origem) quando o requerente nasceu?",
              "failIf": "no",
              "note": "A aquisição parental ao abrigo do Article 6 abrange os filhos nascidos de pelo menos um progenitor cidadão do Kosovo (Article 6(1)) e os filhos com direito a registo quando um progenitor detinha o estatuto de residente permanente adquirido por origem (Article 6(2)). Sem esse progenitor, o fundamento de descendência restante no guia é a naturalização da diáspora ao abrigo do Article 15 ou o Article 31, e não o registo ao abrigo do Article 6."
            },
            {
              "id": "under-18",
              "text": "Tem menos de 18 anos, ou menos de 23 anos e ficaria de outro modo apátrida?",
              "showIf": {
                "q": "parent-kosovar",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "O registo normal ao abrigo do Article 6 aplica-se enquanto a pessoa ainda é uma criança com menos de 18 anos, com um alargamento até aos 23 anos exclusivamente quando a pessoa ficaria de outro modo apátrida. O registo de nascimento no estrangeiro ao abrigo do Article 6 fecha nesse limite; os adultos e os descendentes que não foram registados por filiação durante a infância podem, em vez disso, ser elegíveis para a naturalização da diáspora ao abrigo do Article 15: um escritório tem de verificar qual dos fundamentos se adequa."
            },
            {
              "id": "consents",
              "text": "Quando um dos progenitores é nacional estrangeiro, ambos os progenitores conseguem consentir por escrito e, se tiver entre 14 e 18 anos, consegue também dar o seu próprio consentimento pessoal por escrito?",
              "showIf": {
                "q": "parent-kosovar",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Quando um filho nasce fora do Kosovo, filho de um progenitor kosovar e de um progenitor estrangeiro, o Article 6(3) impõe salvaguardas estritas de consentimento: ambos os progenitores têm de consentir por escrito, e qualquer filho com idade entre 14 e 18 anos tem também de apresentar o consentimento pessoal por escrito. Uma apresentação unilateral por um dos progenitores fica travada. Os registos ao abrigo do Article 6 exigem também a prova da cidadania do Kosovo do progenitor ou da residência permanente baseada na origem à data do nascimento do filho e a certidão de nascimento estrangeira apostilada ou legalizada, com tradução."
            }
          ]
        },
        {
          "id": "article-15",
          "name": "Naturalização da diáspora (Article 15)",
          "source": "Guia de Kosovo, «Descendência: registo de nascimento ao abrigo do Artigo 6 e naturalização da diáspora ao abrigo do Artigo 15»",
          "summary": "Naturalização da diáspora ao abrigo do Article 15 da Law No. 10/L-023 para emigrantes nascidos no Kosovo e os seus descendentes diretos que vivem legalmente no estrangeiro, isentos dos requisitos normais de residência permanente no país do Article 10, mas com a exigência de relações familiares ou económicas contínuas e documentadas com o Kosovo.",
          "openWhy": "O Article 15 da Law No. 10/L-023, lido com a definição legal de diáspora do Article 1(1.9), permite a uma pessoa que mantém domicílio ou residência legal fora do Kosovo, e que prova o nascimento pessoal no Kosovo ou a descendência direta de uma pessoa nascida no Kosovo, combinados com relações familiares ou económicas contínuas com o Kosovo, naturalizar-se sem os requisitos normais de residência permanente no país do Article 10. O Article 4 permite a cidadania múltipla plena. Note-se o limite prático que o guia assinala: o Kosovo não é diplomaticamente reconhecido pela Sérvia, pela Rússia, pela China e por vários outros Estados, incluindo cinco Estados-Membros da União Europeia, e os países que não o reconhecem não aceitam um passaporte do Kosovo para a entrada na fronteira.",
          "questions": [
            {
              "id": "born-or-descendant",
              "text": "Nasceu no Kosovo, ou é descendente direto de uma pessoa nascida no Kosovo?",
              "failIf": "no",
              "note": "A definição de diáspora do Article 1(1.9) exige a prova do nascimento pessoal no Kosovo ou da descendência direta de uma pessoa nascida no Kosovo. Sem um deles, o guia não identifica nenhuma via da diáspora."
            },
            {
              "id": "lawful-abroad-and-ties",
              "text": "Mantém domicílio ou residência legal fora do Kosovo e consegue documentar relações familiares ou económicas contínuas com o Kosovo?",
              "failIf": "no",
              "note": "O Article 1(1.9) e o Article 15 exigem mais do que a certidão de nascimento no Kosovo de um antepassado: os requerentes da diáspora têm de fundamentar o domicílio legal no estrangeiro juntamente com laços familiares ou económicos contínuos e verificáveis com o Kosovo, a par de registos de antecedentes limpos. Requerer sem documentar relações familiares ou económicas ativas é um dos modos de insucesso indicados no guia."
            },
            {
              "id": "records",
              "text": "Consegue documentar a pretensão com a prova do registo civil do nascimento no Kosovo, seu ou do seu antepassado direto, uma cadeia de linhagem ininterrupta, prova da sua residência legal no estrangeiro e registos criminais limpos?",
              "dependsIf": "no",
              "note": "As petições da diáspora ao abrigo do Article 15 exigem a prova do registo civil do nascimento no Kosovo do requerente ou do antepassado direto, uma cadeia de linhagem ininterrupta, prova da residência legal no estrangeiro, prova documental de laços familiares ou económicos ativos com o Kosovo e registos criminais limpos."
            }
          ]
        },
        {
          "id": "article-31",
          "name": "Antigos residentes permanentes da SFRY e descendentes (Article 31)",
          "source": "Guia de Kosovo, «Descendência: registo de nascimento ao abrigo do Artigo 6 e naturalização da diáspora ao abrigo do Artigo 15»",
          "summary": "O fundamento legal específico ao abrigo do Article 31 da Law No. 10/L-023 para pessoas que detinham residência permanente no Kosovo como antigos cidadãos da SFRY em 1 de janeiro de 1998, juntamente com os seus descendentes diretos.",
          "openWhy": "A Law No. 10/L-023 preserva um fundamento legal específico ao abrigo do Article 31 para pessoas que detinham residência permanente no Kosovo como antigos cidadãos da Socialist Federal Republic of Yugoslavia (SFRY) em 1 de janeiro de 1998, juntamente com os seus descendentes diretos. Os requerentes podem apresentar o pedido através das missões diplomáticas ou consulares do Kosovo no estrangeiro ou diretamente junto do Ministry of Internal Affairs and Civil Registration Agency no Kosovo, e o Article 4 permite a cidadania múltipla plena.",
          "questions": [
            {
              "id": "sfrj-1998-resident",
              "text": "O requerente, ou o seu antepassado direto, detinha residência permanente no Kosovo como cidadão da antiga SFRY em 1 de janeiro de 1998?",
              "failIf": "no",
              "note": "O Article 31 é um fundamento específico para pessoas que detinham residência permanente no Kosovo como antigos cidadãos da SFRY em 1 de janeiro de 1998 e para os seus descendentes diretos. Sem essa âncora de residência permanente de 1998, os fundamentos de descendência do guia são, em vez disso, o registo ao abrigo do Article 6 e a naturalização da diáspora ao abrigo do Article 15."
            },
            {
              "id": "records",
              "text": "Consegue documentar a residência permanente de 1998 e, numa pretensão de descendente, a linha direta ininterrupta a partir desse residente, com registos civis verificáveis?",
              "dependsIf": "no",
              "note": "Em todas as categorias de descendência do guia, a preparação documental centra-se em registos civis verificáveis que provem o estatuto elegível e cada elo geracional; quais os registos históricos que sobrevivem para uma pretensão de residência de 1998 é um facto que um escritório tem de verificar."
            }
          ]
        }
      ]
    },
    {
      "id": "kyrgyzstan",
      "name": "Quirguistão",
      "guide": "../kyrgyzstan.html",
      "routes": [
        {
          "id": "parental",
          "name": "Cidadania parental e naturalização simplificada (Articles 12 e 14(1))",
          "source": "Guia de Quirguistão, «Descendência: repatriamento étnico kairylman e nacionalidade parental»",
          "summary": "Cidadania quirguiz ao nascimento ao abrigo do Article 12 da Law No. 70 para um filho nascido de progenitores cidadãos quirguizes ou de um único progenitor cidadão quirguiz, independentemente do local de nascimento, e naturalização simplificada ao abrigo do Article 14(1) para nacionais estrangeiros adultos com pelo menos um progenitor cidadão quirguiz, com o período de residência reduzido para um ano.",
          "openWhy": "Ao abrigo do Article 12 da Law No. 70, de 21 de maio de 2007, um filho nascido de progenitores cidadãos quirguizes ou de um único progenitor cidadão quirguiz adquire a cidadania quirguiz ao nascimento, independentemente do local de nascimento ou de outra nacionalidade, exceto quando o filho detém a cidadania de um Estado que faz fronteira com o Quirguistão. Os nacionais estrangeiros adultos com 18 anos ou mais que tenham pelo menos um progenitor cidadão quirguiz são elegíveis para a naturalização simplificada ao abrigo do Article 14(1), que reduz o período de residência para um ano.",
          "questions": [
            {
              "id": "parent-kyrgyz",
              "text": "Tem pelo menos um progenitor que é cidadão quirguiz?",
              "failIf": "no",
              "note": "A descendência parental direta é regulada pelos Articles 12 e 14(1) da Law No. 70 e passa por um progenitor cidadão quirguiz. Sem um, a via de descendência restante no guia é o repatriamento de quirguizes étnicos ao abrigo do Article 14(2), que depende da origem étnica quirguiz documentada e não de um progenitor cidadão."
            },
            {
              "id": "border-state-bar",
              "text": "Detém a cidadania de um Estado que faz fronteira com o Quirguistão: Cazaquistão, Usbequistão, Tajiquistão ou China?",
              "failIf": "yes",
              "note": "Ao abrigo dos Articles 22(2)(1) e 26(2) da Law No. 70, a dupla cidadania com Estados fronteiriços (Cazaquistão, Usbequistão, Tajiquistão e China) é proibida e acarreta a perda automática da nacionalidade quirguiz, e a aquisição ao nascimento do Article 12 não se aplica quando o filho detém a cidadania de um Estado fronteiriço. Os cidadãos de Estados não fronteiriços podem, na prática, deter dupla nacionalidade, embora o Article 6(1) trate os cidadãos duplos apenas como cidadãos quirguizes dentro do Quirguistão."
            },
            {
              "id": "adult-one-year-residence",
              "text": "Se é um adulto (18 anos ou mais) que invoca o Article 14(1) em vez da cidadania ao nascimento ao abrigo do Article 12, consegue cumprir o período reduzido de residência de um ano no Quirguistão, com registo de residência?",
              "dependsIf": "no",
              "note": "A naturalização simplificada do Article 14(1) para filhos adultos de cidadãos quirguizes reduz o período de residência para um ano e exige a prova da cidadania quirguiz do progenitor, registos de nascimento e de identidade e o registo de residência."
            },
            {
              "id": "records",
              "text": "Consegue documentar a pretensão com a prova da cidadania quirguiz do seu progenitor e os seus próprios registos de nascimento e de identidade?",
              "dependsIf": "no",
              "note": "O Article 14(1) exige a prova da cidadania quirguiz do progenitor, registos de nascimento e de identidade e o registo de residência."
            }
          ]
        },
        {
          "id": "kairylman",
          "name": "Repatriamento de quirguizes étnicos (kairylman, Article 14(2))",
          "source": "Guia de Quirguistão, «Descendência: repatriamento étnico kairylman e nacionalidade parental»",
          "summary": "Admissão simplificada à cidadania ao abrigo do Article 14(2) da Law No. 70 para cidadãos estrangeiros e apátridas de origem étnica quirguiz documentada, através do estatuto temporário de retornado kairylman ao abrigo da Law No. 175: requisito de residência prévia zero e isenção de taxas estatais e consulares, com prova documental estrita da etnia e proibições de dupla cidadania com Estados fronteiriços.",
          "openWhy": "Para cidadãos estrangeiros e apátridas de origem étnica quirguiz, a Law No. 175, de 26 de novembro de 2007, estabelece o estatuto temporário de retornado kairylman (comprovado por um udostoverenie kairylmana, ou certificado kairylman), que confere identidade legal, garantias sociais e fundamento para o registo de residência no Quirguistão. Deter o estatuto de quirguiz étnico documentado abre, depois, a admissão simplificada à cidadania ao abrigo do Article 14(2) da Law No. 70, com requisito de residência prévia zero e isenção total de taxas estatais e consulares. Não figura na lei nenhum limite numérico fixo de gerações, desde que a cadeia civil documental confirme a origem étnica quirguiz.",
          "questions": [
            {
              "id": "ethnicity-documented",
              "text": "Consegue provar a origem étnica quirguiz com registos do registo civil, seus, dos seus progenitores ou de parentes próximos, de nascimento, casamento ou extratos civis, que registem explicitamente a nacionalidade étnica quirguiz?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "A prova da nacionalidade étnica quirguiz é estritamente documental ao abrigo do Presidential Decree No. 174 e dos regulamentos conexos: ter um apelido quirguiz ou falar quirguiz não basta, por si só, e um nome de família ou o quirguiz falado não podem substituir os registos do registo civil que indiquem a etnia. Quais os registos que existem no caso da sua família é um facto que um escritório tem de verificar."
            },
            {
              "id": "kairylman-certificate",
              "text": "Consegue obter o certificado temporário kairylman ao abrigo da Law No. 175 (emitido de forma independente a partir dos 18 anos; os menores de 18 anos são inscritos no certificado de um progenitor) como o seu documento de identidade e fundamento para o registo de residência no Quirguistão?",
              "dependsIf": "no",
              "note": "Os quirguizes étnicos que se reinstalam no Quirguistão precisam do certificado temporário kairylman como principal documento de identidade e fundamento legal para o registo de residência; tentar contornar o estatuto kairylman ao apresentar o pedido internamente trava o processamento administrativo."
            },
            {
              "id": "border-state-bar",
              "text": "Detém a cidadania de um Estado que faz fronteira com o Quirguistão: Cazaquistão, Usbequistão, Tajiquistão ou China?",
              "failIf": "yes",
              "note": "Os cidadãos dos quatro Estados fronteiriços estão impedidos de deter dupla cidadania ao abrigo do Article 22(2) e perdem a nacionalidade quirguiz ao abrigo do Article 26(2) se adquirirem a nacionalidade de um Estado fronteiriço. Os requerentes de Estados não fronteiriços enfrentam, em vez disso, uma particularidade diferente: o Article 14(2) estipula que os quirguizes étnicos são admitidos sem saída formal prévia da cidadania estrangeira, com base num pedido escrito que indique a renúncia à cidadania do outro Estado. Embora essa redação quirguiz do pedido escrito não faça, por si só, cessar a cidadania dos Estados Unidos ao abrigo da lei dos Estados Unidos, os requerentes devem compreender tanto esse texto legal como o Article 6(1), ao abrigo do qual as autoridades quirguizes reconhecem apenas a cidadania quirguiz dentro do país."
            },
            {
              "id": "records",
              "text": "Consegue documentar a apresentação com os registos de etnia do registo civil, um passaporte estrangeiro válido com tradução autenticada, o certificado kairylman e o consentimento escrito autenticado de qualquer menor com idade entre 14 e 18 anos incluído na apresentação?",
              "dependsIf": "no",
              "note": "Os requerentes apresentam registos do registo civil que registem explicitamente a nacionalidade étnica quirguiz, um passaporte estrangeiro válido com tradução autenticada, o certificado kairylman e o consentimento escrito autenticado de qualquer menor com idade entre 14 e 18 anos incluído no pedido de cidadania."
            }
          ]
        }
      ]
    },
    {
      "id": "latvia",
      "name": "Letônia",
      "guide": "../latvia.html",
      "routes": [
        {
          "id": "exile-descent",
          "name": "Registo de descendente de exilado (cidadãos anteriores a 1940)",
          "source": "Guia de Letônia, «Cidadania por descendência e registo de exílio anterior a 1940»",
          "summary": "Registo como exilado letão ou descendente de um exilado letão ao abrigo da Lei da Cidadania, para linhagens ligadas a cidadãos da República da Letônia em 17 de junho de 1940 que fugiram, foram deportados ou não puderam regressar entre 17 de junho de 1940 e 4 de maio de 1990: sem residência na Letônia, sem exames de língua ou da Constituição, e dupla cidadania sem restrições para esta categoria.",
          "openWhy": "Ao abrigo da Lei da Cidadania da Letônia, administrada pelo Gabinete de Cidadania e Assuntos de Migração (PMLP), os descendentes de exilados elegíveis podem registar a cidadania letã sem residir na Letônia e sem realizar os exames de língua letã ou da Constituição. De forma única no direito letão, os requerentes que comprovem o estatuto de descendente de exilado podem manter a dupla cidadania com qualquer país, mesmo que esse país não conste da lista geral permitida da Letônia (estados membros da UE, da EFTA e da NATO, mais a Austrália, o Brasil e a Nova Zelândia).",
          "questions": [
            {
              "id": "citizen-1940",
              "text": "O seu antepassado detinha a cidadania da República independente da Letônia em 17 de junho de 1940?",
              "failIf": "no",
              "note": "O registo de exilado depende da prova de que o antepassado detinha a cidadania da República da Letônia em 17 de junho de 1940, a data da ocupação soviética. As famílias cujos antepassados emigraram no final do século XIX ou no início do século XX, antes de a República da Letônia existir, não satisfazem o critério do exílio."
            },
            {
              "id": "flight-deportation",
              "text": "Esse antepassado fugiu dos regimes de ocupação soviético ou alemão, foi deportado ou ficou impossibilitado de regressar à Letônia entre 17 de junho de 1940 e 4 de maio de 1990?",
              "failIf": "no",
              "note": "A disposição relativa ao exílio exige ambos os elementos: a cidadania em 17 de junho de 1940 e a partida ou deportação devido à ocupação entre 17 de junho de 1940 e 4 de maio de 1990. Os antepassados que partiram voluntariamente depois de a independência ter sido restaurada em 1990 não satisfazem o critério do exílio."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com registos dos Arquivos Históricos do Estado da Letônia que confirmem a cidadania anterior a 17 de junho de 1940 (como passaportes do período entre guerras, folhas de recenseamento ou registos em livros de habitação), documentação histórica que mostre a fuga, a deportação ou o deslocamento durante a era da ocupação, e registos de nascimento e de casamento legalizados para cada geração, com traduções certificadas para letão?",
              "dependsIf": "no",
              "note": "O PMLP exige registos arquivísticos dos Arquivos Históricos do Estado da Letônia que confirmem a cidadania anterior a 17 de junho de 1940, documentação histórica que mostre a fuga, a deportação ou o deslocamento durante a era da ocupação (como registos de campos de pessoas deslocadas ou processos de imigração), registos de nascimento e de casamento legalizados para cada geração, e traduções certificadas para letão. Existe uma via de registo distinta para letões étnicos e lívios cujos antepassados viveram na Letônia em 1881 ou posteriormente, mas essa via tem as suas próprias condições de língua e de dupla cidadania e não confere a exceção de dupla cidadania sem restrições associada às linhagens de exílio da era da ocupação."
            }
          ]
        }
      ]
    },
    {
      "id": "lithuania",
      "name": "Lituânia",
      "guide": "lithuania.html",
      "routes": [
        {
          "id": "reinstatement",
          "name": "Restabelecimento da cidadania por descendência",
          "source": "Guia de Lituânia, «Restabelecimento da cidadania por descendência»",
          "summary": "Restabelecimento da cidadania lituana para filhos, netos e bisnetos de pessoas que a detinham antes de 15 de junho de 1940.",
          "openWhy": "Ao abrigo da Lei sobre a Cidadania, uma pessoa que detinha a cidadania da República da Lituânia antes de 15 de junho de 1940, e os seus filhos, netos e bisnetos, têm um direito por tempo indeterminado de restabelecer a cidadania lituana: sem residir na Lituânia e sem exame de língua lituana ou da Constituição.",
          "questions": [
            {
              "id": "pre-1940-citizen",
              "text": "O seu antepassado detinha a cidadania da República da Lituânia antes de 15 de junho de 1940?",
              "failIf": "no",
              "note": "Apenas a cidadania da República independente da Lituânia detida antes de 15 de junho de 1940 (a data da ocupação soviética) abre a via do restabelecimento. Um antepassado que só adquiriu a cidadania depois dessa data não satisfaz o limiar legal."
            },
            {
              "id": "within-three-generations",
              "text": "Encontra-se dentro de três gerações desse antepassado: é seu filho, neto ou bisneto?",
              "failIf": "no",
              "note": "O restabelecimento termina estritamente na terceira geração: os bisnetos são a última geração que pode requerer diretamente, e os descendentes da quarta geração não podem requerer."
            },
            {
              "id": "archival-proof",
              "text": "A cidadania do seu antepassado anterior a 1940 pode ser confirmada em registos arquivísticos lituanos, como um passaporte do período entre guerras, uma inscrição no recenseamento ou no registo da população, ou registos militares ou de serviço ao Estado?",
              "dependsIf": "no",
              "note": "Os pedidos dependem de documentação arquivística dos arquivos do Estado lituano que confirme a cidadania do antepassado anterior a 15 de junho de 1940, acompanhada de registos civis de estado civil legalizados que liguem cada geração até si."
            },
            {
              "id": "dual-exception",
              "text": "Se tenciona manter a sua cidadania atual: o seu antepassado foi deportado da Lituânia ocupada antes de 11 de março de 1990, ou partiu antes dessa data e fixou-se permanentemente fora da antiga União Soviética?",
              "dependsIf": "no",
              "note": "A Lituânia restringe constitucionalmente a dupla cidadania. Manter uma nacionalidade existente no restabelecimento só é permitido ao abrigo das exceções legais para pessoas deportadas da Lituânia ocupada antes de 11 de março de 1990, ou que partiram antes dessa data e se fixaram fora da antiga União Soviética (e os seus descendentes). Sem uma exceção, o restabelecimento exige geralmente a renúncia à nacionalidade anterior, e o referendo constitucional de 2024 não alterou esta situação."
            }
          ]
        }
      ]
    },
    {
      "id": "luxembourg",
      "name": "Luxemburgo",
      "guide": "luxembourg.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendência e a opção do Caso 1 do Artigo 23 (recuperação do Artigo 89 encerrada)",
          "source": "Guia de Luxemburgo, «Lei de 8 de março de 2017: opção do Caso 1 do Artigo 23 e Artigo 7»",
          "summary": "Nacionalidade luxemburguesa ao abrigo da Lei de 8 de março de 2017: descendência automática de um progenitor luxemburguês ao abrigo do Artigo 7, e a opção do Caso 1 do Artigo 23 para adultos cujo progenitor, progenitor adotivo ou avô ou avó seja ou tenha sido nacional luxemburguês. O amplamente divulgado programa de recuperação do Artigo 89 (um antepassado que detinha a nacionalidade luxemburguesa em 1 de janeiro de 1900) está permanentemente encerrado: o seu prazo final de declaração expirou em 31 de dezembro de 2025.",
          "openWhy": "Ao abrigo da Lei de 8 de março de 2017, o Artigo 7 reconhece a nacionalidade luxemburguesa automática por descendência para filhos de um progenitor luxemburguês, e o Caso 1 do Artigo 23 confere a um adulto cujo progenitor, progenitor adotivo ou avô ou avó seja ou tenha sido nacional luxemburguês, nos casos em que a nacionalidade não foi transmitida automaticamente, uma opção sem prazo de apresentação, sem o exame de língua Sproochentest, sem o curso de educação cívica Vivre ensemble e sem exigência de residência no Luxemburgo. Os requerentes têm de passar a verificação do registo criminal (honorabilidade) do Ministério da Justiça e assinar a declaração pessoalmente perante o oficial do registo civil no Luxemburgo. O Luxemburgo permite a dupla e a múltipla nacionalidade.",
          "questions": [
            {
              "id": "parent-luxembourgish",
              "text": "Pelo menos um dos seus progenitores era nacional luxemburguês quando nasceu?",
              "openIf": "yes",
              "note": "O Artigo 7 da Lei de 8 de março de 2017 reconhece a nacionalidade luxemburguesa automática por descendência para filhos nascidos de um progenitor luxemburguês, sem prazo de apresentação e com proteção integral da dupla cidadania. Se a nacionalidade lhe foi transmitida automaticamente, não é necessária a apresentação de uma opção."
            },
            {
              "id": "grandparent-luxembourgish",
              "text": "Pelo menos um dos seus avós, ou um progenitor adotivo, era nacional luxemburguês, num caso em que a nacionalidade não lhe foi transmitida automaticamente?",
              "showIf": {
                "q": "parent-luxembourgish",
                "is": "no"
              },
              "note": "O Caso 1 do Artigo 23 está aberto estritamente a um adulto cujo progenitor, progenitor adotivo ou avô ou avó seja ou tenha sido nacional luxemburguês, nos casos em que a nacionalidade não foi transmitida automaticamente. Não tem prazo de expiração, mas o seu alcance geracional termina no nível dos avós."
            },
            {
              "id": "adult-vetting-signing",
              "text": "Tem 18 anos ou mais, e consegue deslocar-se ao Luxemburgo para assinar a declaração de nacionalidade pessoalmente perante o oficial do registo civil (o oficial do registo civil da Cidade do Luxemburgo, se viver no estrangeiro), e apresentar certificados de registo criminal do seu país de origem e dos países de residência para a verificação do Ministério da Justiça?",
              "showIf": {
                "q": "grandparent-luxembourgish",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "O Caso 1 do Artigo 23 dispensa o exame de língua Sproochentest, o curso de educação cívica Vivre ensemble e qualquer residência no Luxemburgo: mas duas condições regem cada processo: a verificação da honorabilidade com base em certificados de registo criminal do país de origem e dos países de residência, e a comparência pessoal perante o oficial do registo civil no Luxemburgo para assinar a declaração. A assinatura por correio ou consular não está disponível, pelo que um caso que ainda não consiga cumprir estas condições depende de factos e de prazos que uma firma tem de verificar."
            },
            {
              "id": "great-grandparent-luxembourgish",
              "text": "Pelo menos um dos seus bisavós era nacional luxemburguês?",
              "showIf": {
                "q": "grandparent-luxembourgish",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sem um progenitor ou avô ou avó luxemburguês, e também sem um bisavô ou bisavó, o guia não identifica nenhuma via de linhagem subsistente. O programa de recuperação do Artigo 89, que outrora alcançava antepassados distantes, está permanentemente encerrado, e o Caso 1 do Artigo 23 termina na geração dos avós."
            },
            {
              "id": "intervening-established",
              "text": "A geração intermédia, o seu progenitor ou avô ou avó, já estabeleceu ela própria a nacionalidade luxemburguesa, ou poderia estabelecê-la primeiro (por exemplo, ao abrigo do Caso 1 do Artigo 23)?",
              "showIf": {
                "q": "great-grandparent-luxembourgish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "A elegibilidade ao abrigo do Caso 1 do Artigo 23 termina precisamente no nível dos avós: um bisavô ou bisavó luxemburguês, por si só, não pode fundamentar um pedido de um adulto, a menos que um progenitor ou avô ou avó intermédio já detenha, ou estabeleça primeiro, a nacionalidade luxemburguesa. A via que outrora alcançava um antepassado de 1 de janeiro de 1900, a recuperação do Artigo 89, está permanentemente encerrada: os certificados da Fase 1 terminaram em 31 de dezembro de 2018, o prazo final de declaração da Fase 2 expirou em 31 de dezembro de 2025, e a Cidade do Luxemburgo confirma que nenhum pedido ao abrigo do Artigo 89 é considerado a partir de 1 de janeiro de 2026, sem prorrogação legal."
            },
            {
              "id": "records",
              "text": "Consegue documentar a linhagem com registos civis de cada geração, mais certificados de registo criminal do seu país de origem e dos países de residência?",
              "showIf": {
                "q": "intervening-established",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os processos do Caso 1 do Artigo 23 assentam em registos civis que comprovam o estatuto de cada geração e em certificados de registo criminal estrangeiros do país de origem e dos países de residência, examinados pelo Ministério da Justiça ao abrigo da condição de honorabilidade."
            }
          ]
        }
      ]
    },
    {
      "id": "malta",
      "name": "Malta",
      "guide": "../malta.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e registo (Artigo 5(3))",
          "source": "Guia de Malta, «Cidadania por descendência e registo»",
          "summary": "Cidadania maltesa por descendência ao abrigo da Lei da Cidadania Maltesa (Capítulo 188): descendência direta para filhos nascidos no estrangeiro de um progenitor nascido em Malta, e registo ao abrigo do Artigo 5(3) para gerações posteriores que comprovem duas gerações consecutivas nascidas em Malta, sendo exigido que os progenitores intermédios vivos se registem até 1 de agosto de 2028 para manter a cadeia viva.",
          "openWhy": "Ao abrigo da Lei da Cidadania Maltesa (Capítulo 188), administrada pela Aġenzija Komunità Malta, os filhos nascidos fora de Malta de um progenitor nascido em Malta são elegíveis para a cidadania maltesa ao abrigo das regras de descendência direta, e a segunda geração e as gerações subsequentes nascidas no estrangeiro podem registar-se ao abrigo do Artigo 5(3) com base em duas gerações de nascimento em Malta: não é exigida residência em Malta nem exame de língua maltesa, e Malta permite a dupla cidadania. Malta não tem nenhuma via de cidadania por investimento: em 29 de abril de 2025, o Tribunal de Justiça da União Europeia anulou o regime de cidadania por investimento de Malta no Processo C-181/23, e não é oferecida nenhuma via sucessora de cidadania por investimento ou por mérito.",
          "questions": [
            {
              "id": "parent-born-in-malta",
              "text": "Nasceu fora de Malta, filho de um progenitor que nasceu em Malta?",
              "note": "Os filhos nascidos fora de Malta de um progenitor nascido em Malta são elegíveis para a cidadania maltesa ao abrigo das regras de descendência direta. As gerações posteriores nascidas no estrangeiro recorrem, em vez disso, ao registo ao abrigo do Artigo 5(3)."
            },
            {
              "id": "two-generation-foundation",
              "text": "Descende em linha direta de um ascendente nascido em Malta cujo próprio progenitor também nasceu em Malta (por exemplo, um avô ou avó nascido em Malta cujo pai ou mãe também nasceu em Malta)?",
              "showIf": {
                "q": "parent-born-in-malta",
                "is": "no"
              },
              "failIf": "no",
              "note": "O Artigo 5(3) exige uma base estrita de duas gerações de nascimento em Malta: um ascendente nascido em Malta, filho de um progenitor que também nasceu em Malta. Mostrar apenas um único avô ou avó nascido em Malta cujos próprios progenitores nasceram fora de Malta não satisfaz o critério legal."
            },
            {
              "id": "living-parent-registration",
              "text": "Nos casos em que um progenitor da sua linha direta está vivo, esse progenitor registou-se como cidadão maltês, ou irá fazê-lo antes de 1 de agosto de 2028, para manter a cadeia de descendência viva para si?",
              "showIf": {
                "q": "two-generation-foundation",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "O estatuto do progenitor intermédio é estritamente controlado: nos casos em que um progenitor relevante da linha direta está vivo, esse progenitor tem ele próprio de se registar como cidadão maltês para manter a cadeia de descendência viva para os seus filhos, e, na sequência da Lei XXI de 2025, 1 de agosto de 2028 serve como prazo imperativo para os progenitores vivos da linhagem preservarem a continuidade para as gerações mais novas. O facto de um progenitor relevante vivo não adquirir a cidadania maltesa antes desse prazo quebra o elo de descendência para os descendentes."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos de nascimento e de casamento do Registo Público de Malta que confirmem as gerações nascidas em Malta, certidões civis estrangeiras de nascimento e de casamento apostiladas que liguem cada geração intermédia, e prova do registo maltês de qualquer progenitor vivo?",
              "dependsIf": "no",
              "note": "Os processos documentais assentam em extratos de nascimento e de casamento do Registo Público de Malta que confirmem ambas as gerações consecutivas nascidas em Malta, certidões civis estrangeiras de nascimento e de casamento apostiladas que liguem cada geração intermédia, prova do registo maltês de qualquer progenitor vivo, e documentação de identidade."
            }
          ]
        }
      ]
    },
    {
      "id": "mexico",
      "name": "México",
      "guide": "mexico.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por nascimento no estrangeiro (descendência)",
          "source": "Guia de México, «Nacionalidade mexicana por nascimento no estrangeiro (descendência)»",
          "summary": "Nacionalidade mexicana por nascimento para pessoas nascidas no estrangeiro, filhas de mãe ou pai mexicano, ao abrigo do Artigo 30 da Constituição, na redação reformada em 18 de maio de 2021.",
          "openWhy": "Desde a reforma de 18 de maio de 2021 do Artigo 30 da Constituição Mexicana, qualquer pessoa nascida no estrangeiro, filha de mãe ou pai mexicano, é nacional mexicano por nascimento, mesmo que esse progenitor também tenha nascido no estrangeiro, desde que o registo de cada geração seja concluído por ordem. O Artigo 37(A) protege os mexicanos por nascimento contra a perda da nacionalidade quando detêm outro passaporte.",
          "questions": [
            {
              "id": "parent-national",
              "text": "Pelo menos um dos seus progenitores detém (ou deteve) a nacionalidade mexicana?",
              "openIf": "yes",
              "note": "Uma pessoa nascida fora do México, filha de mãe ou pai mexicano, é nacional mexicano por nascimento ao abrigo do Artigo 30. Desde a reforma de 2021, o progenitor já não precisa de ter nascido no México."
            },
            {
              "id": "mexican-ancestor",
              "text": "Tem um avô ou avó nascido no México, ou outro antepassado mexicano, na sua linha direta?",
              "showIf": {
                "q": "parent-national",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para além da primeira geração nascida no estrangeiro, a nacionalidade mexicana continua a transmitir-se, mas apenas através de um registo sequencial a partir do antepassado mexicano da linhagem."
            },
            {
              "id": "parent-registered",
              "text": "O progenitor entre si e esse antepassado já documentou e registou a sua própria nacionalidade mexicana, por exemplo, detendo uma certidão de nascimento mexicana (acta de nacimiento) ou um registo de nacionalidade reconhecido?",
              "showIf": {
                "q": "mexican-ancestor",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Um neto não pode saltar um progenitor nascido no estrangeiro e não registado. Esse progenitor tem primeiro de registar o seu próprio registo de nascimento mexicano; só então o pedido do filho pode ser registado. Trata-se de uma exigência de sequência, não de um impedimento: mas o registo do progenitor tem de acontecer primeiro."
            },
            {
              "id": "records",
              "text": "Consegue apresentar prova certificada da nacionalidade mexicana do progenitor (uma certidão de nascimento mexicana, um certificado de nacionalidade ou um passaporte mexicano válido) e o seu próprio registo de nascimento apostilado ou legalizado que mostre a filiação?",
              "dependsIf": "no",
              "note": "Os processos consulares e do registo civil assentam em prova certificada da nacionalidade mexicana do progenitor e no registo de nascimento estrangeiro apostilado ou legalizado do requerente que mostre a filiação, com identificação fotográfica válida das partes."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalização por casamento com um cidadão mexicano",
          "source": "Guia de México, «Naturalização por casamento com um cidadão mexicano»",
          "summary": "Uma via abreviada de naturalização da SRE para cônjuges estrangeiros de cidadãos mexicanos: dois anos contínuos de residência legal no México enquanto casado, em vez dos cinco anos normais.",
          "openWhy": "Os cônjuges estrangeiros de cidadãos mexicanos podem requerer ao Ministério dos Negócios Estrangeiros (Secretaría de Relaciones Exteriores, SRE) uma carta de naturalização ao abrigo de uma via de residência abreviada: em vez de cinco anos ao abrigo da naturalização normal, um requerente casado tem de documentar dois anos contínuos de residência física legal dentro do México, imediatamente anteriores à data de apresentação, enquanto casado com o cônjuge mexicano, com um cartão de residente temporário ou permanente emitido pelo Instituto Nacional de Migração (INM). Os requerentes têm também de ser legalmente adultos, demonstrar capacidade na língua espanhola e passar nos exames da SRE sobre história e cultura mexicanas (sujeitos a isenções legais), e comprovar uma vida conjugal contínua no México.",
          "questions": [
            {
              "id": "residence-two-years",
              "text": "Viveu legal e continuamente dentro do México durante os dois anos imediatamente anteriores à apresentação, enquanto casado com o seu cônjuge mexicano, com um cartão de residente temporário ou permanente emitido pelo INM (não um cartão de residente temporário estudante)?",
              "failIf": "no",
              "note": "Um requerente casado tem de documentar dois anos contínuos de residência física legal dentro do México, imediatamente anteriores à data de apresentação, enquanto casado com o cônjuge mexicano. A residência elegível tem de ser detida com um cartão de residente temporário ou de residente permanente emitido pelo INM, com pelo menos seis meses de validade restante à data da apresentação; o tempo passado no México com um cartão de residente temporário estudante não conta para a naturalização."
            },
            {
              "id": "marriage-household",
              "text": "O seu casamento está documentado por uma certidão de casamento civil mexicana (ou uma certidão de casamento estrangeira apostilada, oficialmente transcrita para o registo civil mexicano pelo menos dois anos antes), e consegue mostrar uma vida conjugal contínua no México?",
              "failIf": "no",
              "note": "Os processos de naturalização por casamento assentam numa certidão de casamento civil mexicana (ou numa certidão de casamento estrangeira apostilada, oficialmente transcrita para o registo civil mexicano com data de pelo menos dois anos antes) e em declarações sob juramento que confirmem a coabitação conjugal, juntamente com cartões de residente do INM válidos que verifiquem a permanência de dois anos."
            },
            {
              "id": "exams-spanish",
              "text": "É legalmente adulto, consegue demonstrar capacidade na língua espanhola e passar nos exames da SRE sobre história e cultura mexicanas, a menos que lhe seja aplicável uma isenção legal?",
              "dependsIf": "no",
              "note": "Os requerentes têm de ser legalmente adultos, demonstrar capacidade na língua espanhola e passar nos exames da SRE sobre história e cultura mexicanas, sujeitos a isenções legais por idade ou outras isenções legais."
            },
            {
              "id": "records",
              "text": "Consegue apresentar os registos do processo: cartões de residente do INM válidos, uma certidão de nascimento estrangeira apostilada e oficialmente traduzida, e cópias completas do passaporte?",
              "dependsIf": "no",
              "note": "Os processos de naturalização por casamento assentam em cartões de residente do INM válidos que verifiquem a permanência de dois anos, uma certidão de nascimento estrangeira apostilada e oficialmente traduzida, cópias completas do passaporte, a documentação do casamento, declarações sob juramento que confirmem a coabitação conjugal, e aprovações nos exames."
            }
          ]
        }
      ]
    },
    {
      "id": "moldova",
      "name": "Moldávia",
      "guide": "../moldova.html",
      "routes": [
        {
          "id": "recognition",
          "name": "Cidadania por reconhecimento (Artigo 10, Lei n.º 253/2025)",
          "source": "Guia de Moldávia, «Cidadania por reconhecimento e linhagem territorial histórica»",
          "summary": "Reconhecimento (recunoaștere) da cidadania moldava ao abrigo do Artigo 10 da Lei n.º 253/2025 para adultos com um progenitor, avô ou avó, ou bisavô ou bisavó nascido no território da República da Moldávia, ou com raízes anteriores a 28 de junho de 1940 na Bessarábia, na Bucovina do Norte, na região de Hertsa ou na RASS da Moldávia: exigindo agora avaliações de língua romena e da Constituição e apresentação estritamente pessoal.",
          "openWhy": "O Artigo 10 da Lei n.º 253/2025 (em vigor desde 24 de dezembro de 2025) estrutura o reconhecimento para adultos com 18 anos ou mais em três fundamentos ancestrais: um progenitor, avô ou avó, ou bisavô ou bisavó nascido no território da República da Moldávia (limitado à geração dos bisavós); nascimento e domicílio, ou descendência de uma pessoa nascida e domiciliada, antes de 28 de junho de 1940 na Bessarábia, na Bucovina do Norte, na região de Hertsa ou na RASS da Moldávia, sem limite geracional fixo; e deportação ou fuga forçada como refugiado do território moldavo a partir de 28 de junho de 1940, incluindo descendentes. Não é exigida residência prévia na Moldávia, e a Moldávia permite a dupla e a múltipla nacionalidade. O antigo programa de Cidadania por Investimento da Moldávia foi permanentemente revogado em 2020 e não tem substituto ao abrigo da lei de 2025.",
          "questions": [
            {
              "id": "adult",
              "text": "Tem 18 anos ou mais?",
              "failIf": "no",
              "note": "O Artigo 10 estrutura o reconhecimento (recunoaștere) para adultos com 18 anos ou mais sem prova da cidadania moldava. Os fundamentos de reconhecimento abaixo são fundamentos para adultos; o guia não indica nenhuma via de reconhecimento paralela para menores."
            },
            {
              "id": "ground-modern",
              "text": "Tem pelo menos um progenitor, avô ou avó, ou bisavô ou bisavó nascido no território da República da Moldávia?",
              "anyOf": "ground",
              "note": "A via territorial moderna abrange adultos nascidos no estrangeiro com pelo menos um progenitor, avô ou avó, ou bisavô ou bisavó nascido no território da República da Moldávia, limitada estritamente à geração dos bisavós."
            },
            {
              "id": "ground-historical",
              "text": "Nasceu e teve domicílio, ou descende de um antepassado nascido e domiciliado, antes de 28 de junho de 1940 na Bessarábia, na Bucovina do Norte, na região de Hertsa ou na RASS da Moldávia?",
              "anyOf": "ground",
              "note": "Esta disposição histórica alcança mais longe através das fronteiras regionais e é formulada sem um limite geracional fixo: abrange pessoas nascidas e domiciliadas antes de 28 de junho de 1940 na Bessarábia, na Bucovina do Norte, na região de Hertsa ou na RASS da Moldávia, e os seus descendentes."
            },
            {
              "id": "ground-deportee",
              "text": "Foi, ou o seu antepassado foi, deportado ou forçado a fugir como refugiado do território moldavo a partir de 28 de junho de 1940?",
              "anyOf": "ground",
              "note": "Uma cláusula paralela abrange indivíduos deportados ou forçados a fugir como refugiados do território moldavo a partir de 28 de junho de 1940, juntamente com os seus descendentes."
            },
            {
              "id": "language-constitution",
              "text": "Consegue passar nas avaliações oficiais que comprovam o conhecimento da língua romena e das disposições da Constituição da República da Moldávia?",
              "dependsIf": "no",
              "note": "Os Artigos 10 e 15 da Lei n.º 253/2025 puseram fim ao antigo quadro de reconhecimento sem exames da Moldávia: os requerentes adultos de reconhecimento têm agora de comprovar o conhecimento da língua romena e da Constituição. As dispensas legais estão estritamente restringidas a deficiências graves ou acentuadas que impeçam a aprendizagem, a concessões por interesse do Estado, e a casos restritos de prevenção da apatridia."
            },
            {
              "id": "in-person",
              "text": "Consegue apresentar o pedido pessoalmente, num centro multifuncional da Agência de Serviços Públicos (ASP) na Moldávia ou numa embaixada ou consulado da Moldávia no estrangeiro, em vez de o fazer através de um advogado ou por procuração?",
              "dependsIf": "no",
              "note": "A comparência pessoal é inegociável ao abrigo da Lei n.º 253/2025: os centros multifuncionais da ASP dentro da Moldávia e as embaixadas ou consulados da Moldávia no estrangeiro rejeitam todas as apresentações por procuração ou por agentes terceiros. Contratar um procurador para apresentar por procuração é um dos modos de insucesso indicados no guia."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com registos de estado civil ininterruptos (incluindo segundas vias recentes em língua romena emitidas pelos registos civis moldavos, nos casos em que certidões da era soviética precisem de autenticação), certificados detalhados de antecedentes criminais da Moldávia e de cada país da sua cidadania ou residência, e documentos de identidade de cada cidadania que detém atualmente?",
              "dependsIf": "no",
              "note": "Os processos elegíveis assentam em registos de estado civil ininterruptos, exigindo frequentemente segundas vias recentes em língua romena emitidas pelos registos civis moldavos para autenticar certidões da era soviética, certificados detalhados de antecedentes criminais da Moldávia e de cada país de cidadania ou residência para pessoas com mais de 14 anos, e certificados oficiais de língua e da Constituição. A Lei n.º 253/2025 obriga os requerentes a divulgar e apresentar documentos de identidade de cada cidadania detida atualmente. O exame legal dura até um ano, prorrogável por até seis meses."
            }
          ],
          "anyGroups": {
            "ground": {
              "note": "O reconhecimento ao abrigo do Artigo 10 exige pelo menos um dos três fundamentos ancestrais: um progenitor, avô ou avó, ou bisavô ou bisavó nascido no território da República da Moldávia; nascimento e domicílio (ou descendência de uma pessoa nascida e domiciliada) antes de 28 de junho de 1940 na Bessarábia, na Bucovina do Norte, na região de Hertsa ou na RASS da Moldávia; ou deportação ou fuga forçada como refugiado do território moldavo a partir de 28 de junho de 1940, incluindo descendentes. Sem um desses fundamentos, o guia não identifica nenhuma via de reconhecimento."
            }
          }
        }
      ]
    },
    {
      "id": "montenegro",
      "name": "Montenegro",
      "guide": "../montenegro.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por origem e descendentes de emigrantes",
          "source": "Guia de Montenegro, «Cidadania por origem e descendentes de emigrantes»",
          "summary": "Cidadania por origem ao abrigo da Lei da Cidadania Montenegrina para filhos de um progenitor montenegrino, e admissão facilitada para emigrantes montenegrinos e os seus descendentes próximos dentro de graus de parentesco legais definidos: sujeita às restrições estritas de dupla cidadania do Montenegro. O regime de cidadania económica do Montenegro encerrou permanentemente em 31 de dezembro de 2022.",
          "openWhy": "Ao abrigo da Lei da Cidadania Montenegrina, os filhos nascidos de pelo menos um progenitor montenegrino adquirem a cidadania por origem (ius sanguinis), sujeitos a exigências legais de registo civil quando nascidos fora do Montenegro. Para famílias da diáspora para além do registo de nascimento por progenitor imediato, a Lei contém disposições de naturalização facilitada dirigidas a emigrantes montenegrinos e aos seus descendentes próximos dentro de graus de parentesco legais definidos: admissão facilitada, e não um direito automático por nascimento, exigindo laços ancestrais documentados com o Montenegro e registo criminal limpo.",
          "questions": [
            {
              "id": "parent-montenegrin",
              "text": "Pelo menos um dos seus progenitores era cidadão montenegrino?",
              "note": "Os filhos nascidos de pelo menos um progenitor montenegrino adquirem a cidadania por origem, sujeitos a exigências legais de registo civil quando nascidos fora do Montenegro. Nos casos em que um filho adquire a dupla cidadania automaticamente à nascença através de progenitores de nacionalidades mistas, esse estatuto por nascimento não desencadeia a perda automática ao abrigo do direito montenegrino."
            },
            {
              "id": "emigrant-ancestor",
              "text": "Tem um antepassado emigrante montenegrino, e encontra-se dentro dos graus de parentesco legais definidos para a admissão facilitada de descendentes de emigrantes prevista na Lei?",
              "showIf": {
                "q": "parent-montenegrin",
                "is": "no"
              },
              "failIf": "no",
              "note": "O Montenegro trata os pedidos de descendentes de emigrantes como naturalização facilitada sujeita a limites de parentesco, verificação documental nos livros municipais montenegrinos e escrutínio da dupla nacionalidade, e não como uma confirmação automática e ilimitada de descendência. Sem um progenitor montenegrino ou uma linhagem de emigrante elegível, o guia não identifica nenhuma via de descendência: e não existe nenhuma via de investimento, uma vez que o programa de cidadania económica encerrou permanentemente em 31 de dezembro de 2022."
            },
            {
              "id": "dual-position",
              "text": "Detém outra cidadania que tenciona manter?",
              "note": "O Montenegro proíbe geralmente a dupla cidadania fora de exceções restritas ou tratados bilaterais ratificados: ao abrigo do Artigo 8, os requerentes de naturalização ordinária têm de renunciar formalmente à sua cidadania estrangeira anterior, e ao abrigo do Artigo 24, um cidadão montenegrino adulto que adquira voluntariamente outra nacionalidade arrisca perder a cidadania montenegrina por força da lei, na ausência de um acordo bilateral aplicável ou de uma exceção legal. A análise da dupla cidadania tem de ser feita com cuidado antes da apresentação."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos de nascimento e de cidadania do registo civil montenegrino que confirmem o estatuto do seu progenitor ou antepassado emigrante, certidões civis estrangeiras de nascimento e de casamento apostiladas que tracem cada elo sem lacunas, traduções oficiais, e certificados de antecedentes criminais?",
              "dependsIf": "no",
              "note": "Os processos de descendência centram-se em extratos de nascimento e de cidadania do registo civil montenegrino que confirmem o estatuto do progenitor ou antepassado emigrante, certidões civis estrangeiras de nascimento e de casamento apostiladas que tracem cada elo sem lacunas, traduções oficiais, certificados de antecedentes criminais, e registos de identidade."
            }
          ]
        }
      ]
    },
    {
      "id": "morocco",
      "name": "Marrocos",
      "guide": "../morocco.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por origem através da filiação (Artigo 6)",
          "source": "Guia de Marrocos, «Nacionalidade por origem através da filiação (Artigo 6 do Código)»",
          "summary": "Nacionalidade marroquina por origem ao abrigo do Artigo 6 do Código da Nacionalidade para qualquer filho nascido em Marrocos ou no estrangeiro, filho de pai marroquino ou de mãe marroquina: com igualdade materna retroativa ao abrigo da Lei 62-06, embora os requerentes por linha materna nascidos antes de 2 de abril de 2007 precisem geralmente de um Certificat de nationalité marocaine formal antes da transcrição consular do nascimento.",
          "openWhy": "O Artigo 6 do Código da Nacionalidade Marroquina (Dahir n° 1-58-250, reformado pela Lei n° 62-06, em vigor desde 2 de abril de 2007) concede a nacionalidade marroquina por origem (nationalité d’origine par filiation) a qualquer filho de pai marroquino ou de mãe marroquina, independentemente do local de nascimento, e a Lei 62-06 igualou a transmissão materna e paterna com força retroativa para filhos nascidos antes da sua entrada em vigor. Marrocos permite a dupla cidadania: ao abrigo do Artigo 19(1°), adquirir voluntariamente uma nacionalidade estrangeira no estrangeiro não desencadeia a perda automática da cidadania marroquina. Marrocos não oferece nenhum programa de cidadania por investimento.",
          "questions": [
            {
              "id": "parent-moroccan",
              "text": "Pelo menos um dos seus progenitores era nacional marroquino?",
              "failIf": "no",
              "note": "A transmissão liga-se à geração do progenitor: o Artigo 6 confere a nacionalidade ao filho de pai ou mãe marroquino. Um neto nascido no estrangeiro não pode fazer valer um pedido autónomo diretamente a partir dos arquivos de um avô ou avó marroquino, a menos que o progenitor intermédio seja ou tenha sido marroquino e a linhagem parental esteja legalmente documentada através de registos civis."
            },
            {
              "id": "chain-documented",
              "text": "Se a sua ligação a Marrocos passa por um avô ou avó, a nacionalidade marroquina do progenitor intermédio está legalmente comprovada e documentada em registos civis? (Responda Sim se o seu progenitor for diretamente o nacional marroquino.)",
              "showIf": {
                "q": "parent-moroccan",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os netos não podem saltar uma geração não documentada: a nacionalidade marroquina do progenitor intermédio tem primeiro de ser legalmente comprovada e documentada."
            },
            {
              "id": "pre-2007-maternal",
              "text": "O seu pedido é através de uma mãe marroquina, e nasceu antes de 2 de abril de 2007?",
              "showIf": {
                "q": "parent-moroccan",
                "is": "yes"
              },
              "dependsIf": "yes",
              "note": "Embora a Lei n° 62-06 opere retroativamente, os requerentes nascidos antes de 2 de abril de 2007 que reclamam através de uma mãe marroquina geralmente não conseguem concluir de imediato a transcrição consular direta do nascimento: têm normalmente primeiro de obter um Certificat de nationalité marocaine formal através de um consulado marroquino ou de um Tribunal de Primeira Instância marroquino, antes de a transcrição do estado civil avançar. Os filhos nascidos depois de 2 de abril de 2007, filhos de um progenitor marroquino, podem ordinariamente iniciar a transcrição do nascimento diretamente através de um consulado marroquino."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma certidão de nascimento estrangeira de cópia integral (apostilada ou legalizada e vertida para árabe por um tradutor ajuramentado, quando exigido), uma certidão de nascimento marroquina de cópia integral e o cartão de identidade nacional marroquino (CNIE) do seu progenitor marroquino, e a certidão de casamento dos seus progenitores ou documentação formal de filiação legal?",
              "dependsIf": "no",
              "note": "Os processos documentais centram-se na certidão de nascimento estrangeira de cópia integral do requerente, na certidão de nascimento marroquina de cópia integral e no CNIE do progenitor marroquino, e na certidão de casamento dos progenitores (acte de mariage) ou na documentação formal de filiação legal. A transcrição consular e os certificados judiciais de nacionalidade dependem estreitamente de registos de filiação legalmente reconhecidos, juntamente com traduções árabes ajuramentadas e apostiladas de extratos civis estrangeiros; omitir a prova do casamento reconhecido ou da filiação legal é um dos modos de insucesso indicados no guia."
            }
          ]
        }
      ]
    },
    {
      "id": "netherlands",
      "name": "Países Baixos",
      "guide": "../netherlands.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendência, a opção neerlandesa latente e a regra dos 13 anos (Artigos 3, 6 e 15 da RWN)",
          "source": "Guia de Países Baixos, «Rijkswet op het Nederlanderschap: transmissão pelos progenitores, opção e conservação»",
          "summary": "Nacionalidade neerlandesa ao abrigo da Lei da Nacionalidade dos Países Baixos (RWN): transmissão automática de um progenitor que detinha a nacionalidade neerlandesa à data do nascimento do filho, ao abrigo do Artigo 3, sem via por avós ou por descendentes de emigrantes, a opção do procedimento do Artigo 6 para categorias restritas lideradas por requerentes neerlandeses latentes anteriores a 1985, e perda automática após 13 anos no estrangeiro para duplos nacionais adultos ao abrigo do Artigo 15(1)(c).",
          "openWhy": "Ao abrigo do Artigo 3 da RWN, um filho é neerlandês automaticamente à nascença se um progenitor detinha a nacionalidade neerlandesa nessa data, e o direito da nacionalidade neerlandesa não contém nenhuma via geral por avós ou por emigrantes de várias gerações. O procedimento de opção do Artigo 6 abrange categorias estritamente enumeradas, principalmente cidadãos neerlandeses latentes nascidos antes de 1 de janeiro de 1985, filhos de mãe neerlandesa e de pai não neerlandês, apresentado num consulado ou município neerlandês, sem exame de integração cívica e sem renúncia. Os duplos nacionais adultos que vivem fora do Reino dos Países Baixos e da UE têm de reiniciar o prazo de 13 anos do Artigo 15(1)(c) com um passaporte neerlandês, cartão de identidade ou Certificado de Posse da Nacionalidade Neerlandesa.",
          "questions": [
            {
              "id": "parent-dutch",
              "text": "Pelo menos um dos seus progenitores detinha a nacionalidade neerlandesa no dia em que nasceu? (Se nasceu antes de 1 de janeiro de 1985, filho de mãe neerlandesa e de pai não neerlandês, responda Não: a opção neerlandesa latente abaixo abrange esse caso.)",
              "note": "Ao abrigo do Artigo 3 da RWN, um filho adquire a cidadania neerlandesa automaticamente à nascença se pelo menos um progenitor detinha a nacionalidade neerlandesa nessa data (qualquer dos progenitores desde 1 de janeiro de 1985; apenas um pai neerlandês antes disso). O progenitor não pode ter perdido a nacionalidade neerlandesa antes do nascimento do filho: um progenitor que se naturalizou voluntariamente no estrangeiro, ou que perdeu silenciosamente a nacionalidade neerlandesa ao abrigo de um período de perda anterior, não a podia transmitir."
            },
            {
              "id": "clock-reset",
              "text": "Detém a nacionalidade neerlandesa juntamente com outra nacionalidade e vive fora do Reino dos Países Baixos e da União Europeia? Se assim for, reiniciou o prazo legal nos últimos 13 anos (10 anos para períodos terminados antes de 1 de abril de 2022), obtendo um passaporte neerlandês, um cartão de identidade neerlandês ou um Certificado de Posse da Nacionalidade Neerlandesa? Responda Sim se vive no Reino ou na UE, detém apenas a nacionalidade neerlandesa, ou tem menos de 18 anos.",
              "showIf": {
                "q": "parent-dutch",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo do Artigo 15(1)(c) da RWN, um duplo nacional neerlandês adulto que viva continuamente fora do Reino dos Países Baixos e da UE perde a cidadania neerlandesa automaticamente após 13 anos consecutivos (10 anos antes de 1 de abril de 2022) sem um passaporte neerlandês, cartão de identidade ou Certificado de Posse novo. A prorrogação de abril de 2022 para 13 anos não fez reviver perdas já concluídas, mas a mesma reforma criou uma via de recuperação por opção que aplica a avaliação de proporcionalidade da UE na sequência do acórdão Tjebbes do TJUE: se essa via alcança o seu caso é um facto que uma firma tem de verificar."
            },
            {
              "id": "latent-dutch",
              "text": "Nasceu antes de 1 de janeiro de 1985, filho de mãe neerlandesa e de pai não neerlandês?",
              "showIf": {
                "q": "parent-dutch",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Os cidadãos neerlandeses latentes (latente Nederlanders), pessoas nascidas antes de 1 de janeiro de 1985, filhas de mãe neerlandesa e de pai não neerlandês, que foram excluídas à nascença ao abrigo do direito anterior a 1985, podem declarar a cidadania neerlandesa através do procedimento de opção do Artigo 6(1)(i) num consulado neerlandês (Netherlands Worldwide) ou num município, sem exame de integração cívica e sem renunciar à sua cidadania existente."
            },
            {
              "id": "former-dutch-loss",
              "text": "O requerente, ou o seu progenitor, deteve outrora a cidadania neerlandesa e perdeu-a automaticamente ao abrigo da antiga regra dos 10 anos ou da atual regra dos 13 anos por viver no estrangeiro?",
              "showIf": {
                "q": "latent-dutch",
                "is": "no"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "Uma via de recuperação por opção, acrescentada em 1 de abril de 2022, dirige-se a antigos nacionais neerlandeses que perderam a cidadania automaticamente ao abrigo da regra dos 10 anos ou dos 13 anos, aplicando uma avaliação de proporcionalidade da UE na sequência do acórdão Tjebbes do TJUE. Como a avaliação pondera as consequências da perda caso a caso, a disponibilidade da recuperação depende de factos que uma firma tem de verificar: a prorrogação de 2022, por si só, não reverteu retroativamente perdas concluídas antes de 1 de abril de 2022."
            },
            {
              "id": "grandparent-dutch",
              "text": "Pelo menos um dos seus avós era cidadão neerlandês?",
              "showIf": {
                "q": "former-dutch-loss",
                "is": "no"
              },
              "failIf": "no",
              "note": "O direito neerlandês não contém nenhuma via geral por avós ou por emigrantes de várias gerações. Fora da transmissão automática à nascença a partir de um progenitor que era neerlandês à data do seu nascimento, a elegibilidade está confinada aos grupos de opção do Artigo 6 estritamente enumerados. Também sem um avô ou avó neerlandês, o guia não identifica nenhuma via."
            },
            {
              "id": "parent-held-at-birth",
              "text": "O seu progenitor, filho desse avô ou avó neerlandês, detinha a nacionalidade neerlandesa no dia em que nasceu?",
              "showIf": {
                "q": "grandparent-dutch",
                "is": "yes"
              },
              "failIf": "no",
              "note": "O Artigo 3 transmite a nacionalidade apenas a partir de um progenitor que a detinha à data do nascimento do filho. Um avô ou avó neerlandês cujo filho já tinha perdido a nacionalidade neerlandesa antes de o requerente nascer, ou que nunca a deteve, nada lhe transmite, e nenhuma disposição da RWN concede a cidadania automática através de um avô ou avó ou de um antepassado emigrante distante."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com registos civis de nascimento e de casamento de cada geração e prova do estatuto neerlandês do seu progenitor à data do seu nascimento?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os processos de descendência neerlandesa assentam na confirmação de que o progenitor detinha a nacionalidade neerlandesa à data do nascimento do filho e nunca a perdeu antes disso através de naturalização estrangeira voluntária ou de um período de perda legal anterior; o IND, os municípios neerlandeses e a Netherlands Worldwide administram os registos e as declarações envolvidos."
            }
          ]
        }
      ]
    },
    {
      "id": "new-zealand",
      "name": "Nova Zelândia",
      "guide": "../new-zealand.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Secção 7)",
          "source": "Guia de Nova Zelândia, «Cidadania por descendência ao abrigo da Secção 7 e registo»",
          "summary": "A cidadania neozelandesa por descendência ao abrigo da Secção 7 da Citizenship Act 1977 abrange exatamente uma geração nascida no estrangeiro: uma pessoa nascida fora da Nova Zelândia em ou após 1 de janeiro de 1978 é cidadã por descendência apenas se um dos pais era, à data do nascimento, cidadão por título distinto da descendência, e o estatuto tem de ser registado junto do Department of Internal Affairs antes de poder ser emitido um passaporte.",
          "openWhy": "A Secção 7(1) da Citizenship Act 1977 atribui a qualidade de cidadão por descendência a uma pessoa nascida fora da Nova Zelândia em ou após 1 de janeiro de 1978 quando a mãe ou o pai era, à data do nascimento, cidadão neozelandês por título distinto da descendência: nascido na Nova Zelândia ou titular de cidadania por concessão. O estatuto é registado junto do Department of Internal Affairs (taxa de NZ$278), e o registo é obrigatório antes de poder ser emitido um passaporte neozelandês. A Nova Zelândia não impõe qualquer restrição à dupla ou múltipla nacionalidade.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "Pelo menos um dos seus pais era cidadão neozelandês à data do seu nascimento?",
              "failIf": "no",
              "note": "A Secção 7 depende do estatuto do progenitor no momento do seu nascimento, e não existe uma via geral através dos avós: um avô ou avó nascido na Nova Zelândia não confere qualquer direito a um neto nascido no estrangeiro, salvo se o progenitor intermédio detinha, ele próprio, cidadania por título distinto da descendência. O processo é também diferente para as pessoas nascidas antes de 1 de janeiro de 1978, às quais o Citizenship Office indica que contactem diretamente esse serviço."
            },
            {
              "id": "parent-otherwise-than-descent",
              "text": "Esse progenitor era cidadão neozelandês por título distinto da descendência, ou seja, nasceu na Nova Zelândia ou é cidadão por concessão?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "note": "Um progenitor que nasceu na Nova Zelândia, ou que recebeu a cidadania por concessão, é cidadão por título distinto da descendência e transmite a cidadania por descendência a um filho nascido em qualquer parte do mundo. Um progenitor que é, ele próprio, apenas cidadão por descendência não transmite o estatuto à geração seguinte nascida no estrangeiro."
            },
            {
              "id": "stateless-exception",
              "text": "Se o seu progenitor era apenas cidadão por descendência: ficaria de outro modo apátrida, ou seja, não detém qualquer outra cidadania?",
              "showIf": {
                "q": "parent-otherwise-than-descent",
                "is": "no"
              },
              "failIf": "no",
              "note": "A Secção 7(1)(b) é a única exceção legal: um filho nascido no estrangeiro de um cidadão por descendência é cidadão por descendência se, de outro modo, fosse apátrida. A Secção 6(4) também considera que uma pessoa nascida no estrangeiro de um progenitor em serviço no estrangeiro nos serviços do Estado ou nas Forças Armadas (ou no serviço público de Niue, Tokelau ou das Ilhas Cook) é cidadã por título distinto da descendência: trata-se de um facto adicional que um escritório deve verificar antes de considerar a linha interrompida."
            },
            {
              "id": "registration",
              "text": "Registou a sua cidadania por descendência junto do Department of Internal Affairs, ou pode fazê-lo: Formulário DRG002 se tiver 16 anos ou mais, Formulário DRG001 para uma criança de 15 anos ou menos, mediante uma taxa de NZ$278?",
              "dependsIf": "no",
              "note": "O Department of Internal Affairs afirma a posição de forma clara: a pessoa não é oficialmente cidadã até ter efetuado o registo, e nenhum passaporte neozelandês pode ser emitido com base num pedido de descendência não registado. O registo é feito com documentos originais: a certidão de nascimento completa do requerente com os nomes dos pais, um passaporte atual ou documento de identificação com fotografia, e duas fotografias tipo passe, e o Citizenship Office aconselha a contar com pelo menos 8 semanas (40 dias úteis), acrescidas do tempo de entrega."
            }
          ]
        }
      ]
    },
    {
      "id": "nicaragua",
      "name": "Nicarágua",
      "guide": "../nicaragua.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por descendência (Artigo 16(2)): leia primeiro o aviso sobre a Ley No. 1268",
          "source": "Guia de Nicarágua, «Cidadania por descendência ao abrigo das restrições da Ley No. 1268»",
          "summary": "Nacionalidade nicaraguense por descendência (ius sanguinis) ao abrigo do Artigo 16(2) da Constituição para filhos de pai ou mãe nicaraguense, mas desde 16 de janeiro de 2026 a Ley No. 1268 dispõe que a nacionalidade nicaraguense se perde ao adquirir outra cidadania, e a aplicação e a retroatividade para os binacionais permanecem por esclarecer, o que torna qualquer pedido por descendência juridicamente sensível.",
          "openWhy": "A Constituição da Nicarágua reconhece historicamente a nacionalidade por descendência (ius sanguinis, ao abrigo do Artigo 16(2)) para filhos de pai ou mãe nicaraguense, e a filiação parental continua a definir a descendência nicaraguense por nascimento, e não uma ascendência multigeracional. O aviso determinante: com efeitos a partir de 16 de janeiro de 2026, a Ley No. 1268 (La Gaceta No. 9) alterou o Artigo 25, que passou a ler-se “La nacionalidad nicaragüense se perderá al momento de adquirir otra nacionalidad”, ou seja, a nacionalidade nicaraguense perde-se ao adquirir outra nacionalidade, e alterou o Artigo 23 de modo que a naturalização na Nicarágua exige a renúncia à nacionalidade anterior, exceto para os centro-americanos de origem residentes na Nicarágua. Ninguém deve apresentar ou formalizar um pedido de nacionalidade nicaraguense sem aconselhamento jurídico especializado prévio que avalie de que modo a Ley No. 1268 se aplica às suas circunstâncias.",
          "questions": [
            {
              "id": "parent-nicaraguan",
              "text": "Pelo menos um dos seus pais era nacional da Nicarágua?",
              "failIf": "no",
              "note": "No texto legal, a filiação parental define a descendência nicaraguense por nascimento ao abrigo do Artigo 16(2), e não uma ascendência multigeracional: o guia não indica qualquer via através dos avós. Sem um progenitor nicaraguense, o guia não identifica qualquer via por descendência."
            },
            {
              "id": "other-citizenship",
              "text": "Detém cidadania dos Estados Unidos ou qualquer outra cidadania estrangeira juntamente com a nacionalidade nicaraguense que pretende invocar ou registar?",
              "dependsIf": "yes",
              "note": "Desde 16 de janeiro de 2026, o Artigo 25 da Constituição dispõe que a nacionalidade nicaraguense se perde ao adquirir outra cidadania. Embora os líderes legislativos tenham afirmado que a alteração não se destinava a operar retroativamente, a aplicação efetiva e a retroatividade para os binacionais nascidos nos Estados Unidos e para os atuais titulares de dupla cidadania permanecem estritamente por esclarecer; segundo as orientações da Embaixada dos Estados Unidos na Nicarágua, a Nicarágua não tem autoridade para revogar a cidadania norte-americana, mas pode retirar ou recusar reconhecer a nacionalidade nicaraguense. Invocar ou registar a nacionalidade nicaraguense na qualidade de binacional acarreta uma exposição jurídica por resolver."
            },
            {
              "id": "legal-counsel",
              "text": "Obteve aconselhamento jurídico especializado e independente sobre o modo como a Ley No. 1268 se aplica às suas circunstâncias antes de apresentar ou formalizar qualquer registo de nacionalidade nicaraguense?",
              "dependsIf": "no",
              "note": "O aviso determinante do guia é que ninguém deve apresentar ou formalizar um pedido de nacionalidade nicaraguense sem aconselhamento jurídico especializado prévio que avalie de que modo a Ley No. 1268 se aplica às suas circunstâncias. Separadamente, os guias anteriores a 2026 que prometiam naturalização com dupla cidadania na Nicarágua estão juridicamente obsoletos: o Artigo 23 reformado exige a renúncia à nacionalidade anterior no momento da naturalização, sendo os centro-americanos de origem residentes na Nicarágua a única exceção."
            }
          ]
        }
      ]
    },
    {
      "id": "north-macedonia",
      "name": "Macedônia do Norte",
      "guide": "../north-macedonia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por origem e descendentes de emigrantes ao abrigo do Artigo 8",
          "source": "Guia de Macedônia do Norte, «Cidadania por origem e descendentes de emigrantes ao abrigo do Artigo 8»",
          "summary": "Cidadania da Macedônia do Norte por origem, a partir de um progenitor cidadão, ao abrigo da Lei da Cidadania, e naturalização facilitada ao abrigo do Artigo 8 para emigrantes da Macedônia do Norte e os seus descendentes em primeiro grau (os próprios filhos do emigrante), com isenção do período de residência, do exame de língua macedónia e da renúncia à nacionalidade estrangeira.",
          "openWhy": "Ao abrigo da Lei da Cidadania da República da Macedônia do Norte, uma criança adquire a cidadania por origem quando ambos os pais são cidadãos da Macedônia do Norte à data do nascimento, ou ao abrigo de regras legais definidas quando um dos pais é cidadão e a criança nasce na Macedônia do Norte ou é registada tempestivamente a partir do estrangeiro antes de expirarem os limites legais de idade. Separadamente, o Artigo 8 estabelece uma via de naturalização facilitada para um emigrante da Macedônia do Norte juntamente com os seus descendentes diretos, estritamente até ao primeiro grau: os requerentes ao abrigo do Artigo 8 ficam dispensados do período de residência contínua de vários anos dentro da Macedônia do Norte, do exame de língua macedónia e da renúncia à cidadania estrangeira que detêm.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "Pelo menos um dos seus pais era cidadão da Macedônia do Norte quando nasceu?",
              "note": "Uma criança adquire a cidadania da Macedônia do Norte por origem quando ambos os pais são cidadãos da Macedônia do Norte à data do nascimento, ou ao abrigo de regras legais definidas quando um dos pais é cidadão e a criança nasce na Macedônia do Norte ou é registada tempestivamente a partir do estrangeiro antes de expirarem os limites legais de idade. As alterações históricas de fronteiras ao longo das épocas otomana, do Reino da Jugoslávia e da RFSJ significam que um registo de nascimento de território situado dentro da atual Macedônia do Norte não prova automaticamente a cidadania republicana da Macedônia do Norte; os assentos nos registos oficiais de cidadania ou os registos arquivísticos de emigração são essenciais."
            },
            {
              "id": "emigrant-child",
              "text": "É emigrante da Macedônia do Norte, ou filho (descendente em primeiro grau) de um emigrante da Macedônia do Norte?",
              "showIf": {
                "q": "parent-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "O Artigo 8 limita estritamente a naturalização facilitada de descendentes de emigrantes ao primeiro grau (filhos de um emigrante). Netos e bisnetos não podem invocar diretamente o Artigo 8, salvo se uma linha de cidadania intermédia tiver sido legalmente mantida e documentada; um neto cujo progenitor nunca deteve nem registou a cidadania da Macedônia do Norte enfrenta uma rutura na elegibilidade. Fora da origem e do Artigo 8, o guia identifica apenas a naturalização normal por residência."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos do registo civil nacional de nascimento e de cidadania que comprovem o estatuto histórico e a emigração do progenitor ou do emigrante a partir da Macedônia do Norte, certidões estrangeiras apostiladas de nascimento e de casamento que o liguem diretamente ao progenitor ou ao emigrante, traduções macedónias certificadas e certificados de registo criminal sem averbações?",
              "dependsIf": "no",
              "note": "Os processos probatórios apresentados através do Ministério dos Assuntos Internos ou dos consulados dependem de extratos do registo civil nacional de nascimento e de cidadania que comprovem o estatuto histórico do progenitor e a emigração a partir da Macedônia do Norte, certidões estrangeiras apostiladas de nascimento e de casamento que liguem o filho diretamente ao emigrante, traduções macedónias certificadas, certificados de registo criminal sem averbações e documentos de identificação."
            }
          ]
        }
      ]
    },
    {
      "id": "norway",
      "name": "Noruega",
      "guide": "../norway.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e conservação aos 22 anos (Secções 4 e 24)",
          "source": "Guia de Noruega, «Descendência: a divisão parental da Secção 4 e o bibehold aos 22 anos da Secção 24»",
          "summary": "Cidadania norueguesa por descendência ao abrigo da Statsborgerloven: transmissão automática a partir de um progenitor norueguês ao abrigo da Secção 4 (com uma divisão matrimonial de 1 de setembro de 2006 para filhos de pais noruegueses), e perda automática aos 22 anos para os binacionais nascidos no estrangeiro que não cumpram nem os mínimos de residência nem uma decisão de conservação (bibehold) da UDI ao abrigo da Secção 24.",
          "openWhy": "Ao abrigo da Secção 4 da Statsborgerloven, uma criança nascida em ou após 1 de setembro de 2006 é norueguesa automaticamente à nascença sempre que qualquer um dos pais detinha a cidadania norueguesa, independentemente do casamento ou do local de nascimento; para nascimentos anteriores, a transmissão automática exigia uma mãe norueguesa ou um pai norueguês casado com a mãe. Os binacionais nascidos no estrangeiro mantêm a cidadania para além dos 22 anos apenas com dois anos de residência na Noruega, sete anos no conjunto da Noruega e de outros países nórdicos, ou uma decisão de conservação (bibehold) da UDI obtida antes de completarem 22 anos. A Noruega permite a dupla nacionalidade desde 1 de janeiro de 2020, data em que também foi aberto um regime de notificação para antigos cidadãos que perderam a nacionalidade por se naturalizarem noutro país antes de 2020.",
          "questions": [
            {
              "id": "parent-norwegian",
              "text": "Pelo menos um dos seus pais era cidadão norueguês quando nasceu?",
              "note": "A Secção 4 transmite a cidadania norueguesa apenas a partir de um progenitor; a lei norueguesa não prevê qualquer via através dos avós. O que importa é o estatuto do progenitor à data do seu nascimento e, para nascimentos anteriores a 1 de setembro de 2006, o estado civil dos pais."
            },
            {
              "id": "born-after-2006",
              "text": "Nasceu em ou após 1 de setembro de 2006?",
              "showIf": {
                "q": "parent-norwegian",
                "is": "yes"
              },
              "note": "1 de setembro de 2006 é a data divisória legal. Para nascimentos nessa data ou depois dela, qualquer progenitor norueguês transmite automaticamente, independentemente do estado civil ou do local de nascimento, incluindo os casos em que um pai norueguês faleceu antes do nascimento da criança. Os nascimentos anteriores seguem a regra anterior, sobre a qual se pergunta a seguir."
            },
            {
              "id": "pre-2006-transmission",
              "text": "Relativamente ao seu nascimento antes de 1 de setembro de 2006: a sua mãe era norueguesa, ou o seu pai norueguês era legalmente casado com a sua mãe à data do seu nascimento?",
              "showIf": {
                "q": "born-after-2006",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para nascimentos anteriores a 1 de setembro de 2006, a cidadania automática só se verificava se a mãe era norueguesa ou se um pai norueguês era legalmente casado com a mãe à data do nascimento. Um pai norueguês não casado não transmitia a nacionalidade automaticamente ao abrigo da lei anterior."
            },
            {
              "id": "retention-after-2006",
              "text": "Nasceu fora da Noruega e detém também outra cidadania? Se sim, evitou a perda automática aos 22 anos: pelo menos dois anos de residência na Noruega, ou pelo menos sete anos de residência na Noruega e noutros países nórdicos em conjunto, antes de completar 22 anos, ou uma decisão de conservação (bibehold) da UDI obtida antes de completar 22 anos? Responda Sim se nasceu na Noruega, se detém apenas a cidadania norueguesa, ou se ainda tem menos de 22 anos.",
              "showIf": {
                "q": "born-after-2006",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo da Secção 24, os binacionais nascidos fora da Noruega perdem a cidadania automaticamente no dia em que completam 22 anos, salvo se cumprirem os mínimos de dois anos de residência norueguesa ou de sete anos de residência nórdica, ou se tiverem obtido previamente uma decisão bibehold da UDI (a referência da UDI é de cerca de seis meses de estadas acumuladas na Noruega, ou laços fortes documentados). O n.º 3 da Secção 24 permite à UDI apreciar um pedido tardio apenas quando o requerente não é significativamente culpado pelo incumprimento do prazo: saber se o seu caso se enquadra nessa exceção, ou no regime de notificação posterior a 2020 para antigos cidadãos, é um facto que um escritório tem de verificar."
            },
            {
              "id": "retention-pre-2006",
              "text": "Nasceu fora da Noruega e detém também outra cidadania? Se sim, evitou a perda automática aos 22 anos: pelo menos dois anos de residência na Noruega, ou pelo menos sete anos de residência na Noruega e noutros países nórdicos em conjunto, antes de completar 22 anos, ou uma decisão de conservação (bibehold) da UDI obtida antes de completar 22 anos? Responda Sim se nasceu na Noruega, se detém apenas a cidadania norueguesa, ou se ainda tem menos de 22 anos.",
              "showIf": {
                "q": "pre-2006-transmission",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo da Secção 24, os binacionais nascidos fora da Noruega perdem a cidadania automaticamente no dia em que completam 22 anos, salvo se cumprirem os mínimos de dois anos de residência norueguesa ou de sete anos de residência nórdica, ou se tiverem obtido previamente uma decisão bibehold da UDI (a referência da UDI é de cerca de seis meses de estadas acumuladas na Noruega, ou laços fortes documentados). O n.º 3 da Secção 24 permite à UDI apreciar um pedido tardio apenas quando o requerente não é significativamente culpado pelo incumprimento do prazo: saber se o seu caso se enquadra nessa exceção, ou no regime de notificação posterior a 2020 para antigos cidadãos, é um facto que um escritório tem de verificar."
            },
            {
              "id": "former-citizen",
              "text": "Deteve pessoalmente a cidadania norueguesa no passado e perdeu-a por adquirir outra cidadania antes de 1 de janeiro de 2020?",
              "showIf": {
                "q": "parent-norwegian",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Quando a Noruega permitiu a dupla cidadania em 1 de janeiro de 2020, criou também um regime de notificação que permite aos antigos cidadãos noruegueses que perderam a nacionalidade ao abrigo da antiga regra da cidadania única, por se naturalizarem noutro país antes de 2020, recuperar o estatuto norueguês sem renunciar ao passaporte estrangeiro."
            },
            {
              "id": "grandparent-norwegian",
              "text": "Pelo menos um dos seus avós era cidadão norueguês?",
              "showIf": {
                "q": "former-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sem um progenitor norueguês e sem antiga cidadania norueguesa própria, um avô ou avó norueguês é a única ligação restante, e a Secção 4 não confere aos avós qualquer poder de transmissão próprio. Sem qualquer avô ou avó norueguês, o guia também não identifica qualquer via."
            },
            {
              "id": "parent-held-at-birth",
              "text": "O seu progenitor, filho desse avô ou avó norueguês, detinha a cidadania norueguesa quando nasceu (por exemplo, porque a manteve para além dos 22 anos ao abrigo da Secção 24)?",
              "showIf": {
                "q": "grandparent-norwegian",
                "is": "yes"
              },
              "failIf": "no",
              "note": "A Secção 4 depende da cidadania do progenitor à data do seu nascimento, e não da do avô ou da avó. Um avô ou avó norueguês cujo filho nunca deteve a cidadania norueguesa, ou que a perdeu aos 22 anos ao abrigo da Secção 24 antes de o requerente nascer, nada transmite a este, e o guia não identifica qualquer via direta através dos avós nem qualquer autorização para descendentes no caso da Noruega."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com assentos no Registo Nacional da População ou com registos históricos de passaportes noruegueses que estabeleçam o estatuto do seu progenitor à data do seu nascimento, a sua certidão de nascimento completa e, para um pedido paterno anterior a setembro de 2006, a certidão de casamento dos seus pais?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os registos de verificação noruegueses assentam em assentos no Registo Nacional da População ou em registos históricos de passaportes noruegueses que estabeleçam o estatuto do progenitor à data do nascimento, na certidão de nascimento completa do requerente e na certidão de casamento dos pais para qualquer pedido paterno anterior a 1 de setembro de 2006. Os pedidos de conservação centram-se em registos de viagens, registos de residência e documentação familiar."
            }
          ]
        }
      ]
    },
    {
      "id": "panama",
      "name": "Panamá",
      "guide": "../panama.html",
      "routes": [
        {
          "id": "residency",
          "name": "Vias de residência (Investidor Qualificado, Nações Amigas, Pensionado, Reflorestação)",
          "source": "Guia de Panamá, «Programas legais de residência do Panamá»",
          "summary": "Apenas residência panamenha: o Panamá vende residência, nunca um passaporte direto, e não mantém qualquer regime de cidadania por investimento. Quatro vias legais ao abrigo do Decreto-Lei n.º 3 de 2008: residência permanente de Investidor Qualificado (reformulada pelo Decreto Executivo n.º 17 de 8 de setembro de 2026), Nações Amigas, Pensionado e Investidor em Reflorestação.",
          "openWhy": "Os estrangeiros que se mudam para o Panamá escolhem entre vistos de residência legais administrados pelo Servicio Nacional de Migración e pelo MICI ao abrigo do Decreto-Lei n.º 3 de 2008. Deter residência panamenha não altera a nacionalidade anterior: a naturalização com base na residência situa-se estritamente fora destes vistos, ao abrigo do Título II, Artigo 10 da Constituição, e apenas após cinco anos consecutivos de residência permanente (ou três anos com cônjuge ou filho panamenho), sujeita a exames de língua espanhola e de educação cívica, história e geografia, acrescidos de uma declaração constitucional expressa de renúncia à nacionalidade anterior ao abrigo do Artigo 10(1).",
          "questions": [
            {
              "id": "track-qualified-investor",
              "text": "Consegue fazer uma afetação de Investidor Qualificado com capital de origem estrangeira e mantê-la durante cinco anos (com certificações anuais de conformidade do MICI): US$300,000 em imóveis novos, de primeira venda, comprados diretamente a um promotor; US$500,000 em imóveis de revenda; US$500,000 num depósito a prazo fixo de cinco anos num banco estatal (ou US$750,000 num banco privado licenciado); ou US$500,000 em valores mobiliários da Bolsa de Valores do Panamá através de uma sociedade corretora licenciada?",
              "anyOf": "track",
              "note": "A autorização de Residência Permanente de Investidor Qualificado (Inversionista Calificado), regulada pelo Decreto Executivo n.º 17 de 8 de setembro de 2026, concede residência permanente imediata, sem fase provisória, com recurso a capital de origem estrangeira, com um mandato de detenção de cinco anos apoiado por certificações anuais de conformidade do MICI."
            },
            {
              "id": "track-friendly-nations",
              "text": "É nacional de um dos 51 países designados como Nações Amigas e consegue comprovar laços económicos ou profissionais através de US$200,000 em imóveis panamenhos, um depósito a prazo fixo de três anos de US$200,000 num banco com licença geral, ou um contrato de trabalho panamenho registado acompanhado de uma autorização de trabalho?",
              "anyOf": "track",
              "note": "O Visto de Nações Amigas (Países Amigos, Decreto Executivo n.º 416 de 2012, com as alterações introduzidas, com a lista alargada a 51 países pelo Decreto n.º 16 de 2026, que acrescentou o Equador com efeitos a partir de 1 de setembro de 2026) emite primeiro uma autorização provisória de dois anos antes da conversão em residência permanente: já não concede residência permanente instantânea."
            },
            {
              "id": "track-pensionado",
              "text": "É reformado com uma pensão vitalícia garantida de pelo menos US$1,000 por mês (B/.1,000.00) proveniente de um governo estrangeiro, de um organismo internacional ou de uma entidade privada de pensões?",
              "anyOf": "track",
              "note": "O programa Pensionado (Jubilado y Pensionado, Lei 9 de 1987 e Artigo 200 da lei de migração) confere residência permanente direta a reformados que demonstrem uma pensão vitalícia garantida de pelo menos US$1,000 por mês proveniente de um governo estrangeiro, de um organismo internacional ou de uma entidade privada de pensões."
            },
            {
              "id": "track-reforestation",
              "text": "Consegue investir em plantações florestais certificadas pelo Ministério do Ambiente (MiAMBIENTE): B/.100,000 (US$100,000) para residência provisória de dois anos conducente ao estatuto permanente, ou B/.350,000 (US$350,000) para residência permanente imediata (acrescidos de B/.2,000 por dependente, comprovados por uma referência de um banco local)?",
              "anyOf": "track",
              "note": "A categoria de Investidor em Reflorestação (Inversionista Forestal, Decreto Executivo n.º 199 de 7 de maio de 2021) exige investimento em plantações florestais certificadas pelo MiAMBIENTE nos escalões indicados."
            },
            {
              "id": "qi-property-tier",
              "text": "Se está a usar imóveis para a autorização de Investidor Qualificado: trata-se de imóveis novos, de primeira venda, comprados diretamente a um promotor (mínimo de US$300,000) ou de imóveis de revenda / mercado secundário de US$500,000 ou mais? (Responda Sim se está, em alternativa, a usar o escalão de depósito bancário ou de valores mobiliários.)",
              "showIf": {
                "q": "track-qualified-investor",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Ao abrigo do Decreto Executivo n.º 17 de 8 de setembro de 2026, o mínimo imobiliário de US$300,000 aplica-se estritamente a unidades novas, de primeira venda, compradas diretamente a um promotor. Os compradores que adquirem imóveis do mercado secundário ou de revenda têm de cumprir o mínimo de US$500,000. Comprar imóveis de revenda por US$300,000 para efeitos do estatuto de Investidor Qualificado é um dos erros identificados no guia."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com certificados de registo criminal, certificados médicos, documentos apostilados relativos ao estado civil e as provas específicas de cada via (certificações do MICI, escrituras de propriedade, recibos de depósitos bancários a prazo, cartas de pensão certificadas, certificados do MiAMBIENTE ou contratos de trabalho registados)?",
              "dependsIf": "no",
              "note": "A documentação normal dos pedidos relativos a autorizações de residência panamenhas inclui certificados de registo criminal, certificados médicos, documentos apostilados relativos ao estado civil e provas específicas de cada via. Tratar a residência panamenha como cidadania é um erro identificado: nenhum visto panamenho confere cidadania direta."
            }
          ],
          "anyGroups": {
            "track": {
              "note": "A residência panamenha exige a qualificação ao abrigo de pelo menos uma via legal: Investidor Qualificado, Nações Amigas, Pensionado ou Investidor em Reflorestação. Sem uma delas, o guia não identifica qualquer via de residência, e nenhuma via confere cidadania."
            }
          }
        }
      ]
    },
    {
      "id": "paraguay",
      "name": "Paraguai",
      "guide": "../paraguay.html",
      "routes": [
        {
          "id": "descent-option",
          "name": "Nacionalidade por opção para filhos de paraguaios (Artigo 146(3))",
          "source": "Guia de Paraguai, «Cidadania por descendência: a opção de nacionalidade exige residência permanente»",
          "summary": "Nacionalidade paraguaia natural por opção ao abrigo do Artigo 146(3) da Constituição para filhos nascidos no estrangeiro de mãe ou pai paraguaio, disponível apenas após estabelecer residência permanente (radicación permanente) no Paraguai e declarar perante um tribunal paraguaio; os consulados no estrangeiro não podem concluir o pedido.",
          "openWhy": "O Artigo 146(3) da Constituição, executado pela Ley N° 582/95 e pela Ley N° 7052/2023, concede a nacionalidade paraguaia natural aos filhos nascidos no estrangeiro de mãe ou pai paraguaio estritamente na condição de estabelecerem residência permanente (radicación permanente) no Paraguai, após o que os adultos com 18 anos ou mais formalizam a nacionalidade natural por declaração judicial perante um Tribunal Cível e Comercial de Primeira Instância. Ao abrigo do Artigo 147 e da Ley N° 7052, os paraguaios naturais não podem ser privados da nacionalidade e mantêm-na após adquirirem outra cidadania; só a renúncia voluntária expressa perante o Supremo Tribunal a extingue.",
          "questions": [
            {
              "id": "parent-paraguayan",
              "text": "Pelo menos um dos seus pais era cidadão paraguaio?",
              "failIf": "no",
              "note": "O Artigo 146(3) vai de uma mãe ou pai paraguaio para os respetivos filhos nascidos no estrangeiro. Sem um progenitor paraguaio, o guia não identifica qualquer via por descendência; os outros residentes estrangeiros seguem a via de residência da Ley N° 6984/2022 ou a residência de investidor SUACE, nenhuma das quais constitui cidadania imediata."
            },
            {
              "id": "permanent-residence",
              "text": "Estabeleceu residência permanente (radicación permanente) no Paraguai?",
              "failIf": "no",
              "note": "O Paraguai afasta-se dos modelos consulares de descendência: a residência permanente dentro do Paraguai é obrigatória antes de a opção poder ser concluída, e os consulados no estrangeiro não podem concluir este pedido. Ao abrigo da Ley N° 6984/2022, os requerentes gerais detêm primeiro Residência Temporária (até dois anos) antes de transitarem para Residência Permanente; a residência de investidor SUACE (mínimo de USD 70,000 acrescido de cinco empregos formais diretos) dispensa a fase temporária para residência permanente direta, mas concede apenas residência, e não cidadania imediata."
            },
            {
              "id": "judicial-declaration",
              "text": "Tem 18 anos ou mais e consegue formalizar a nacionalidade por declaração judicial perante um Tribunal Cível e Comercial de Primeira Instância no Paraguai, ou, se uma declaração foi apresentada em seu nome, enquanto menor, por um representante legal, consegue ratificá-la em tribunal aos 18 anos?",
              "dependsIf": "no",
              "note": "Uma vez residentes permanentes no Paraguai, os adultos com 18 anos ou mais formalizam a nacionalidade natural por declaração judicial perante um Tribunal Cível e Comercial de Primeira Instância; as declarações apresentadas por um representante legal em nome de menores de 18 anos permanecem válidas até aos 18 anos e têm então de ser ratificadas em tribunal."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma certidão de nascimento estrangeira apostilada ou legalizada, traduzida para espanhol por um tradutor público paraguaio registado na CSJ, a certidão de nascimento paraguaia e o documento de identificação do seu progenitor paraguaio, e prova da sua residência permanente?",
              "dependsIf": "no",
              "note": "Os documentos exigidos incluem uma certidão de nascimento estrangeira apostilada ou legalizada, traduzida para espanhol por um tradutor público paraguaio registado na CSJ, a certidão de nascimento paraguaia e o documento de identificação do progenitor paraguaio, e prova de residência permanente."
            }
          ]
        }
      ]
    },
    {
      "id": "peru",
      "name": "Peru",
      "guide": "../peru.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por nascimento no estrangeiro (Artigo 52)",
          "source": "Guia de Peru, «Nacionalidade peruana por nascimento no estrangeiro (registo)»",
          "summary": "Nacionalidade peruana por nascimento ao abrigo do Artigo 52 da Constituição, com a redação dada pela Lei n.º 30738 em março de 2018, para pessoas nascidas no estrangeiro de mãe ou pai peruano por nascimento, registada num consulado peruano ou na RENIEC em qualquer idade, dentro do limite de linhagem de terceira geração, sem necessidade de residência prévia no Peru.",
          "openWhy": "Ao abrigo do Artigo 52 da Constituição, com a redação alterada, e da Lei da Nacionalidade n.º 26574, as pessoas nascidas fora do Peru de mãe ou pai peruano por nascimento adquirem a nacionalidade peruana por nascimento ao inscreverem o nascimento estrangeiro no registo civil designado. Desde que a Lei n.º 30738 (14 de março de 2018) eliminou a antiga cláusula relativa à menoridade, os filhos adultos podem registar-se mesmo depois de completarem 18 anos, e a inscrição consular do nascimento não impõe qualquer permanência mínima de residência dentro do Peru; o registo e a primeira cópia certificada são emitidos sem taxa através do consulado peruano com jurisdição.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "Pelo menos um dos seus pais era peruano por nascimento?",
              "failIf": "no",
              "note": "O progenitor qualificante tem de ser peruano por nascimento: os filhos de pais peruanos naturalizados e os menores adotados no estrangeiro seguem vias legais distintas, e não a inscrição ordinária do nascimento por via parental. Sem um progenitor peruano por nascimento, o guia não identifica qualquer via de registo por nascimento."
            },
            {
              "id": "third-generation",
              "text": "A sua linhagem mantém-se dentro da terceira geração a partir de um cidadão nascido no Peru, ou seja, é filho ou neto na linha de um antepassado nascido no Peru?",
              "showIf": {
                "q": "parent-by-birth",
                "is": "yes"
              },
              "failIf": "no",
              "note": "As orientações consulares peruanas aplicam um limite de linhagem de terceira geração a partir de um cidadão nascido no Peru, e as declarações sob juramento de registo de adultos confirmam que a linhagem não excede a terceira geração. Os pedidos para além desse limite ficam fora da inscrição consular por nascimento."
            },
            {
              "id": "records",
              "text": "Consegue concluir a inscrição, num consulado peruano no estrangeiro, ou através da RENIEC se reside agora no Peru, com uma certidão de nascimento estrangeira original com apostila ou legalização consular (com tradução para espanhol quando emitida noutra língua) e prova da nacionalidade por nascimento do seu progenitor, como um DNI peruano válido ou um extrato da certidão de nascimento peruana?",
              "dependsIf": "no",
              "note": "A filiação, por si só, não documenta a nacionalidade peruana: o Artigo 52 associa a nacionalidade por nascimento no estrangeiro ao facto de a pessoa estar inscrita no registo civil correspondente, e uma pessoa não registada não pode receber um DNI ou passaporte peruano até que a inscrição consular ou na RENIEC do nascimento esteja concluída. Os processos de registo assentam também numa declaração sob juramento de que o nascimento ainda não foi inscrito noutro local e, para requerentes adultos, numa declaração de linhagem que confirma o cumprimento do limite de terceira geração."
            }
          ]
        }
      ]
    },
    {
      "id": "philippines",
      "name": "Filipinas",
      "guide": "../philippines.html",
      "routes": [
        {
          "id": "ra-9225",
          "name": "Reaquisição da cidadania (Republic Act No. 9225)",
          "source": "Guia de Filipinas, «Reaquisição da cidadania ao abrigo da Republic Act No. 9225»",
          "summary": "Reaquisição da cidadania filipina por antigos cidadãos filipinos de nascimento que a perderam por se naturalizarem no estrangeiro, mediante a prestação do Oath of Allegiance.",
          "openWhy": "A Republic Act No. 9225 permite a um cidadão filipino de nascimento que perdeu a cidadania filipina por se naturalizar noutro país readquiri-la mediante a prestação do Oath of Allegiance legal, mantendo a cidadania estrangeira como binacional. Ao abrigo da Secção 4, os filhos não casados com menos de 18 anos podem adquirir cidadania derivada quando incluídos no pedido do progenitor.",
          "questions": [
            {
              "id": "natural-born",
              "text": "Era, pessoalmente, um cidadão de nascimento das Filipinas?",
              "failIf": "no",
              "note": "A RA 9225 aplica-se estritamente a pessoas que foram, elas próprias, cidadãos de nascimento das Filipinas. Não é uma via de ascendência utilizada pela primeira vez: uma pessoa que nunca foi cidadã filipina não pode utilizá-la com base num avô ou avó nascido nas Filipinas ou num parente afastado."
            },
            {
              "id": "lost-by-naturalization",
              "text": "Perdeu a cidadania filipina por se tornar cidadão naturalizado de outro país?",
              "dependsIf": "no",
              "note": "A RA 9225 trata da cidadania perdida através da naturalização estrangeira. Se nunca se naturalizou no estrangeiro, pode nunca ter perdido a cidadania filipina, uma questão diferente que um escritório ou consulado tem de confirmar antes de qualquer apresentação."
            },
            {
              "id": "records",
              "text": "Consegue documentar o seu anterior estatuto de cidadão de nascimento (por exemplo, uma certidão de nascimento da Philippine Statistics Authority ou um passaporte filipino anterior) e apresentar o seu certificado de naturalização estrangeira?",
              "dependsIf": "no",
              "note": "Os pedidos de reaquisição assentam em prova documental da anterior cidadania filipina de nascimento (como uma certidão de nascimento da PSA ou um passaporte filipino anterior), no certificado de naturalização estrangeira e no passaporte estrangeiro válido, e em certidões de casamento ou de alteração de nome quando os apelidos mudaram."
            }
          ]
        }
      ]
    },
    {
      "id": "poland",
      "name": "Polônia",
      "guide": "poland.html",
      "routes": [
        {
          "id": "descent",
          "name": "Confirmação da cidadania por descendência",
          "source": "Guia de Polônia, «Confirmação da cidadania polaca por descendência»",
          "summary": "Confirmação administrativa de que já detém a cidadania polaca por descendência, decidida por um governador provincial (voivode) ao abrigo da Lei de 2 de abril de 2009 sobre a Cidadania Polaca.",
          "openWhy": "A lei polaca não fixa qualquer limite geracional: netos, bisnetos e descendentes mais afastados podem ser confirmados como cidadãos desde que o antepassado qualificante detinha a cidadania polaca ao abrigo ou após a Lei da Cidadania de 20 de janeiro de 1920 e que todos os elos da cadeia se mantiveram juridicamente ininterruptos. A confirmação é o reconhecimento de um estatuto existente, e não uma nova concessão de nacionalidade.",
          "questions": [
            {
              "id": "ancestor-post-1920",
              "text": "O seu antepassado polaco detinha a cidadania polaca em ou após 31 de janeiro de 1920, ao abrigo ou após a Lei da Cidadania de 20 de janeiro de 1920?",
              "failIf": "no",
              "note": "A confirmação exige um antepassado que possuía a cidadania polaca em ou após 31 de janeiro de 1920, data em que entrou em vigor o primeiro diploma unitário sobre a nacionalidade da Segunda República Polaca. O nascimento dentro das fronteiras atuais da Polônia não estabelece, por si só, a cidadania: um antepassado que emigrou antes de 1920 e nunca adquiriu a cidadania ao abrigo das regras da Lei de 1920 geralmente não detinha nacionalidade polaca para transmitir."
            },
            {
              "id": "loss-events",
              "text": "O seu antepassado, ou qualquer progenitor na linha posterior a ele, perdeu a cidadania polaca antes de a geração seguinte nascer, por exemplo, por se naturalizar no estrangeiro antes de 19 de janeiro de 1951, ingressar em serviço militar estrangeiro ou aceitar um cargo público estrangeiro sem o consentimento do governo polaco?",
              "failIf": "yes",
              "note": "Ao abrigo do Artigo 11 da Lei de 1920, a aquisição voluntária de cidadania estrangeira, o ingresso em serviço militar estrangeiro ou a aceitação de um cargo público estrangeiro sem o consentimento do governo polaco desencadeavam a perda automática da nacionalidade polaca antes de 19 de janeiro de 1951, cortando a linha para todos os descendentes subsequentes. As exceções legais, nomeadamente a regra do recrutamento militar para homens em idade de incorporação, e as regras de transmissão matrimonial específicas por data para as mulheres, dependem das datas exatas de nascimento e de naturalização, e a naturalização no estrangeiro após 19 de janeiro de 1951 geralmente não causava perda automática ao abrigo da Lei de 1951."
            },
            {
              "id": "records",
              "text": "Consegue documentar todas as gerações com registos civis de nascimento e de casamento, acrescidos de registos arquivísticos polacos e processos de naturalização ou prova oficial de que não ocorreu qualquer naturalização?",
              "dependsIf": "no",
              "note": "Cabe ao requerente o ónus de reunir a prova: acervos arquivísticos do Estado polaco ou extratos dos registos municipais, certidões civis de nascimento e de casamento que liguem cada geração, e processos estrangeiros de naturalização ou certificações oficiais de não naturalização. Os documentos estrangeiros exigem apostila ou legalização consular e tradução para polaco por um tradutor ajuramentado inscrito no registo do Ministério da Justiça polaco."
            }
          ]
        }
      ]
    },
    {
      "id": "portugal",
      "name": "Portugal",
      "guide": "portugal.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por descendência (filhos e netos)",
          "source": "Guia de Portugal, «Nacionalidade por descendência»",
          "summary": "Nacionalidade portuguesa de origem para filhos de cidadãos portugueses e, condicionalmente, para netos que comprovem laços de efetiva ligação à comunidade portuguesa, incluindo conhecimento suficiente da língua portuguesa.",
          "openWhy": "Ao abrigo da Lei n.º 37/81, os filhos nascidos no estrangeiro de pai ou mãe português adquirem a nacionalidade portuguesa de origem logo que o seu nascimento seja registado no registo civil português, sem exame de língua e sem residência em Portugal. Os netos de um cidadão português originário que nunca perdeu a nacionalidade portuguesa podem também reclamar a nacionalidade de origem a partir do estrangeiro, desde que estabeleçam laços de efetiva ligação à comunidade portuguesa, demonstrados principalmente através do conhecimento suficiente da língua portuguesa, juntamente com certificados de registo criminal sem averbações.",
          "questions": [
            {
              "id": "parent-portuguese",
              "text": "Pelo menos um dos seus pais é cidadão português?",
              "openIf": "yes",
              "note": "Ao abrigo da Lei n.º 37/81, os filhos nascidos no estrangeiro de pai ou mãe português adquirem a nacionalidade portuguesa de origem logo que o seu nascimento seja registado no registo civil português ou declarado perante as autoridades do registo civil. Nenhum exame de língua ou residência em Portugal se aplica a um filho direto de um cidadão português."
            },
            {
              "id": "grandparent-portuguese",
              "text": "Pelo menos um dos seus avós é cidadão português originário?",
              "showIf": {
                "q": "parent-portuguese",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para além da geração dos netos não existe uma via de descendência no estrangeiro incondicional: ao abrigo da Lei Orgânica n.º 1/2026, os bisnetos não recebem uma via de descendência no estrangeiro incondicional, e a respetiva disposição legal depende de residência legal em Portugal e de critérios legais adicionais. A mesma lei revogou a antiga via de descendência sefardita."
            },
            {
              "id": "grandparent-kept",
              "text": "Esse avô ou avó manteve a nacionalidade portuguesa, ou seja, nunca a perdeu?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "failIf": "no",
              "note": "A categoria dos netos abrange os netos de um cidadão português originário que nunca perdeu a nacionalidade portuguesa, e o guia enumera a verificação de que o avô ou avó português nunca perdeu a nacionalidade entre os controlos de que depende um pedido de neto. Quando o progenitor intermédio (o filho do avô ou avó português) está vivo, registar primeiro esse progenitor simplifica frequentemente o pedido da geração seguinte, transformando-o num processo direto de pai para filho."
            },
            {
              "id": "language-ties",
              "text": "Consegue demonstrar laços de efetiva ligação à comunidade portuguesa, em particular conhecimento suficiente da língua portuguesa?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os pedidos de netos são condicionais e não automáticos: os requerentes têm de estabelecer laços de efetiva ligação à comunidade portuguesa (laços de efetiva ligação), demonstrados principalmente através do conhecimento suficiente da língua portuguesa. Apresentar o pedido sem prova da língua resulta em rejeição ou em suspensão prolongada."
            },
            {
              "id": "criminal-record",
              "text": "Consegue apresentar certificados de registo criminal sem averbações dos países onde viveu?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os processos dos netos centram-se nos assentos de nascimento completos do registo civil português (assentos de nascimento) relativos ao antepassado português, em certidões estrangeiras apostiladas de nascimento e de casamento que tracem uma filiação ininterrupta, em credenciais de língua portuguesa e em certificados de registo criminal dos países de residência."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Nacionalidade através do casamento ou da união de facto",
          "source": "Guia de Portugal, «Nacionalidade através do casamento ou da união de facto»",
          "summary": "Nacionalidade portuguesa por declaração após mais de três anos de casamento com um cidadão português, ou uma união de facto da mesma duração reconhecida judicialmente, sem necessidade de residência prévia em Portugal.",
          "openWhy": "O Artigo 3 da Lei da Nacionalidade Portuguesa permite a um cônjuge estrangeiro casado com um cidadão português há mais de três anos adquirir a nacionalidade portuguesa por declaração, sem necessidade de residir em Portugal antes de apresentar o pedido. A mesma duração de três anos aplica-se aos parceiros numa união estável não matrimonial (união de facto), que têm primeiro de obter uma sentença judicial portuguesa (sentença judicial) que reconheça formalmente a união estável antes de apresentarem a declaração. Os casamentos estrangeiros têm de ser transcritos no registo civil português, e todos os requerentes enfrentam controlos legais de oposição relativos aos laços de efetiva ligação à comunidade portuguesa e ao registo criminal.",
          "questions": [
            {
              "id": "married-three-years",
              "text": "Está casado com o seu cônjuge cidadão português, ou em união de facto estável com ele, há mais de três anos?",
              "failIf": "no",
              "note": "O Artigo 3 permite a um cônjuge estrangeiro casado com um cidadão português há mais de três anos adquirir a nacionalidade portuguesa por declaração. A mesma duração de três anos aplica-se aos parceiros numa união estável não matrimonial (união de facto)."
            },
            {
              "id": "union-recognised",
              "text": "A união está formalmente reconhecida para efeitos portugueses: o seu casamento transcrito no registo civil português ou, no caso de uma união de facto, uma sentença de um tribunal português (sentça judicial) que reconhece a união?",
              "dependsIf": "no",
              "note": "Os casamentos estrangeiros têm de ser transcritos no registo civil português para que as autoridades portuguesas disponham de um registo nacional da união. Os parceiros em união de facto não podem basear-se apenas em declarações estrangeiras de coabitação; têm primeiro de obter uma sentença judicial portuguesa (sentça judicial) que reconheça formalmente a união estável há mais de três anos antes de apresentarem a declaração de nacionalidade."
            },
            {
              "id": "ties",
              "text": "Consegue demonstrar laços de efetiva ligação à comunidade portuguesa suficientes para resistir aos controlos legais de oposição?",
              "dependsIf": "no",
              "note": "Todos os requerentes enfrentam controlos legais de oposição relativos aos laços de efetiva ligação à comunidade portuguesa e ao registo criminal. Os registos exigidos incluem documentação dos laços a Portugal juntamente com o assento de casamento transcrito ou a decisão judicial de reconhecimento e a prova da nacionalidade portuguesa do parceiro."
            },
            {
              "id": "criminal-record",
              "text": "Consegue apresentar certificados de registo criminal sem averbações?",
              "dependsIf": "no",
              "note": "Todos os requerentes enfrentam controlos legais de oposição relativos aos laços de efetiva ligação à comunidade portuguesa e ao registo criminal, e os processos incluem certificados de registo criminal sem averbações e certidões estrangeiras de nascimento."
            }
          ]
        }
      ]
    },
    {
      "id": "romania",
      "name": "Romênia",
      "guide": "romania.html",
      "routes": [
        {
          "id": "article-11",
          "name": "Restabelecimento da cidadania (Artigo 11)",
          "source": "Guia de Romênia, «Restabelecimento da cidadania por descendência (Artigo 11)»",
          "summary": "Restabelecimento da cidadania romena para antigos cidadãos que a perderam involuntariamente, principalmente devido às separações territoriais de 1940, e para os seus descendentes até ao terceiro grau, agora com um requisito de romeno de nível B1 para descendentes com 65 anos ou menos.",
          "openWhy": "O Artigo 11 da Lei n.º 21/1991 permite que indivíduos que detinham a cidadania romena e a perderam por razões que não lhes são imputáveis, ou cuja cidadania foi retirada contra a sua vontade, recuperem a cidadania romena juntamente com os seus descendentes até ao terceiro grau (filhos, netos e bisnetos). Os requerentes ao abrigo do Artigo 11 não são obrigados a mudar-se para a Romênia; o diploma permite expressamente manter a nacionalidade estrangeira e manter o domicílio permanente no estrangeiro.",
          "questions": [
            {
              "id": "within-third-degree",
              "text": "Encontra-se dentro de três graus do antigo cidadão romeno: é seu filho, neto ou bisneto?",
              "failIf": "no",
              "note": "O Artigo 11 estabelece um limite legal rígido no terceiro grau de descendência (filhos, netos e bisnetos). Os tetranetos não podem requerer diretamente ao abrigo do Artigo 11, a menos que um progenitor ou avô elegível restabeleça primeiro a cidadania para estabelecer um vínculo qualificador mais próximo."
            },
            {
              "id": "involuntary-loss",
              "text": "O seu antepassado perdeu a cidadania romena por razões que não foram culpa sua, por exemplo devido às alterações territoriais de 1940 que afetaram a Bessarábia, a Bucovina do Norte ou a região de Hertza, ou por lhe ter sido retirada contra a sua vontade?",
              "failIf": "no",
              "note": "O Artigo 11 não abrange todos os emigrantes da Romênia moderna: depende de provar que o antepassado detinha a cidadania romena e a perdeu por razões não imputáveis ou involuntárias, como as anexações territoriais de 1940. As famílias cujos antepassados renunciaram voluntariamente à cidadania ou emigraram fora do âmbito do Artigo 11 enfrentam as regras mais rigorosas do Artigo 10, que se estendem apenas até ao segundo grau (filhos e netos)."
            },
            {
              "id": "language-exempt",
              "text": "Tem mais de 65 anos, ou é o próprio antigo cidadão romeno?",
              "note": "Nos termos da Lei n.º 14/2025, apenas os indivíduos que foram eles próprios antigos cidadãos romenos que procuram o restabelecimento e os requerentes com mais de 65 anos estão isentos de provar proficiência em romeno de nível B1. Os descendentes com 65 anos ou menos devem apresentar um certificado B1 acreditado ou prova de pelo menos três anos de estudos do ensino secundário ou universitário em romeno."
            },
            {
              "id": "b1-language",
              "text": "Consegue provar romeno de nível B1: um certificado B1 acreditado, ou um histórico escolar que mostre pelo menos três anos de ensino secundário ou superior ministrado em romeno?",
              "showIf": {
                "q": "language-exempt",
                "is": "no"
              },
              "dependsIf": "no",
              "note": "A Lei n.º 14/2025 exige que os descendentes ao abrigo do Artigo 11 com menos de 65 anos provem proficiência na língua romena pelo menos no nível B1, através de um certificado de uma universidade romena acreditada, do Instituto da Língua Romena ou de institutos culturais romenos, ou de um histórico escolar que mostre pelo menos três anos de ensino secundário ou superior ministrado em romeno. Nos termos da Portaria de Urgência do Governo (OUG) n.º 16/2026, os processos transitórios podem apresentar a credencial B1 até 14 de março de 2027, após o que os processos incompletos enfrentam indeferimento."
            },
            {
              "id": "records",
              "text": "Consegue documentar a linha com certidões de nascimento, casamento e óbito apostiladas ou superlegalizadas para cada geração, além de prova arquivística da cidadania romena histórica e do território do antepassado?",
              "dependsIf": "no",
              "note": "As provas apresentadas à Autoridade Nacional para a Cidadania (ANC) ou aos postos consulares baseiam-se em certidões civis de nascimento, casamento e óbito apostiladas ou superlegalizadas que traçam uma linhagem ininterrupta até ao terceiro grau até ao antepassado anterior à perda, prova arquivística que confirma a cidadania romena histórica e o território do antepassado, certidões de registo criminal traduzidas (cazier judiciar) e declarações legais de lealdade."
            }
          ]
        }
      ]
    },
    {
      "id": "serbia",
      "name": "Sérvia",
      "guide": "serbia.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Admissão através do casamento (Artigo 17)",
          "source": "Guia de Sérvia, «Admissão através do casamento (Artigo 17)»",
          "summary": "Admissão à cidadania sérvia para o cônjuge estrangeiro de um cidadão sérvio ao abrigo do Artigo 17: pelo menos três anos de casamento, além de residência permanente aprovada (stalno nastanjenje) na Sérvia, com uma declaração escrita certificada de que o requerente considera a Sérvia o seu próprio Estado.",
          "openWhy": "Nos termos do Artigo 17 da Lei sobre a Cidadania da República da Sérvia, um cônjuge estrangeiro que cumpra duas condições cumulativas, pelo menos três anos de casamento com um cidadão sérvio e residência permanente aprovada (stalno nastanjenje) na Sérvia, pode ser admitido à cidadania sérvia mediante apresentação de uma declaração escrita certificada em que declara que considera a República da Sérvia o seu próprio Estado. Ao contrário da naturalização comum ao abrigo do Artigo 14, o Artigo 17 não exige que o cônjuge renuncie à sua cidadania estrangeira anterior.",
          "questions": [
            {
              "id": "married-three-years",
              "text": "Está casado com o seu cônjuge cidadão sérvio há pelo menos três anos?",
              "failIf": "no",
              "note": "O Artigo 17 exige pelo menos três anos de casamento com um cidadão sérvio como uma das suas duas condições cumulativas; o limiar do casamento e a condição de residência permanente devem ambos ser cumpridos antes de requerer."
            },
            {
              "id": "permanent-settlement",
              "text": "Detém residência permanente aprovada (stalno nastanjenje) na República da Sérvia?",
              "failIf": "no",
              "note": "O Artigo 17 exige rigorosamente residência permanente aprovada dentro da Sérvia, além dos três anos de casamento. Não abre uma via de admissão consular no estrangeiro: os cônjuges casados há três anos que vivem no estrangeiro não se qualificam até que a residência permanente na Sérvia seja aprovada."
            },
            {
              "id": "statement-records",
              "text": "Consegue apresentar a declaração escrita certificada em que declara que considera a República da Sérvia o seu próprio Estado, apoiada pela certidão de casamento reconhecida na Sérvia, prova da cidadania sérvia do seu cônjuge, a sua aprovação de residência permanente e documentos de identidade?",
              "dependsIf": "no",
              "note": "Uma vez satisfeitas ambas as condições do Artigo 17, a admissão depende dessa declaração certificada de lealdade e da documentação de apoio indicada no guia. O Artigo 17 isenta o cônjuge de renunciar à cidadania estrangeira anterior, ao contrário da naturalização comum ao abrigo do Artigo 14."
            }
          ]
        }
      ]
    },
    {
      "id": "slovakia",
      "name": "Eslováquia",
      "guide": "slovakia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Secção 7)",
          "source": "Guia de Eslováquia, «Cidadania por descendência até à terceira geração»",
          "summary": "Cidadania por descendência para filhos, netos e bisnetos de cidadãos checoslovacos nascidos no território da atual Eslováquia: sem exame de língua eslovaca, sem requisito de residência e sem renúncia à cidadania existente.",
          "openWhy": "As alterações à Lei n.º 40/1993 Coll., em vigor desde 1 de abril de 2022, criaram uma via direta de cidadania por descendência de três gerações que abrange filhos, netos e bisnetos de cidadãos checoslovacos nascidos no território da República Eslovaca, e as alterações de 2026 eliminaram o obstáculo anterior da autorização de residência preliminar para descendentes elegíveis. A via de ascendência não exige exame de língua eslovaca, investimento, nem renúncia à cidadania estrangeira existente.",
          "questions": [
            {
              "id": "within-three-generations",
              "text": "O antepassado em que se baseia é seu progenitor, avô ou bisavô?",
              "failIf": "no",
              "note": "A elegibilidade termina rigorosamente na terceira geração (bisnetos); os descendentes da quarta geração não podem apresentar o pedido diretamente ao abrigo da Secção 7 da Lei n.º 40/1993 Coll."
            },
            {
              "id": "born-in-slovakia",
              "text": "Esse antepassado nasceu dentro do território da atual República Eslovaca?",
              "failIf": "no",
              "note": "O diploma eslovaco de descendência exige que o antepassado qualificador tenha nascido dentro do território da atual República Eslovaca. Os antepassados nascidos na Boémia, na Morávia, em regiões transcarpáticas ou em distritos fronteiriços agora fora da Eslováquia não cumprem a condição territorial, mesmo que detivessem documentos checoslovacos."
            },
            {
              "id": "czechoslovak-citizen",
              "text": "Esse antepassado detinha efetivamente a cidadania checoslovaca, em vez de ter emigrado permanentemente do Império Austro-Húngaro antes da fundação da Checoslováquia em 28 de outubro de 1918 e nunca a ter adquirido?",
              "failIf": "no",
              "note": "O antepassado qualificador deve ter nascido dentro do território atual da Eslováquia e ter detido efetivamente a cidadania checoslovaca. A Checoslováquia surgiu em 28 de outubro de 1918 e existiu até 31 de dezembro de 1992, pelo que as provas devem confirmar que o antepassado adquiriu efetivamente a nacionalidade checoslovaca, em vez de ter saído do Império Austro-Húngaro mais cedo e nunca ter regressado ou se registado."
            },
            {
              "id": "records",
              "text": "Consegue provar a cidadania checoslovaca e o local de nascimento eslovaco do antepassado com registos arquivísticos, por exemplo um passaporte checoslovaco histórico, uma folha de recenseamento de 1930 ou 1940, ou um certificado de domicílio (domovský list), além de registos de nascimento e casamento apostilados para cada geração?",
              "dependsIf": "no",
              "note": "Provar a cidadania checoslovaca do antepassado é central para a análise do Ministério do Interior. Os registos principais incluem extratos arquivísticos eslovacos de nascimento que confirmam o local de nascimento dentro da Eslováquia moderna, passaportes checoslovacos históricos, folhas de recenseamento (como o recenseamento de 1930 ou 1940), certificados de domicílio (domovský list) ou confirmações de cidadania, registos civis de nascimento e casamento apostilados para cada geração que liga o requerente ao antepassado, certidões de registo criminal limpas e traduções eslovacas certificadas."
            }
          ]
        }
      ]
    },
    {
      "id": "slovenia",
      "name": "Eslovênia",
      "guide": "slovenia.html",
      "routes": [
        {
          "id": "origin",
          "name": "Cidadania por origem (Artigos 4 a 6 ZDRS)",
          "source": "Guia de Eslovênia, «Descendência: origem parental, residência até à quarta geração e vínculos ao abrigo do Artigo 13»",
          "summary": "Cidadania eslovena por origem ao abrigo dos Artigos 4 a 6 da Lei da Cidadania (ZDRS) na geração dos progenitores: automática quando ambos os progenitores são eslovenos ou a criança nasce na Eslovênia, caso contrário por registo parental antes dos 18 anos ou pela declaração do próprio indivíduo entre os 18 e os 36 anos.",
          "openWhy": "A cidadania por origem ao abrigo dos Artigos 4 a 6 ZDRS aplica-se rigorosamente à geração dos progenitores. Uma criança adquire a cidadania eslovena automaticamente ao nascimento ao abrigo do Artigo 4 se ambos os progenitores forem cidadãos eslovenos, ou se um progenitor for esloveno e a criança nascer na Eslovênia. Quando uma criança nasce fora da Eslovênia, filha de um progenitor esloveno e de um progenitor estrangeiro, a cidadania é adquirida através do registo parental antes de a criança completar 18 anos ao abrigo do Artigo 5, ou através da declaração formal do próprio indivíduo entre os 18 e os 36 anos ao abrigo do Artigo 6, desde que a cidadania não tenha sido anteriormente cessada. Os requerentes por origem estão isentos de renunciar à nacionalidade estrangeira anterior.",
          "questions": [
            {
              "id": "parent-slovenian",
              "text": "Pelo menos um dos seus progenitores era cidadão esloveno quando nasceu?",
              "failIf": "no",
              "note": "A cidadania por origem ao abrigo dos Artigos 4 a 6 aplica-se rigorosamente à geração dos progenitores. Os descendentes mais distantes são tratados, em vez disso, pelo Artigo 12, naturalização facilitada para expatriados (até à quarta geração, com um ano de residência na Eslovênia), e pelo Artigo 13, naturalização por fundamentos nacionais (até à segunda geração)."
            },
            {
              "id": "automatic-origin",
              "text": "Ambos os seus progenitores eram cidadãos eslovenos ao seu nascimento, ou nasceu na Eslovênia?",
              "showIf": {
                "q": "parent-slovenian",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "Uma criança adquire a cidadania eslovena automaticamente ao nascimento ao abrigo do Artigo 4 se ambos os progenitores forem cidadãos eslovenos, ou se um progenitor for esloveno e a criança nascer na Eslovênia. As janelas de registo e declaração abaixo só são relevantes para uma criança nascida fora da Eslovênia, filha de um progenitor esloveno e de um progenitor estrangeiro."
            },
            {
              "id": "declaration-window",
              "text": "Foi registado pelo seu progenitor esloveno antes de completar 18 anos, ou tem agora entre 18 e 36 anos e pode apresentar a sua própria declaração (sem que a sua cidadania eslovena tenha sido anteriormente cessada)?",
              "showIf": {
                "q": "automatic-origin",
                "is": "no"
              },
              "failIf": "no",
              "note": "Uma pessoa nascida no estrangeiro, filha de um progenitor cidadão esloveno, deve ser registada por um progenitor antes dos 18 anos ao abrigo do Artigo 5 ou apresentar a sua própria declaração entre os 18 e os 36 anos ao abrigo do Artigo 6. Uma vez passado o 36.º aniversário sem apresentação, a janela de origem por declaração fecha permanentemente, embora o Artigo 12 ou o Artigo 13 possam ainda aplicar-se."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com extratos do registo civil que provem a cidadania eslovena do seu progenitor ao seu nascimento e uma certidão de nascimento completa legalizada e traduzida?",
              "dependsIf": "no",
              "note": "Os pedidos de origem ao abrigo dos Artigos 4 a 6 dependem de extratos do registo civil que provem a cidadania eslovena do progenitor ao nascimento, de uma certidão de nascimento completa legalizada e traduzida, e da documentação de registo ou declaração apresentada numa missão diplomática eslovena ou numa unidade administrativa (upravna enota)."
            }
          ]
        },
        {
          "id": "article-12",
          "name": "Naturalização facilitada para expatriados (Artigo 12)",
          "source": "Guia de Eslovênia, «Descendência: origem parental, residência até à quarta geração e vínculos ao abrigo do Artigo 13»",
          "summary": "Naturalização facilitada ao abrigo do Artigo 12 ZDRS para descendentes de emigrantes eslovenos até à quarta geração direta, que reduz o limiar comum de residência de dez anos para pelo menos um ano de residência efetiva contínua na Eslovênia com estatuto de estrangeiro regulado: não pode ser concluída a partir do estrangeiro.",
          "openWhy": "Os descendentes distantes até à quarta geração direta (filhos, netos, bisnetos e tetranetos de emigrantes eslovenos, conhecidos como izseljenci) podem requerer a naturalização facilitada ao abrigo do Artigo 12 ZDRS, que reduz o limiar comum de residência de dez anos para pelo menos um ano de residência efetiva contínua na Eslovênia com estatuto de estrangeiro regulado imediatamente antes do pedido. O Artigo 12 é uma concessão discricionária e não um direito automático, e os requerentes estão isentos de renunciar à nacionalidade estrangeira anterior.",
          "questions": [
            {
              "id": "within-fourth-generation",
              "text": "É descendente em linha direta de um emigrante esloveno dentro da quarta geração: filho, neto, bisneto ou tetraneto?",
              "failIf": "no",
              "note": "O Artigo 12 estende-se até à quarta geração direta de emigrantes eslovenos e não mais além. Parentes colaterais e descendentes da quinta geração ficam fora do seu âmbito."
            },
            {
              "id": "one-year-residence",
              "text": "Completou, ou completará, pelo menos um ano de residência efetiva contínua na Eslovênia com estatuto de estrangeiro regulado imediatamente antes de requerer?",
              "failIf": "no",
              "note": "O Artigo 12 exige estabelecer o estatuto de estrangeiro regulado e completar pelo menos um ano de residência efetiva contínua na Eslovênia: bisnetos e tetranetos não podem concluir um pedido ao abrigo do Artigo 12 apenas através de um consulado."
            },
            {
              "id": "article-10-standards",
              "text": "Consegue cumprir os critérios designados do Artigo 10 que o Artigo 12 continua a aplicar: proficiência básica em esloveno, meios de subsistência documentados e registo criminal limpo?",
              "dependsIf": "no",
              "note": "Os requerentes ao abrigo do Artigo 12 devem ainda satisfazer os critérios designados do Artigo 10, incluindo proficiência básica em esloveno, meios de subsistência documentados e registo criminal limpo, documentados com um certificado básico de esloveno, registos de subsistência e certidões policiais."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com uma cadeia completa de linhagem do registo civil até ao antepassado emigrante e prova do seu estatuto de estrangeiro regulado e de um ano de residência contínua na Eslovênia?",
              "dependsIf": "no",
              "note": "Os processos ao abrigo do Artigo 12 exigem uma cadeia completa de linhagem do registo civil até ao antepassado emigrante, prova do estatuto de estrangeiro regulado e de um ano de residência contínua na Eslovênia, um certificado básico de esloveno, registos de subsistência e certidões policiais."
            }
          ]
        },
        {
          "id": "article-13",
          "name": "Naturalização extraordinária por fundamentos nacionais (Artigo 13)",
          "source": "Guia de Eslovênia, «Descendência: origem parental, residência até à quarta geração e vínculos ao abrigo do Artigo 13»",
          "summary": "Naturalização extraordinária discricionária ao abrigo do Artigo 13 ZDRS para emigrantes e descendentes em linha direta até à segunda geração, e membros da minoria nacional eslovena autóctone no estrangeiro: capaz de dispensar a residência na Eslovênia, mas exige pelo menos cinco anos de envolvimento ativo em organizações eslovenas no estrangeiro e uma determinação governamental de interesse nacional.",
          "openWhy": "Para emigrantes e descendentes em linha direta até à segunda geração (filhos e netos), ou membros da minoria nacional eslovena autóctone no estrangeiro, o Artigo 13 ZDRS e o Artigo 3 do Decreto URED4413 criam uma via de naturalização extraordinária por fundamentos nacionais que pode dispensar a residência física na Eslovênia, os rendimentos e as obrigações fiscais. A aprovação depende de uma determinação de interesse nacional pelo Governo da Eslovênia, após parecer do Gabinete Governamental para os Eslovenos no Estrangeiro, e os requerentes ao abrigo do Artigo 13 estão isentos de renunciar à nacionalidade estrangeira anterior.",
          "questions": [
            {
              "id": "within-second-generation",
              "text": "É emigrante, descendente em linha direta de um emigrante esloveno dentro da segunda geração (filho ou neto), ou membro da minoria nacional eslovena autóctone no estrangeiro?",
              "failIf": "no",
              "note": "A naturalização extraordinária por fundamentos nacionais ao abrigo do Artigo 13 está limitada à segunda geração direta nos termos do Artigo 3 do Decreto URED4413. Os descendentes mais distantes são tratados pelo Artigo 12, que alcança a quarta geração mas exige um ano de residência na Eslovênia."
            },
            {
              "id": "five-years-active-ties",
              "text": "Consegue documentar vínculos pessoais ativos de vários anos com a Eslovênia, incluindo pelo menos cinco anos de envolvimento ativo em associações eslovenas, escolas de língua ou organizações de expatriados e minorias no estrangeiro?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Apresentar um pedido ao abrigo do Artigo 13 apenas com base na ascendência familiar falha: o Artigo 3 do Decreto URED4413 exige pelo menos cinco anos de participação ativa documentada em associações de expatriados eslovenos, escolas ou organizações de minorias no estrangeiro, além de uma decisão discricionária de interesse nacional pelo Governo da Eslovênia, após parecer do Gabinete Governamental para os Eslovenos no Estrangeiro. A mera prova de um avô esloveno não satisfaz os critérios legais, e, como a concessão é discricionária, saber se a determinação de interesse nacional seria feita no seu caso é um facto que uma sociedade de advogados precisa de avaliar."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com registos de linhagem da segunda geração, juntamente com registos verificáveis de atividade organizacional de cinco anos e provas de vínculos culturais?",
              "dependsIf": "no",
              "note": "Os processos ao abrigo do Artigo 13 combinam registos de linhagem da segunda geração com registos verificáveis de atividade organizacional de cinco anos e provas de vínculos culturais."
            }
          ]
        }
      ]
    },
    {
      "id": "south-africa",
      "name": "África do Sul",
      "guide": "../south-africa.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por nascimento no estrangeiro (Secção 2(1)(b))",
          "source": "Guia de África do Sul, «Cidadania por nascimento no estrangeiro através de um progenitor sul-africano (Secção 2(1)(b))»",
          "summary": "Cidadania sul-africana por nascimento ao abrigo da Secção 2(1)(b) da Lei da Cidadania 88 de 1995 para uma pessoa nascida no estrangeiro cuja mãe ou pai detinha a cidadania sul-africana ao nascimento, efetiva assim que o nascimento for formalmente registado junto do Departamento de Assuntos Internos: não existe via por avô.",
          "openWhy": "Nos termos da Secção 2(1)(b) da Lei da Cidadania 88 de 1995 (conforme alterada pela Lei 17 de 2010, em vigor a partir de 1 de janeiro de 2013, e aplicada retroativamente a nascimentos anteriores a 2013 em Chisuse [2020] ZACC 20), uma pessoa nascida fora da África do Sul cuja mãe ou pai detinha a cidadania sul-africana ao nascimento é cidadã sul-africana por nascimento assim que for formalmente registada nos termos da Lei de Registo de Nascimentos e Óbitos. Na sequência de Democratic Alliance v Minister of Home Affairs [2025] ZACC 8 (6 de maio de 2025), os progenitores que perderam automaticamente a cidadania ao abrigo da Secção 6(1)(a) por se naturalizarem no estrangeiro em ou após 6 de outubro de 1995 sem autorização prévia são considerados como nunca a tendo perdido. A dupla cidadania está protegida ao abrigo da Secção 20 da Constituição, sem autorização prévia de retenção.",
          "questions": [
            {
              "id": "parent-citizen-at-birth",
              "text": "Pelo menos um dos seus progenitores detinha a cidadania sul-africana no momento do seu nascimento (contando um progenitor que se considera nunca a ter perdido ao abrigo da decisão do Tribunal Constitucional de maio de 2025)?",
              "failIf": "no",
              "note": "A Secção 2(1)(b) exige que pelo menos um progenitor detivesse a cidadania sul-africana quando o requerente nasceu. A África do Sul não tem uma via de descendência por avô, pelo que um avô sul-africano cujo próprio filho não era cidadão ao seu nascimento não transmite nada ao abrigo desta secção."
            },
            {
              "id": "parent-loss-not-reversed",
              "text": "Esse progenitor perdeu a cidadania sul-africana por renúncia formal voluntária (Secção 7), por privação (Secção 8), ou antes de 6 de outubro de 1995 ao abrigo da Lei de 1949?",
              "showIf": {
                "q": "parent-citizen-at-birth",
                "is": "yes"
              },
              "failIf": "yes",
              "note": "A decisão de 6 de maio de 2025 em Democratic Alliance [2025] ZACC 8 anulou apenas as perdas automáticas ao abrigo da Secção 6(1)(a) remontando a 6 de outubro de 1995. A renúncia formal ao abrigo da Secção 7, a privação ao abrigo da Secção 8 e as perdas anteriores a 6 de outubro de 1995 ao abrigo da Lei de 1949 permanecem não revertidas e continuam a interromper a transmissão parental."
            },
            {
              "id": "registration-records",
              "text": "Consegue concluir o registo formal, Formulário DHA-24 (ou BI-24) e Formulário de Determinação do Estatuto de Cidadania BI-529 no Departamento de Assuntos Internos ou numa missão sul-africana, com uma certidão de nascimento estrangeira completa e prova do estatuto sul-africano do seu progenitor ao seu nascimento (bilhete de identidade, passaporte, certidão de nascimento do arquivo ou confirmação de restabelecimento)?",
              "dependsIf": "no",
              "note": "Os nascimentos no estrangeiro não entram automaticamente no Registo da População do Departamento de Assuntos Internos: mesmo com um progenitor sul-africano qualificador, uma criança nascida no estrangeiro não pode obter um número de identidade ou passaporte até que o registo formal de nascimento (DHA-24 / BI-24 e BI-529) esteja concluído. Os progenitores anteriormente afetados pela perda automática após 6 de outubro de 1995 ao abrigo da Secção 6(1)(a) são considerados como nunca tendo perdido a cidadania, embora possa ser necessária a confirmação de restabelecimento do DHA através do Portal Online de Restabelecimento da Cidadania My Home Affairs para atualizar os registos do Registo da População."
            }
          ]
        }
      ]
    },
    {
      "id": "south-korea",
      "name": "Coreia do Sul",
      "guide": "../south-korea.html",
      "routes": [
        {
          "id": "restoration",
          "name": "Restabelecimento da nacionalidade (Artigo 9)",
          "source": "Guia de Coreia do Sul, «Descendência limitada: restabelecimento da nacionalidade e estatuto F-4»",
          "summary": "Restabelecimento da Nacionalidade (Gukjeok Hoebok) ao abrigo do Artigo 9 da Lei da Nacionalidade, rigorosamente para pessoas que detiveram anteriormente a nacionalidade sul-coreana e a perderam, com uma exceção de dupla nacionalidade para antigos nacionais com 65 anos ou mais que restabeleçam com intenção de residência permanente e assinem o Voto de Não Exercício da Nacionalidade Estrangeira. O visto de Coreano no Estrangeiro (F-4) é uma autorização de residência, nunca cidadania.",
          "openWhy": "O Restabelecimento da Nacionalidade ao abrigo do Artigo 9 da Lei da Nacionalidade está disponível rigorosamente para indivíduos que detiveram anteriormente a nacionalidade sul-coreana e a perderam, comummente após se naturalizarem noutro país. Nos termos do Artigo 10, os antigos cidadãos coreanos com 65 anos ou mais no momento do pedido que entrem na Coreia do Sul com intenção de residir permanentemente podem restabelecer a cidadania coreana mantendo a sua cidadania estrangeira, desde que atualizem primeiro os seus registos familiares através de uma Declaração de Perda da Nacionalidade Coreana, estabeleçam residência doméstica (normalmente entrando com um visto de Coreano no Estrangeiro F-4 e obtendo um Cartão de Residência Doméstica), obtenham aprovação do Ministério da Justiça e assinem um Voto de Não Exercício da Nacionalidade Estrangeira no prazo de um ano após a aprovação, comprometendo-se a não exercer a nacionalidade estrangeira dentro da Coreia do Sul.",
          "questions": [
            {
              "id": "personally-held",
              "text": "Deteve pessoalmente a nacionalidade sul-coreana no passado e perdeu-a (por exemplo, por se naturalizar noutro país)?",
              "failIf": "no",
              "note": "O Restabelecimento da Nacionalidade aplica-se rigorosamente a indivíduos que detiveram anteriormente eles próprios a cidadania coreana. Um nacional estrangeiro que apenas tem ascendência coreana mas nunca deteve a nacionalidade coreana não pode usar o Restabelecimento da Nacionalidade: os descendentes que nunca detiveram a nacionalidade coreana não podem requerer o restabelecimento apenas através de um avô ou progenitor nascido na Coreia, e normalmente recorrem, em vez disso, ao quadro de residência de Coreano no Estrangeiro (F-4), que é uma autorização de residência e não cidadania."
            },
            {
              "id": "age-65-dual-exception",
              "text": "Tem 65 anos ou mais, entra na Coreia do Sul com intenção de residir permanentemente e pode assinar o Voto de Não Exercício da Nacionalidade Estrangeira no prazo de um ano após a aprovação, a exceção que permite a um antigo nacional em restabelecimento manter a sua cidadania estrangeira?",
              "dependsIf": "no",
              "note": "A Coreia do Sul restringe geralmente a dupla nacionalidade fora de exceções legais restritas: nos termos dos Artigos 9 e 10, a naturalização ou o restabelecimento geral exige a renúncia à nacionalidade estrangeira, a menos que se aplique uma exceção específica, como antigos nacionais com 65 anos ou mais que restabeleçam com intenção de residência permanente. Os antigos nacionais com menos de 65 anos enfrentam geralmente regras de renúncia, a menos que se enquadrem numa exceção legal restrita: saber qual exceção, se alguma, se enquadra é um facto que uma sociedade de advogados precisa de verificar. Perder o prazo de um ano do Voto de Não Exercício é um dos modos de falha indicados no guia para quem restabelece ao abrigo da exceção."
            },
            {
              "id": "restoration-steps",
              "text": "Consegue concluir as etapas de restabelecimento: atualizar os seus registos familiares através de uma Declaração de Perda da Nacionalidade Coreana (se a sua naturalização estrangeira nunca foi registada), estabelecer residência doméstica na Coreia (normalmente entrando com um visto de Coreano no Estrangeiro F-4 e obtendo um Cartão de Residência Doméstica) e obter aprovação do Ministério da Justiça?",
              "dependsIf": "no",
              "note": "Nos termos do Artigo 10, os antigos nacionais em restabelecimento atualizam primeiro os seus registos familiares através de uma Declaração de Perda da Nacionalidade Coreana, estabelecem residência doméstica e obtêm aprovação do Ministério da Justiça. Adquirir uma cidadania estrangeira cessa automaticamente a nacionalidade coreana nos termos da Lei, exigindo a Declaração administrativa de Perda para atualizar os registos familiares."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com Certidões de Relações Familiares coreanas, Certidões Básicas ou extratos arquivísticos do Registo Familiar (Jejok-deungbon), a sua Declaração de Perda da Nacionalidade Coreana, certidões de naturalização estrangeira apostiladas e certidões de antecedentes criminais, e um passaporte estrangeiro válido?",
              "dependsIf": "no",
              "note": "As principais categorias de registos nos processos de restabelecimento incluem Certidões de Relações Familiares coreanas, Certidões Básicas ou extratos arquivísticos do Registo Familiar (Jejok-deungbon), Declarações de Perda da Nacionalidade Coreana, certidões de naturalização estrangeira apostiladas e certidões de antecedentes criminais, e passaportes estrangeiros válidos."
            }
          ]
        }
      ]
    },
    {
      "id": "spain",
      "name": "Espanha",
      "guide": "spain.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por origem e por opção",
          "source": "Guia de Espanha, «Nacionalidade por origem e por opção» e «O que mudou em 2025»",
          "summary": "Nacionalidade espanhola através de um progenitor espanhol, ou por opção através de um progenitor que era originalmente espanhol e nasceu em Espanha. Um avô sozinho já não abre um pedido a partir do estrangeiro desde que a janela da Lei da Memória Democrática fechou em 22 de outubro de 2025, embora permaneça uma via reduzida de residência de um ano em Espanha.",
          "openWhy": "Nos termos do Artigo 17.1.a do Código Civil espanhol, os filhos nascidos de pai ou mãe espanhol detêm a nacionalidade espanhola por origem. Nos termos do Artigo 20.1.b, os indivíduos cujo pai ou mãe era originalmente espanhol e nasceu em Espanha podem requerer a nacionalidade por opção a partir do estrangeiro, sem limite máximo de idade e sem residência prévia em Espanha. Os processos apoiados por um recibo eletrónico tempestivo da Lei da Memória Democrática anterior ao limite de 22 de outubro de 2025 continuam a ser processados.",
          "questions": [
            {
              "id": "spanish-parent",
              "text": "Pelo menos um dos seus progenitores é cidadão espanhol?",
              "openIf": "yes",
              "note": "Nos termos do Artigo 17.1.a do Código Civil espanhol, os filhos nascidos de pai ou mãe espanhol detêm a nacionalidade espanhola por origem (nacionalidad de origen), adquirida automaticamente ao nascimento."
            },
            {
              "id": "parent-originally-spanish",
              "text": "O seu pai ou a sua mãe era originalmente espanhol e nasceu em Espanha, mesmo que tenha perdido posteriormente a nacionalidade espanhola?",
              "showIf": {
                "q": "spanish-parent",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Nos termos do Artigo 20.1.b do Código Civil, os indivíduos cujo pai ou mãe era originalmente espanhol e nasceu em Espanha podem requerer a nacionalidade por opção (nacionalidad por opción) a partir do estrangeiro, sem limite máximo de idade e sem residência prévia em Espanha."
            },
            {
              "id": "spanish-grandparent",
              "text": "Tem um avô que era originalmente espanhol?",
              "showIf": {
                "q": "parent-originally-spanish",
                "is": "no"
              },
              "failIf": "no",
              "note": "Com a Lei da Memória Democrática expirada, ter apenas um avô espanhol já não cria um direito geral de requerer a cidadania a partir de fora de Espanha, e um antepassado mais remoto sozinho também não cria nenhum. A maioria dos pedidos consulares de descendência a partir do estrangeiro depende agora de ter um progenitor espanhol."
            },
            {
              "id": "dml-receipt",
              "text": "Obteve um pedido oficial de marcação ou um recibo eletrónico ao abrigo da Lei da Memória Democrática antes de a janela fechar às 23:59 de 22 de outubro de 2025?",
              "showIf": {
                "q": "spanish-grandparent",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "A janela de pedidos ao abrigo da Disposição Adicional 8 da Lei da Memória Democrática (Lei 20/2022) fechou permanentemente a novos pedidos às 23:59 de 22 de outubro de 2025; os consulados e os registos civis processam apenas processos apoiados por um recibo eletrónico tempestivo gerado antes desse limite."
            },
            {
              "id": "one-year-residence",
              "text": "Poderia primeiro obter uma autorização de residência espanhola legal e depois viver continuamente em Espanha durante um ano?",
              "showIf": {
                "q": "dml-receipt",
                "is": "no"
              },
              "failIf": "no",
              "dependsIf": "yes",
              "note": "O Artigo 22.2.f do Código Civil permanece em vigor: uma pessoa nascida fora de Espanha, filha de um progenitor ou avô que era originalmente espanhol, qualifica-se para uma via reduzida de residência legal de um ano em Espanha, desde que o requerente obtenha primeiro uma autorização de residência espanhola legal e resida continuamente em Espanha durante um ano. Os netos que perderam o prazo da Lei da Memória Democrática devem recorrer a esta via, pelo que uma sociedade de advogados construiria o caso em torno da etapa de residência, em vez de um pedido apresentado a partir do estrangeiro."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Nacionalidade através do casamento",
          "source": "Guia de Espanha, «Nacionalidade através do casamento»",
          "summary": "O casamento com um cidadão espanhol reduz a naturalização por residência para um ano de residência legal em Espanha, com pelo menos um ano de casamento no momento do pedido.",
          "openWhy": "Nos termos do Artigo 22.2.d do Código Civil espanhol, o casamento com um cidadão espanhol reduz o período de naturalização por residência para um ano: o requerente deve deter um ano completo de residência legal contínua em Espanha e deve estar legalmente casado com um nacional espanhol há pelo menos um ano no momento do pedido, sem separação legal ou de facto. O casamento deve estar registado no Registo Civil espanhol, os requerentes devem provar conduta cívica através de certidões de registo criminal limpas, e devem passar no teste de conhecimentos cívicos do Instituto Cervantes (CCSE), juntamente com o exame de língua espanhola DELE A2, do qual estão isentos os nacionais de países de língua espanhola que sejam falantes nativos de espanhol.",
          "questions": [
            {
              "id": "residence-one-year",
              "text": "Detém, ou completará, um ano completo de residência legal contínua em Espanha?",
              "failIf": "no",
              "note": "Casar com um cidadão espanhol não concede a nacionalidade automaticamente, nem um cônjuge estrangeiro pode naturalizar-se a partir de fora de Espanha apenas com base no casamento. Nos termos do Artigo 22.2.d, o casamento reduz, em vez disso, o período de naturalização por residência para um ano de residência legal contínua em Espanha."
            },
            {
              "id": "married-one-year",
              "text": "Terá estado legalmente casado com o seu cônjuge espanhol há pelo menos um ano no momento do pedido, sem separação legal ou de facto?",
              "failIf": "no",
              "note": "O requerente deve estar legalmente casado com um nacional espanhol há pelo menos um ano no momento do pedido, sem separação legal ou de facto, juntamente com o ano de residência legal contínua em Espanha."
            },
            {
              "id": "registry-exams",
              "text": "O seu casamento estará registado no Registo Civil espanhol, e consegue passar no teste de conhecimentos cívicos CCSE e no exame de língua espanhola DELE A2 (a menos que seja nacional de um país de língua espanhola, que está isento do exame de língua)?",
              "dependsIf": "no",
              "note": "O casamento deve estar registado no Registo Civil espanhol. Os requerentes devem passar no teste de conhecimentos cívicos do Instituto Cervantes (CCSE), juntamente com o exame de língua espanhola DELE A2; os nacionais de países de língua espanhola que sejam falantes nativos de espanhol estão isentos do exame de língua."
            },
            {
              "id": "criminal-record",
              "text": "Consegue provar conduta cívica através de certidões de registo criminal limpas?",
              "dependsIf": "no",
              "note": "Os requerentes devem também provar conduta cívica através de certidões de registo criminal limpas."
            }
          ]
        }
      ]
    },
    {
      "id": "sri-lanka",
      "name": "Sri Lanka",
      "guide": "../sri-lanka.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Secção 5(2))",
          "source": "Guia de Sri Lanka, «Descendência: um progenitor do Sri Lanka e a regra de registo de um ano»",
          "summary": "Cidadania do Sri Lanka por descendência ao abrigo da Secção 5(2) da Lei da Cidadania, n.º 18 de 1948: uma pessoa nascida fora do Sri Lanka, filha de um progenitor que era cidadão do Sri Lanka no momento do nascimento, detém o estatuto apenas se o nascimento for registado no prazo de um ano, ou no prazo adicional que o Ministro possa permitir por justa causa.",
          "openWhy": "A Secção 5(2) da Lei da Cidadania confere a uma pessoa nascida fora do Sri Lanka o estatuto de cidadão por descendência quando qualquer um dos progenitores era cidadão do Sri Lanka no momento do nascimento e o nascimento é registado no prazo de um ano num consulado do Sri Lanka ou junto do Departamento de Imigração e Emigração (taxa de registo Rs. 5,750). A descendência decorre rigorosamente de progenitor para filho, e cada geração nascida no estrangeiro depende do seu próprio registo.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "Pelo menos um dos seus progenitores era cidadão do Sri Lanka no momento do seu nascimento?",
              "failIf": "no",
              "note": "A descendência ao abrigo da Secção 5 passa de um progenitor que é cidadão no momento do nascimento da criança: não existe disposição relativa a avós, e a cidadania de um avô só ajuda se cada geração intermédia deteve e, quando exigido, registou o estatuto por sua vez. Quando um elo da cadeia nunca foi registado, o registo ao abrigo da Secção 11 pode estar disponível, mas exige residência comum no Sri Lanka."
            },
            {
              "id": "registered-within-year",
              "text": "O seu nascimento foi registado no prazo de um ano após o seu nascimento, num consulado do Sri Lanka ou junto do Departamento de Imigração e Emigração, como exige a Secção 5(2)?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "A cidadania por descendência para uma criança nascida fora do Sri Lanka está condicionada ao registo no prazo de um ano, ou no prazo adicional que o Ministro possa permitir por justa causa. O Departamento aceita o registo de nascimento no estrangeiro após o primeiro ano mediante pagamento de um adicional de Rs. 500 por cada ano de atraso, além da taxa de Rs. 5,750; se o registo já não for possível, a Secção 11(1)(b)(ii) abrange uma pessoa que teria sido cidadã ao abrigo da Secção 5(2) se o nascimento tivesse sido registado, mas essa via exige residência comum no Sri Lanka."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido com a sua certidão de nascimento do país de nascimento (com uma tradução para inglês se o original não estiver em inglês), a certidão de nascimento consular, as certidões de nascimento originais de ambos os progenitores e a certidão de casamento dos seus progenitores?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "A lista de documentos do Departamento para o registo de nascimento no estrangeiro é a certidão de nascimento da criança, a certidão de nascimento consular emitida nos termos da Lei de Registo de Nascimentos e Óbitos, as certidões de nascimento originais de ambos os progenitores, a certidão de casamento original dos progenitores, os documentos de viagem e vistos dos progenitores detidos no momento do nascimento, e o certificado de registo ou de dupla cidadania de qualquer progenitor que detenha a cidadania por uma dessas vias."
            }
          ]
        },
        {
          "id": "section-19",
          "name": "Retoma da dupla cidadania (Secção 19(2))",
          "source": "Guia de Sri Lanka, «Dupla cidadania: retoma e retenção ao abrigo da Secção 19»",
          "summary": "Retoma da cidadania do Sri Lanka ao abrigo da Secção 19(2) da Lei da Cidadania por um antigo cidadão cuja cidadania cessou ao abrigo da Secção 19, 20 ou 21, permitindo-lhe retomar o estatuto do Sri Lanka mantendo-se cidadão do outro país, dentro das categorias de dupla cidadania A a G do Departamento e sujeita a aprovação ministerial.",
          "openWhy": "A Secção 19(2) da Lei da Cidadania permite que uma pessoa cuja cidadania do Sri Lanka cessou ao abrigo da Secção 19, 20 ou 21 requeira retomar o estatuto de cidadão do Sri Lanka mantendo-se cidadã do outro país. O Ministro só pode fazer a declaração se estiver convicto de que seria benéfico para o Sri Lanka, e o Departamento cobra a taxa, USD 2,000 para o requerente principal e USD 500 para um cônjuge ou um filho solteiro com menos de 22 anos, apenas após a aprovação do Ministro.",
          "questions": [
            {
              "id": "former-citizen",
              "text": "Foi anteriormente cidadão do Sri Lanka, por descendência ou por registo?",
              "failIf": "no",
              "note": "A retoma ao abrigo da Secção 19(2) abrange apenas uma pessoa cuja própria cidadania do Sri Lanka cessou ao abrigo da Secção 19, 20 ou 21. Não é uma via de ascendência pela primeira vez: uma pessoa que nunca foi cidadã do Sri Lanka não pode usá-la com base num progenitor ou avô do Sri Lanka."
            },
            {
              "id": "ceased-by-naturalization",
              "text": "A sua cidadania do Sri Lanka cessou porque se tornou voluntariamente cidadão de outro país?",
              "dependsIf": "no",
              "note": "A regra por defeito do Sri Lanka é que a cidadania não sobrevive à naturalização estrangeira voluntária: nos termos da Secção 20(5), um cidadão por descendência, e nos termos da Secção 21(1), um cidadão por registo, cessa de ser cidadão ao tornar-se voluntariamente cidadão de outro país. A retenção ao abrigo da Secção 19(3) é a declaração complementar, requerida antes de a perda ocorrer; se a sua cidadania cessou de outra forma, uma sociedade de advogados precisa de confirmar qual disposição se aplica."
            },
            {
              "id": "category-a-g",
              "text": "Enquadra-se numa das categorias de dupla cidadania A a G do Departamento, por exemplo, mais de 55 anos, um diploma de um ano ou qualificação profissional, Rs. 2.5 milhões em propriedade no Sri Lanka ou um depósito a prazo de três anos, um depósito ou investimento de três anos de USD 25,000, ou o cônjuge ou filho solteiro com menos de 22 anos de um requerente elegível?",
              "dependsIf": "no",
              "note": "O Departamento de Imigração e Emigração declara que qualquer requerente que pertença a uma das categorias A a G no Formulário ‘S’ pode requerer a dupla cidadania, e o Ministro só pode fazer a declaração se estiver convicto de que seria, em todas as circunstâncias, benéfico para o Sri Lanka. Os pedidos da Categoria G para crianças nascidas fora do Sri Lanka devem ser apresentados antes de a criança completar 21 anos e 6 meses."
            },
            {
              "id": "records",
              "text": "Consegue reunir o processo do Formulário ‘S’, o pedido com a sua declaração juramentada de apoio e três fotografias a cores tipo passe, uma cópia certificada do seu certificado de cidadania estrangeira e passaporte estrangeiro, e um relatório de certidão policial do país da sua cidadania estrangeira com menos de doze meses?",
              "dependsIf": "no",
              "note": "Cada membro de uma família apresenta um Formulário ‘S’ separado. Um requerente de retoma apresenta uma cópia certificada do certificado de cidadania estrangeira e das páginas de dados biográficos e observações do passaporte estrangeiro, um relatório recente de certidão policial (apenas requerentes com mais de 16 anos) e o passaporte anterior do Sri Lanka, se disponível; a taxa só é cobrada após a aprovação ministerial, e a data de pagamento é a data efetiva da dupla cidadania."
            }
          ]
        }
      ]
    },
    {
      "id": "st-kitts-and-nevis",
      "name": "São Cristóvão e Névis",
      "guide": "../st-kitts-and-nevis.html",
      "routes": [
        {
          "id": "descent",
          "name": "Registo por descendência (secção 3A)",
          "source": "Guia de São Cristóvão e Névis, «Cidadania por descendência: registo da secção 3A (2026)»",
          "summary": "Registo como cidadão ao abrigo da secção 3A da Citizenship Act, Cap. 1.05, inserida pela Citizenship (Amendment) Act, 2026, para adultos nascidos no estrangeiro em ou após 19 de setembro de 1983: uma via por progenitor (Formulário D.2) e uma via por avô ou avó (Formulário D.1) ao abrigo das Citizenship (Adult Applications and Forms) Regulations, 2026 (S.R.O. n.º 27 de 2026), com uma taxa não reembolsável de XCD 1,350 que cobre o juramento de fidelidade e um certificado de registo, os documentos de linhagem e uma análise de segurança nacional. Os pedidos são recebidos desde 2 de novembro de 2026.",
          "openWhy": "A secção 3A encerrou uma lacuna que existia desde a Independência, em 1983: muitas pessoas nascidas no estrangeiro, filhas de pais de São Cristóvão e Névis, não tinham qualquer via para a cidadania quando um progenitor nunca as tinha registado em crianças. A Secção 93 da Constituição protege a dupla cidadania, pelo que o registo não exige a renúncia a outra nacionalidade, e quem viu o seu registo recusado antes das Regulations de 2026, por não lhe ser aplicável qualquer disposição, pode apresentar um pedido ao abrigo da secção 3A sem que a recusa anterior seja tida em conta.",
          "questions": [
            {
              "id": "born-1983",
              "text": "Nasceu fora de São Cristóvão e Névis em ou após 19 de setembro de 1983?",
              "failIf": "no",
              "note": "A secção 3A abrange apenas adultos nascidos no estrangeiro em ou após 19 de setembro de 1983, o Dia da Independência. Qualquer pessoa nascida antes dessa data fica fora da via, seja qual for a sua ascendência, e o guia não documenta qualquer outra via de registo por descendência para esse caso."
            },
            {
              "id": "adult",
              "text": "Tem 18 anos ou mais?",
              "failIf": "no",
              "note": "A secção 3A é uma via para adultos: a Regulation 8 das Regulations de 2026 exige que o requerente seja maior e capaz. Os filhos de cidadãos são registados, em alternativa, ao abrigo das Citizenship (Marriage and Child Applications) Regulations, 2024 (S.R.O. n.º 21 de 2024)."
            },
            {
              "id": "parent-qualifies",
              "text": "Pelo menos um dos seus pais é cidadão de São Cristóvão e Névis por o ter passado a ser na Independência ao abrigo da secção 90(a), (b), (c) ou (f) ou da secção 91 da Constituição, ou por ter sido registado ao abrigo da secção 3(2) da Citizenship Act?",
              "anyOf": "ancestor",
              "note": "Esta é a via por progenitor, apresentada no Formulário D.2. Um progenitor nascido na Federação depois de 1983 pode qualificá-lo. Não o qualifica um progenitor que só se tornou cidadão por registo por casamento, naturalização, investimento ou pela própria secção 3A."
            },
            {
              "id": "grandparent-qualifies",
              "text": "Pelo menos um dos seus avós se tornou cidadão de São Cristóvão e Névis na Independência ao abrigo da secção 90(a) ou (b) da Constituição, por exemplo um avô nascido em São Cristóvão e Névis, ou nascido fora do país, filho de um progenitor lá nascido?",
              "anyOf": "ancestor",
              "note": "Esta é a via por avô ou avó, apresentada no Formulário D.1. O seu progenitor não precisa de deter nem de ter detido a cidadania. Presume-se que um avô nascido na Federação antes de 19 de setembro de 1983 detinha o estatuto de British citizen ou de British Dependent Territories citizen que a secção exige, e a sua certidão de nascimento da Federação é aceite como prova desse estatuto."
            },
            {
              "id": "records",
              "text": "Pode reunir o dossiê de linhagem: a sua própria certidão de nascimento com os nomes de ambos os pais, a certidão de nascimento de cada progenitor da linha e, num pedido por avô ou avó, a certidão de nascimento do avô ou da avó, um registo de cada mudança de nome na linha, o seu passaporte atual ou documento nacional de identidade, duas fotografias tipo passe dos últimos seis meses e certificados de registo criminal dos países onde viveu?",
              "dependsIf": "no",
              "note": "A Regulation 10 das Regulations de 2026 estabelece a lista de documentos, e o ónus de provar a linhagem recai sempre sobre o requerente: o Ministério não aceita uma afirmação de descendência sem suporte documental. A taxa é de XCD 1,350, não reembolsável em qualquer circunstância, e o pedido não é tratado como recebido até a taxa ser paga."
            }
          ],
          "anyGroups": {
            "ancestor": {
              "note": "É necessário pelo menos um antepassado qualificado: um progenitor pelos fundamentos das secções 90, 91 ou 3(2), ou um avô ou avó ao abrigo da secção 90(a) ou (b). A Regulation 8(4) das Regulations de 2026 exclui os antepassados que só se tornaram cidadãos por registo ao abrigo da secção 92 da Constituição, por naturalização ao abrigo da secção 6 da Act, por investimento ao abrigo da secção 3(5) ou ao abrigo da própria secção 3A."
            }
          }
        },
        {
          "id": "investment",
          "name": "Cidadania por investimento",
          "source": "Guia de São Cristóvão e Névis, «Opções de cidadania direta de São Cristóvão e Névis»",
          "summary": "Cidadania direta por investimento ao abrigo da Saint Christopher and Nevis Citizenship Act e das S.R.O. n.os 20 e 43 de 2024, administrada pela Citizenship by Investment Unit, entidade estatutária: uma contribuição Sustainable Island State Contribution ou Public Benefit Option de US$250,000, ou imóveis aprovados a partir de US$325,000 (promotor/condomínio) ou US$600,000 (moradia unifamiliar) com uma detenção de sete anos: a admissão de novos processos encerra em 31 de janeiro de 2029 e o programa termina em 1 de janeiro de 2030.",
          "openWhy": "São Cristóvão e Névis concede nacionalidade direta após aprovação, em vez de residência faseada, e a Secção 93 da Constituição de 1983 protege expressamente a dupla cidadania, pelo que os requerentes não são obrigados a renunciar às nacionalidades existentes nem compelidos a entregar passaportes estrangeiros; não é actualmente aplicado qualquer requisito de residência física. No final de novembro de 2026, a Federação anunciou um encerramento estruturado acordado com a UE: serão recebidos novos dossiês até 31 de janeiro de 2029, o processamento dos processos apresentados concluir-se-á até 31 de dezembro de 2029 e o programa terminará permanentemente em 1 de janeiro de 2030: os cidadãos existentes não são afectados, e a política oficial proíbe descontos nas taxas ou preços reduzidos durante a transição.",
          "questions": [
            {
              "id": "inv-sisc",
              "text": "Pode efectuar a Sustainable Island State Contribution (SISC) de US$250,000 (abrangendo um requerente isolado ou uma família de até quatro pessoas, com acréscimos escalonados para dependentes adicionais)?",
              "anyOf": "investment",
              "note": "A SISC substituiu o extinto Sustainable Growth Fund (SGF) e exige um pagamento não reembolsável de US$250,000 ao Federal Consolidated Fund, abrangendo um requerente isolado ou uma família de até quatro pessoas, com acréscimos escalonados para dependentes adicionais. Citar o extinto SGF ou os preços familiares anteriores a 2024 é um dos erros identificados no guia."
            },
            {
              "id": "inv-pbo",
              "text": "Pode efectuar a contribuição Public Benefit Option (PBO) de, pelo menos, US$250,000 para um Public Benefit Project designado pelo governo?",
              "anyOf": "investment",
              "note": "A Public Benefit Option exige uma contribuição mínima não reembolsável de US$250,000 para um Public Benefit Project designado pelo governo em infra-estruturas locais, habitação ou indústria nacional."
            },
            {
              "id": "inv-real-estate",
              "text": "Pode adquirir imóveis aprovados pelo limiar aplicável, US$325,000 para Developer's Real Estate ou uma unidade de condomínio privado aprovada, ou US$600,000 para uma moradia privada unifamiliar, e manter a propriedade durante sete anos completos?",
              "anyOf": "investment",
              "note": "Ambos os escalões imobiliários têm um requisito obrigatório de detenção de sete anos antes da revenda, ao abrigo da S.R.O. n.º 43 de 2024."
            },
            {
              "id": "agent-interview-biometrics",
              "text": "Consegue apresentar o dossiê exclusivamente através de um Authorised Agent local licenciado pela CIU, e podem o requerente principal e os dependentes elegíveis com 16 anos ou mais realizar as entrevistas obrigatórias e o registo biométrico?",
              "dependsIf": "no",
              "note": "Todos os dossiês têm de ser apresentados exclusivamente através de um Authorised Agent local licenciado pela CIU; a apresentação directa pelo próprio não está disponível. A CIU estatutária aplica uma diligência devida reforçada, entrevistas obrigatórias para o requerente principal e os dependentes elegíveis com 16 anos ou mais, e registo biométrico obrigatório. A documentação de suporte abrange documentos de identidade e de estado civil (com progenitores elegíveis a partir dos 55 anos ao abrigo das alterações de 2024), certificados de registo criminal e provas verificadas da origem dos fundos."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "O programa exige pelo menos uma de três vias de investimento ao abrigo das S.R.O. n.os 20 e 43 de 2024: uma Sustainable Island State Contribution de US$250,000, uma contribuição Public Benefit Option de US$250,000, ou imóveis aprovados a partir de US$325,000 (promotor/condomínio) ou US$600,000 (moradia unifamiliar) com uma detenção de sete anos. Sem uma dessas vias, o guia não identifica qualquer via de investimento."
            }
          }
        }
      ]
    },
    {
      "id": "sweden",
      "name": "Suécia",
      "guide": "../sweden.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência e conservação aos 22 anos (Secções 2 e 14)",
          "source": "Guia de Suécia, «Descendência: filiação na Secção 2, conservação entre os 18 e os 22 anos e recuperação na UE»",
          "summary": "Cidadania sueca por descendência ao abrigo da Secção 2 da Lei da Cidadania (Lag (2001:82)), transmitida à nascença por um progenitor sueco, incondicionalmente para nascimentos em ou após 1 de abril de 2015, sujeita a perda automática aos 22 anos ao abrigo da Secção 14 para cidadãos nascidos no estrangeiro que nunca residiram na Suécia nem estabeleceram afinidade, com uma via restrita de recuperação ao abrigo do direito da UE acrescentada em 6 de junho de 2026.",
          "openWhy": "Ao abrigo da Secção 2 da Lag (2001:82), desde 1 de abril de 2015, qualquer criança com pelo menos um progenitor cidadão sueco recebe automaticamente a cidadania sueca à nascença, independentemente do país de nascimento ou do casamento dos progenitores, e a Suécia permite a dupla e múltipla cidadania desde 1 de julho de 2001. Os cidadãos nascidos no estrangeiro conservam essa cidadania após os 22 anos residindo na Suécia, estabelecendo afinidade (samhörighet), vivendo sete anos noutro país nórdico, ou apresentando o pedido de conservação isento de taxas entre os 18 e os 22 anos.",
          "questions": [
            {
              "id": "parent-swedish",
              "text": "Pelo menos um dos seus progenitores detinha a cidadania sueca quando o senhor nasceu?",
              "failIf": "no",
              "note": "A Secção 2 transmite a cidadania sueca de um progenitor à nascença; o guia não identifica qualquer via directa através de avós. O que importa é o estatuto do próprio progenitor à data do nascimento, incluindo se a posição do progenitor sobreviveu à regra dos 22 anos da Secção 14."
            },
            {
              "id": "pre-2015-father-bar",
              "text": "Nasceu fora da Suécia antes de 1 de abril de 2015, filho de pai sueco não casado e de mãe estrangeira?",
              "showIf": {
                "q": "parent-swedish",
                "is": "yes"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "Antes de 1 de abril de 2015, uma mãe sueca transmitia a cidadania automaticamente, ao passo que uma criança nascida fora da Suécia, filha de pai sueco não casado e de mãe estrangeira, não adquiria automaticamente a nacionalidade sueca à nascença. A transmissão automática neutra quanto ao género a partir de um pai sueco não casado no estrangeiro entrou em vigor em 1 de abril de 2015 ao abrigo da Secção 2: se qualquer outro fundamento se aplica a um caso anterior a 2015 é um facto que uma sociedade de advogados tem de verificar face às regras em vigor à data do nascimento."
            },
            {
              "id": "retention-22",
              "text": "Nasceu fora da Suécia e nunca residiu na Suécia nem passou tempo no país demonstrando afinidade (samhörighet: estadias prolongadas ou visitas mais curtas regulares)? Nesse caso, conservou a cidadania sueca após os 22 anos, vivendo na Suécia antes dos 22 anos, residindo pelo menos sete anos na Dinamarca, na Finlândia, na Islândia ou na Noruega, ou apresentando o pedido de conservação isento de taxas (Ansökan om att få behålla svenskt medborgarskap) estritamente entre os 18 e os 22 anos? Responda Sim se nasceu na Suécia, viveu na Suécia ou estabeleceu afinidade, detém apenas a cidadania sueca e ficaria apátrida em caso de perda, ou ainda tem menos de 22 anos.",
              "showIf": {
                "q": "parent-swedish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Ao abrigo da Secção 14, uma pessoa nascida fora da Suécia que nunca residiu na Suécia e nunca passou tempo no país em circunstâncias que demonstrem afinidade perde automaticamente a cidadania sueca ao atingir os 22 anos, salvo se a perda causar apatridia ou se a pessoa tiver vivido pelo menos sete anos na Dinamarca, na Finlândia, na Islândia ou na Noruega. Viagens breves e irregulares raramente satisfazem por si só a samhörighet, e o Migrationsverket não aceita pedidos de conservação antes do 18.º aniversário nem depois do 22.º. Contudo, a reforma de 6 de junho de 2026 abriu um canal restrito de recuperação para pessoas que perderam a cidadania aos 22 anos quando a perda produziu consequências desproporcionadas ao abrigo do direito da UE para elas ou para familiares na Suécia ou noutro Estado membro da UE: o Migrationsverket avalia estritamente as circunstâncias existentes até ao 22.º aniversário, pelo que saber se esse canal se adequa é um facto que uma sociedade de advogados tem de verificar."
            },
            {
              "id": "records",
              "text": "Pode documentar o pedido com registos do Registo da População Sueco (Skatteverket) ou documentação de passaporte anterior que prove a cidadania sueca do seu progenitor à data do seu nascimento, e a sua certidão de nascimento completa (acrescida da certidão de casamento dos seus progenitores, no caso de uma linha paterna anterior a 1 de abril de 2015)?",
              "dependsIf": "no",
              "note": "A verificação de um processo sueco de descendência ou de conservação depende de registos do Registo da População Sueco (Skatteverket) ou de documentação de passaporte anterior que prove a cidadania sueca do progenitor à nascença, da certidão de nascimento completa do requerente e da certidão de casamento dos progenitores quando se avalia um nascimento paterno anterior a 1 de abril de 2015. Os requerentes da conservação apresentam cópias certificadas do passaporte ou de documentos de identidade e prova da cidadania, sem taxa de pedido; os requerentes da recuperação após os 22 anos têm de reunir registos datados anteriores aos 22 anos que evidenciem um impacto desproporcionado ao abrigo do direito da UE."
            }
          ]
        }
      ]
    },
    {
      "id": "switzerland",
      "name": "Suíça",
      "guide": "../switzerland.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Naturalização facilitada para cônjuges (Artigo 21)",
          "source": "Guia de Suíça, «Casamento: naturalização facilitada do Artigo 21 na Suíça e no estrangeiro»",
          "summary": "Naturalização facilitada federal ao abrigo do Artigo 21 da SCA para cônjuges de cidadãos suíços, em duas vias: na Suíça, três anos de união matrimonial acrescidos de cinco anos de residência na Suíça; no estrangeiro, seis anos de união matrimonial acrescidos de laços estreitos com a Suíça.",
          "openWhy": "O Artigo 21 da Lei da Cidadania Suíça (SCA) e a Portaria SR 141.01 conferem ao cônjuge estrangeiro de um cidadão suíço uma via de naturalização facilitada. Residir na Suíça, o cônjuge tem de ter sido casado e ter vivido em união matrimonial estável com o cidadão suíço durante pelo menos três anos e ter residido na Suíça durante um total de cinco anos, incluindo a totalidade dos doze meses imediatamente anteriores ao pedido, com integração bem-sucedida (proficiência B1 oral e A2 escrita em alemão, francês ou italiano, entre outros requisitos). Residir no estrangeiro, o cônjuge tem de ter sido casado e ter vivido em união matrimonial durante pelo menos seis anos e provar laços estreitos com a Suíça. A Suíça permite a dupla cidadania sem restrições desde 1 de janeiro de 1992.",
          "questions": [
            {
              "id": "spouse-eligible",
              "text": "O seu cônjuge já detinha a cidadania suíça quando se casaram, ou seja, não a adquiriu por naturalização ordinária após o casamento, e o seu cônjuge ainda está vivo?",
              "failIf": "no",
              "note": "Em ambas as vias do Artigo 21, a naturalização facilitada está geralmente excluída quando o cônjuge suíço adquiriu a cidadania suíça por naturalização ordinária após a celebração do casamento, ou quando o cônjuge suíço faleceu antes da apresentação do pedido."
            },
            {
              "id": "lives-in-switzerland",
              "text": "Vive na Suíça com o seu cônjuge suíço?",
              "note": "O Artigo 21 funciona em duas vias consoante a residência: uma via interna para cônjuges que residem na Suíça e uma via no estrangeiro para cônjuges que residem fora do país. As condições diferem, pelo que as perguntas seguintes seguem a via em que se encontra."
            },
            {
              "id": "union-three-years",
              "text": "Está casado e vive em união matrimonial estável com o seu cônjuge suíço há pelo menos três anos?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "failIf": "no",
              "note": "A via interna (Artigo 21(1)) exige pelo menos três anos de casamento e de união matrimonial estável, juntamente com o requisito de residência na Suíça."
            },
            {
              "id": "residence-five-years",
              "text": "Residiu na Suíça durante um total de cinco anos, incluindo a totalidade dos doze meses imediatamente anteriores ao pedido?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "failIf": "no",
              "note": "O Artigo 21(1) exige cinco anos no total de residência na Suíça, e os doze meses imediatamente anteriores ao pedido têm de ser passados integralmente na Suíça."
            },
            {
              "id": "integration",
              "text": "Pode provar uma integração bem-sucedida: respeito pela ordem pública e pelos valores constitucionais, proficiência B1 oral e A2 escrita em alemão, francês ou italiano, e participação económica sem assistência social não reembolsada durante os três anos anteriores?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Os requerentes da via interna têm de provar uma integração bem-sucedida ao abrigo da Portaria SR 141.01, incluindo os níveis linguísticos B1 oral e A2 escrito numa língua nacional suíça e autossuficiência económica. Os dossiês de suporte combinam declarações de casamento e de união matrimonial, autorizações de residência, credenciais linguísticas, extractos de registo criminal, de execução de dívidas e de conformidade fiscal, e referências de integração."
            },
            {
              "id": "union-six-years",
              "text": "Está casado e vive em união matrimonial com o seu cônjuge suíço há pelo menos seis anos?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "no"
              },
              "failIf": "no",
              "note": "A via no estrangeiro (Artigo 21(2)) exige pelo menos seis anos de casamento e de união matrimonial para um cônjuge que resida fora da Suíça."
            },
            {
              "id": "close-ties",
              "text": "Pode provar laços estreitos com a Suíça: visitas regulares, competência numa língua nacional suíça, familiaridade com a sociedade suíça e contactos suíços activos?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "no"
              },
              "dependsIf": "no",
              "note": "O Artigo 21(2) assenta em laços estreitos comprováveis com a Suíça, juntamente com os seis anos de união matrimonial; os dossiês de suporte combinam declarações de casamento e de união matrimonial, registos dos laços estreitos, credenciais linguísticas e extractos de conformidade."
            }
          ]
        }
      ]
    },
    {
      "id": "trinidad-and-tobago",
      "name": "Trinidad e Tobago",
      "guide": "../trinidad-and-tobago.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Secção 17(3), com a redacção dada em 2025)",
          "source": "Guia de Trinidad e Tobago, «Cidadania constitucional por descendência (Secção 17(3))»",
          "summary": "Cidadania por descendência ao abrigo da Secção 17(3) da Constituição e da Secção 5 da Lei da Cidadania (Citizenship Act) (Cap. 1:50), com o âmbito alargado pela Lei de Alteração da Constituição de 2025 (Constitution (Amendment) Act, 2025) (Lei n.º 6 de 2025, em vigor desde 10 de outubro de 2025): uma pessoa nascida no estrangeiro em ou após 1 de agosto de 1976 reúne os requisitos quando um progenitor ou um avô detinha a cidadania de Trinidad e Tobago à data do seu nascimento, incluindo cidadania por descendência. Não existe via para bisnetos.",
          "openWhy": "Ao abrigo da Secção 17(3) da Constituição, com a redacção dada pela Lei n.º 6 de 2025, qualquer pessoa nascida fora de Trinidad e Tobago em ou após 1 de agosto de 1976 pode adquirir cidadania por descendência se pelo menos um progenitor ou avô era cidadão de Trinidad e Tobago à data de nascimento do requerente; como a Lei de 2025 eliminou a anterior barreira da expressão “otherwise than by descent”, um progenitor ou avô elegível que detinha ele próprio cidadania por descendência pode agora transmitir o estatuto dentro do âmbito geracional permitido. O reconhecimento formal assume a forma de um certificado de cidadania concedido pelo Ministro ao abrigo da Secção 5 alterada do Cap. 1:50, não é exigida residência em Trinidad e Tobago, e a dupla cidadania está protegida para cidadãos por nascimento ou por descendência ao abrigo da Lei n.º 8 de 1988.",
          "questions": [
            {
              "id": "parent-or-grandparent-citizen",
              "text": "Pelo menos um dos seus progenitores ou avós detinha a cidadania de Trinidad e Tobago à data em que o senhor nasceu (incluindo cidadania que eles próprios detinham por descendência)?",
              "failIf": "no",
              "note": "A Secção 17(3) avalia o estatuto do antepassado no momento do nascimento do requerente: se o antepassado tinha renunciado à nacionalidade ou ainda não tinha adquirido a cidadania antes dessa data de nascimento, a elegibilidade falha. O texto alterado está deliberadamente confinado a progenitores e avós: os bisnetos não têm qualquer via constitucional ou legal de descendência ao abrigo da Lei n.º 6 de 2025."
            },
            {
              "id": "born-after-1976",
              "text": "Nasceu fora de Trinidad e Tobago em ou após 1 de agosto de 1976?",
              "failIf": "no",
              "note": "A Secção 17(3) aplica-se a nascimentos no estrangeiro em ou após 1 de agosto de 1976, a data de entrada em vigor da Constituição Republicana de Trinidad e Tobago. Os nascimentos anteriores a essa data ficam fora da disposição sobre descendência indicada no guia."
            },
            {
              "id": "records",
              "text": "Pode documentar o pedido com registos civis vitais ininterruptos que liguem todas as gerações, certidões de nascimento oficiais e registos de casamento ou de alteração de nome que o liguem ao progenitor ou avô transmissor, acrescidos de prova documental de que o antepassado detinha a cidadania de Trinidad e Tobago à data em que o senhor nasceu?",
              "dependsIf": "no",
              "note": "A documentação de suporte centra-se em registos civis vitais ininterruptos que ligam todas as gerações, juntamente com prova documental de que o antepassado detinha a cidadania de Trinidad e Tobago à data em que o requerente nasceu. As apresentações prescritas podem ser efectuadas por um progenitor responsável, tutor ou avô em nome de um menor, ou directamente pelo requerente ao atingir a maioridade legal; os requerentes no estrangeiro apresentam os processos através das embaixadas ou consulados de Trinidad e Tobago no estrangeiro, enquanto os requerentes nas ilhas se dirigem à Immigration Division e ao Ministry of National Security."
            }
          ]
        }
      ]
    },
    {
      "id": "tunisia",
      "name": "Tunísia",
      "guide": "../tunisia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade de origem por filiação (Artigo 6)",
          "source": "Guia de Tunísia, «Filiação na geração dos progenitores (Artigo 6) e contexto da residência ordinária»",
          "summary": "Nacionalidade tunisina de origem ao abrigo do Artigo 6 (Nouveau) do Código da Nacionalidade, com a redacção dada pela Lei n.º 2010-55, para qualquer criança nascida na Tunísia ou no estrangeiro, filha de pai tunisino ou de mãe tunisina: a descendência opera estritamente na geração dos progenitores, documentada através da transcrição consular do nascimento.",
          "openWhy": "O Artigo 6 (Nouveau) do Código da Nacionalidade Tunisino, alterado pela Lei n.º 2010-55 em 1 de dezembro de 2010, confere a nacionalidade tunisina de origem (nationalité d’origine par filiation) em igualdade através de um pai tunisino ou de uma mãe tunisina, quer a criança nasça na Tunísia quer no estrangeiro. Ao abrigo do Artigo 30 (Nouveau, Lei n.º 75-79), não existe regra de autorização prévia nem perda automática da nacionalidade tunisina quando um tunisino se naturaliza no estrangeiro; a perda só pode ocorrer por decreto presidencial. A Tunísia não oferece nem um visto dourado nem uma via de cidadania por investimento.",
          "questions": [
            {
              "id": "parent-tunisian",
              "text": "Pelo menos um dos seus progenitores era nacional tunisino?",
              "failIf": "no",
              "note": "A elegibilidade termina no escalão dos progenitores: o Artigo 6 abrange o filho de pai tunisino ou de mãe tunisina, e a lei tunisina não prevê uma via autónoma através de avós. Sem um progenitor tunisino, o guia não identifica qualquer via de descendência."
            },
            {
              "id": "chain-documented",
              "text": "Se a sua ligação à Tunísia passa por um avô, a cidadania tunisina do progenitor intermédio foi previamente documentada e transcrita? (Responda Sim se o seu progenitor é directamente o nacional tunisino.)",
              "showIf": {
                "q": "parent-tunisian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Um neto nascido no estrangeiro não pode reclamar com base no processo de um avô tunisino, salvo se a cidadania tunisina do progenitor intermédio for previamente documentada e transcrita."
            },
            {
              "id": "records",
              "text": "Pode concluir a transcrição consular do nascimento (transcription d’acte de naissance) com uma certidão de nascimento estrangeira completa (apostilada ou legalizada e traduzida quando exigido), um extracto de nascimento tunisino juntamente com o cartão de identidade nacional tunisino (CIN) ou o passaporte do seu progenitor tunisino, e a certidão de casamento dos seus progenitores ou registos de filiação de estado civil reconhecidos?",
              "dependsIf": "no",
              "note": "A transcrição consular do nascimento assenta na certidão de nascimento estrangeira completa do requerente, no extracto de nascimento tunisino e no CIN ou passaporte do progenitor tunisino, e na certidão de casamento dos progenitores ou em registos de filiação de estado civil reconhecidos. Um aviso do guia: ao abrigo do Artigo 32, um cidadão tunisino empregado na função pública ou nas forças armadas de um Estado estrangeiro perde a nacionalidade tunisina por decreto se permanecer nesse cargo mais de um mês após uma injunção oficial do governo tunisino que ordene a demissão."
            }
          ]
        }
      ]
    },
    {
      "id": "turkey",
      "name": "Turquia",
      "guide": "../turkey.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Artigo 7)",
          "source": "Guia de Turquia, «Cidadania por descendência através da filiação (Lei 5901, Artigo 7)»",
          "summary": "Cidadania turca por descendência ao abrigo do Artigo 7 da Lei da Cidadania Turca n.º 5901: uma criança nascida na Turquia ou no estrangeiro, filha de mãe ou pai turco, é automaticamente turca à nascença, com um passo adicional de paternidade legal (soy bağı) para uma criança nascida fora do casamento, filha de pai turco e de mãe estrangeira.",
          "openWhy": "Ao abrigo do Artigo 7(1) da Lei n.º 5901, uma criança nascida na Turquia ou no estrangeiro dentro do casamento, filha de mãe ou pai turco, é automaticamente turca à nascença, tal como uma criança nascida fora do casamento, filha de mãe turca e de pai estrangeiro, ao abrigo do Artigo 7(2). A dupla cidadania é plenamente permitida ao abrigo dos Artigos 3 e 44, desde que os cidadãos turcos comuniquem qualquer nova nacionalidade, com prova documental, ao NVI ou a um consulado turco.",
          "questions": [
            {
              "id": "parent-turkish",
              "text": "Pelo menos um dos seus progenitores era cidadão turco quando o senhor nasceu?",
              "failIf": "no",
              "note": "O Artigo 7 transmite a cidadania turca de uma mãe ou de um pai turco à nascença. Sem um progenitor turco, a via restante indicada no guia é o programa excepcional de cidadania por investimento ao abrigo do Artigo 12(1)(b), não a descendência."
            },
            {
              "id": "paternity-established",
              "text": "Se o seu pedido passa por um pai turco e o senhor nasceu fora do casamento, a paternidade legal (soy bağı) foi estabelecida através de reconhecimento (tanıma), casamento subsequente dos seus progenitores ou decisão judicial? (Responda Sim se o seu pedido passa por uma mãe turca, ou se nasceu dentro do casamento.)",
              "showIf": {
                "q": "parent-turkish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Ao abrigo do Artigo 7(3), uma criança nascida fora do casamento, filha de pai turco e de mãe estrangeira, só adquire a cidadania turca depois de a paternidade legal (soy bağı) ser estabelecida através de reconhecimento (tanıma), casamento subsequente ou decisão judicial. Presumir que a descendência paterna fora do casamento ocorre automaticamente é um dos modos de insucesso identificados no guia."
            },
            {
              "id": "records",
              "text": "Pode documentar o pedido com uma certidão de nascimento estrangeira apostilada e traduzida para turco, o T.C. Kimlik Kartı ou nüfus kaydı (registo civil) do seu progenitor turco, e registos de casamento ou de paternidade?",
              "dependsIf": "no",
              "note": "O registo através do NVI ou de um consulado turco exige uma certidão de nascimento estrangeira apostilada e traduzida para turco, o T.C. Kimlik Kartı / nüfus kaydı do progenitor turco, e registos de casamento ou de paternidade."
            }
          ]
        },
        {
          "id": "investment",
          "name": "Cidadania excepcional por investimento (Artigo 12(1)(b))",
          "source": "Guia de Turquia, «Cidadania excepcional por investimento (Artigo 12(1)(b) e Artigo 20 do Regulamento)»",
          "summary": "Cidadania excepcional por investimento ao abrigo do Artigo 12(1)(b) da Lei n.º 5901 e do Artigo 20 do Regulamento de Execução: US$400,000 em imóveis elegíveis, US$500,000 em capital fixo, depósitos, obrigações, participações em fundos ou fundos de pensões privados, ou a criação de 50 postos de trabalho, sempre sujeita a uma decisão presidencial discricionária.",
          "openWhy": "Os investidores estrangeiros que superem a verificação de segurança nacional e de ordem pública podem requerer a cidadania excepcional ao abrigo do Artigo 12(1)(b) da Lei n.º 5901, abrangendo um cônjuge e filhos menores de 18 anos, com base num investimento elegível certificado por um Certificado de Conformidade (Uygunluk Belgesi) emitido pelo ministério ou regulador supervisor, juntamente com uma autorização de residência de curta duração para investidores ao abrigo do Artigo 31(1)(j) da Lei 6458. A aprovação final é sempre uma decisão presidencial discricionária, nunca automática, e os limiares constam de regulamento executivo e podem ser alterados por Decisão Presidencial.",
          "questions": [
            {
              "id": "inv-real-estate",
              "text": "Investiu pelo menos US$400,000 (ou o equivalente em moeda estrangeira) em imóveis turcos elegíveis, com uma anotação de não venda por três anos?",
              "anyOf": "investment",
              "note": "Os imóveis elegíveis exigem pelo menos US$400,000 atestados pelo Ministério do Ambiente, da Urbanização e das Alterações Climáticas, um relatório oficial de avaliação, um recibo bancário de compra de moeda estrangeira (Döviz Alım Belgesi) e uma anotação de não venda por três anos na escritura (ou um contrato de promessa de compra e venda autenticado com US$400,000 pagos antecipadamente)."
            },
            {
              "id": "inv-500k",
              "text": "Investiu pelo menos US$500,000 numa das vias financeiras ou de capital: capital fixo, um depósito bancário mantido por três anos em bancos turcos, obrigações do Estado turco mantidas por três anos, participações em fundos REIT ou de capital de risco mantidas por três anos, ou fundos do Sistema de Pensões Privado (BES) mantidos por três anos?",
              "anyOf": "investment",
              "note": "Cinco vias partilham um mínimo de US$500,000: capital fixo (Ministério da Indústria e da Tecnologia); um depósito bancário mantido por três anos em bancos turcos (BDDK); obrigações do Estado turco mantidas por três anos (Ministério do Tesouro e das Finanças); participações em fundos REIT ou de capital de risco mantidas por três anos (SPK); e fundos do Sistema de Pensões Privado (BES) mantidos por três anos em fundos designados pela SEDDK."
            },
            {
              "id": "inv-jobs",
              "text": "Criou pelo menos 50 postos de trabalho na Turquia?",
              "anyOf": "investment",
              "note": "A criação de pelo menos 50 postos de trabalho (Ministério do Trabalho e da Segurança Social) também reúne os requisitos ao abrigo do Artigo 20 do Regulamento."
            },
            {
              "id": "property-type",
              "text": "Se a sua via é imobiliária: o imóvel detém propriedade em condomínio (kat mülkiyeti), servidão de construção (kat irtifakı), ou é um terreno urbanizado com um edifício existente, em vez de terreno bruto (boş arsa/arazi) ou terreno agrícola (tarla)?",
              "showIf": {
                "q": "inv-real-estate",
                "is": "yes"
              },
              "failIf": "no",
              "note": "A Decisão Presidencial n.º 7938 (em vigor desde 12 de dezembro de 2023) restringiu os imóveis elegíveis à propriedade em condomínio (kat mülkiyeti), à servidão de construção (kat irtifakı) ou a terreno urbanizado com um edifício existente, excluindo terreno bruto e agrícola. Adquirir terreno excluído, ou violar a anotação de três anos, é um dos modos de insucesso identificados no guia."
            },
            {
              "id": "conformity-and-discretion",
              "text": "Pode obter o Certificado de Conformidade (Uygunluk Belgesi) do ministério ou regulador supervisor e uma autorização de residência de curta duração para investidores ao abrigo do Artigo 31(1)(j) da Lei 6458, com registos de estado civil e de verificação apostilados para decisão presidencial?",
              "dependsIf": "no",
              "note": "As apresentações exigem um Certificado de Conformidade (Uygunluk Belgesi), uma autorização de residência de curta duração para investidores (Artigo 31(1)(j) da Lei 6458) e registos de estado civil e de verificação apostilados, sem prazo legal de processamento. Tratar um investimento de US$400,000 ou US$500,000 como uma concessão garantida falha: ao abrigo do Artigo 12(1)(b), a cidadania excepcional é concedida estritamente por decisão presidencial discricionária após verificação de segurança, e os mínimos executivos podem ser alterados sem legislação parlamentar."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "A cidadania excepcional por investimento ao abrigo do Artigo 20 do Regulamento exige pelo menos um investimento elegível: US$400,000 em imóveis elegíveis com uma anotação de não venda por três anos; US$500,000 em capital fixo, um depósito bancário por três anos, obrigações do Estado por três anos, participações em fundos REIT ou de capital de risco por três anos, ou fundos de pensões privados BES por três anos; ou a criação de pelo menos 50 postos de trabalho. Sem um desses investimentos, o guia não identifica qualquer via de investimento."
            }
          }
        }
      ]
    },
    {
      "id": "uae",
      "name": "Emirados Árabes Unidos",
      "guide": "../uae.html",
      "routes": [
        {
          "id": "golden-visa",
          "name": "Visto Dourado e residência de longa duração (apenas residência, sem via de cidadania)",
          "source": "Guia de Emirados Árabes Unidos, «Categorias do Visto Dourado dos Emirados Árabes Unidos e de residência de longa duração»",
          "summary": "Apenas residência: os Emirados Árabes Unidos não oferecem, na prática, uma via de cidadania para nacionais estrangeiros, independentemente dos anos de residência. A categoria principal é o Visto Dourado de 10 anos, renovável e autopatrocinado, incluindo investimento imobiliário avaliado em 2 milhões de AED ou mais, juntamente com vistos de residência por emprego, constituição de empresa, ligação a imóvel e reforma.",
          "openWhy": "As autorizações de residência de longa duração, incluindo o Visto Dourado de 10 anos, conferem direitos renováveis de viver, trabalhar e estudar nos Emirados Árabes Unidos sem conferir a cidadania emiradense nem um passaporte emiradense, independentemente do número de anos que um nacional estrangeiro resida nos Emirados. O Visto Dourado permite que nacionais estrangeiros elegíveis vivam, trabalhem e estudem sem necessitarem de um empregador local ou de um patrocinador emiradense; os titulares podem patrocinar cônjuges, filhos de todas as idades e progenitores dependentes, e conservam um privilégio de ausência prolongada que permite estadias fora dos Emirados Árabes Unidos para além do limite de seis meses que normalmente cancela os vistos de residência comuns. Qualquer intermediário que apresente um Visto Dourado ou uma aquisição imobiliária como um passo para um passaporte emiradense deturpa a lei dos Emirados Árabes Unidos.",
          "questions": [
            {
              "id": "gv-real-estate",
              "text": "Detém imóveis nos Emirados Árabes Unidos com uma avaliação total de, pelo menos, 2 milhões de AED: imóveis concluídos, unidades em planta elegíveis de promotores aprovados, ou imóveis hipotecados que cumpram as regras oficiais de capital próprio (carteira individual ou combinada, com a propriedade conjunta entre cônjuges sujeita a regras de avaliação e de quotas)?",
              "anyOf": "category",
              "note": "Ao abrigo dos critérios do portal oficial do governo dos Emirados Árabes Unidos (u.ae) e do Dubai Land Department, os investidores imobiliários do Visto Dourado reúnem os requisitos detendo imóveis que cumpram o limiar de avaliação de 2 milhões de AED nas condições indicadas."
            },
            {
              "id": "gv-other-categories",
              "text": "Enquadra-se noutra categoria do Visto Dourado: investidor público ou em fundos, fundador de empresa ou empresário, ou talento especializado ou profissional qualificado titular de um contrato de trabalho elegível e de um grau académico (com os limiares financeiros e salariais exactos definidos por directivas federais e dos emirados e verificados através das tabelas da ICP, da GDRFA ou da DLD antes da apresentação)?",
              "anyOf": "category",
              "note": "Categorias distintas do Visto Dourado abrangem investidores públicos e em fundos, fundadores de empresas e empresários, e talentos especializados ou profissionais qualificados. Como os limiares financeiros das vias de fundos públicos, salarial e de reforma são definidos por directivas federais e dos emirados e ajustados periodicamente, os limiares exactos não imobiliários são verificados directamente através das tabelas da ICP, da GDRFA ou da DLD antes da apresentação: o guia não indica valores fixos para eles."
            },
            {
              "id": "maintain-basis",
              "text": "Pode manter o fundamento elegível subjacente, imóvel, empresa ou contrato de trabalho, durante todo o período em que detiver a autorização de residência?",
              "dependsIf": "no",
              "note": "A residência nos Emirados Árabes Unidos permanece condicionada à manutenção do fundamento elegível na renovação e durante a validade: vender um imóvel elegível de 2 milhões de AED sem o substituir, dissolver uma empresa patrocinadora ou terminar um contrato de trabalho sem transitar para uma nova classe de visto faz com que o estatuto de residência caduque ou enfrente recusa de renovação."
            },
            {
              "id": "records",
              "text": "Pode documentar a apresentação com um passaporte válido, escrituras oficiais de imóveis ou cartas de capital próprio de promotor/banco (para autorizações ligadas a imóveis), graus universitários e contratos de trabalho autenticados ou licenças comerciais, certidões de casamento e de nascimento autenticadas para patrocínio familiar, uma aprovação de aptidão médica dos Emirados Árabes Unidos, registo biométrico do Emirates ID e cobertura de seguro de saúde elegível?",
              "dependsIf": "no",
              "note": "Os processos de residência nos Emirados Árabes Unidos assentam em passaportes válidos, escrituras oficiais de imóveis ou cartas de capital próprio de promotor/banco, graus universitários e contratos de trabalho autenticados ou licenças comerciais, certidões de casamento e de nascimento autenticadas para patrocínio familiar, aprovações de aptidão médica dos Emirados Árabes Unidos, registo biométrico do Emirates ID e cobertura de seguro de saúde elegível."
            }
          ],
          "anyGroups": {
            "category": {
              "note": "O Visto Dourado exige o enquadramento em pelo menos uma categoria: investimento imobiliário avaliado em 2 milhões de AED ou mais, ou outra categoria, como investidor público ou em fundos, fundador de empresa ou empresário, ou talento especializado ou profissional qualificado. Sem uma dessas categorias, o guia identifica apenas os vistos comuns de residência por emprego, constituição de empresa, ligação a imóvel e reforma: todos apenas de residência, nunca de cidadania."
            }
          }
        }
      ]
    },
    {
      "id": "ukraine",
      "name": "Ucrânia",
      "guide": "ukraine.html",
      "routes": [
        {
          "id": "territorial-origin",
          "name": "Cidadania por origem territorial (Artigo 8)",
          "source": "Guia de Ucrânia, «Cidadania por origem territorial e estatuto duplo regulado»",
          "summary": "Cidadania ucraniana para pessoas com raízes familiares ou pessoais em território ucraniano antes de 24 de agosto de 1991. Desde 16 de janeiro de 2026, os requerentes adultos têm de passar em três exames estatais presencialmente na Ucrânia.",
          "openWhy": "O Artigo 8 da Lei da Cidadania da Ucrânia permite que pessoas com raízes territoriais familiares ou pessoais anteriores a 24 de agosto de 1991 reclamem a cidadania ucraniana por origem territorial, contornando as regras comuns de residência plurianual. Ao abrigo da Lei n.º 4502-IX, em vigor desde 16 de janeiro de 2026, e da Resolução do Conselho de Ministros n.º 1412, os cidadãos de Estados parceiros listados, incluindo os Estados Unidos, apresentam uma declaração de reconhecimento em vez de renunciarem à sua nacionalidade existente.",
          "questions": [
            {
              "id": "territorial-link",
              "text": "O senhor, ou um progenitor, avô ou bisavô seu, nasceu ou residiu permanentemente antes de 24 de agosto de 1991 em território que se tornou a Ucrânia, ou numa formação estatal ucraniana histórica listada?",
              "failIf": "no",
              "note": "O Artigo 8 define a elegibilidade através de laços territoriais históricos anteriores à independência da Ucrânia em 24 de agosto de 1991: o requerente, ou um progenitor, avô, bisavô, irmão germano ou meio-irmão, filho ou neto, tem de ter nascido ou residido permanentemente antes dessa data em território que se tornou a Ucrânia ou numa das formações estatais ucranianas históricas listadas. Sem esse laço anterior a 1991, a via da origem territorial não se abre."
            },
            {
              "id": "aggressor-citizenship",
              "text": "Detém a cidadania da Federação Russa?",
              "failIf": "yes",
              "note": "Detenção da cidadania de um Estado agressor, como a Federação Russa, é estritamente proibida ao abrigo do quadro da Lei n.º 4502-IX e desencadeia a perda da nacionalidade ucraniana, pelo que barra esta via independentemente do laço territorial."
            },
            {
              "id": "records",
              "text": "Pode documentar o laço territorial anterior a 1991 e a sua linhagem com registos arquivísticos ou civis de nascimento e de residência de cada geração?",
              "dependsIf": "no",
              "note": "Os pacotes probatórios centram-se em registos arquivísticos ou civis de nascimento e de residência que comprovam o laço territorial anterior a 24 de agosto de 1991, registos vitais de linhagem ininterrupta que ligam o requerente ao familiar elegível, os três certificados dos exames estatais e a declaração de reconhecimento, quando aplicável a cidadãos de Estados aprovados."
            },
            {
              "id": "exams-travel",
              "text": "Consegue deslocar-se presencialmente à Ucrânia para realizar os três exames estatais, língua ucraniana com nível mínimo B1, a Constituição da Ucrânia e história da Ucrânia, num centro de exames autorizado na Ucrânia?",
              "dependsIf": "no",
              "note": "A partir de 16 de janeiro de 2026, os requerentes adultos ao abrigo do Artigo 8 têm de passar em exames estatais de língua ucraniana (nível mínimo B1), da Constituição da Ucrânia e de história da Ucrânia. As autoridades oficiais confirmam que estes exames por computador não podem ser realizados em embaixadas ou consulados estrangeiros; os requerentes têm de se deslocar presencialmente a centros de exames autorizados na Ucrânia, apesar das condições de guerra em curso. A apresentação da declaração de reconhecimento nunca dispensa os três exames obrigatórios na Ucrânia."
            }
          ]
        }
      ]
    },
    {
      "id": "united-kingdom",
      "name": "Reino Unido",
      "guide": "united-kingdom.html",
      "routes": [
        {
          "id": "descent",
          "name": "Cidadania por descendência (Secção 2, British Nationality Act 1981)",
          "source": "Guia de Reino Unido, «British Nationality Act 1981: descendência na Secção 2 e Secções 3(2) e 3(5)»",
          "summary": "A cidadania britânica automática transmite-se apenas a uma geração nascida fora do Reino Unido: através de um progenitor que seja britânico por outro título que não a descendência. Não existe uma via geral de cidadania através de avós, e o visto UK Ancestry é um visto apenas para cidadãos da Commonwealth, não uma via de cidadania.",
          "openWhy": "Ao abrigo da Secção 2 do British Nationality Act 1981, qualquer pessoa nascida fora do Reino Unido em ou após 1 de janeiro de 1983 torna-se automaticamente cidadã britânica por descendência se pelo menos um progenitor era britânico por outro título que não a descendência à data do seu nascimento, e os adultos elegíveis requerem directamente um passaporte britânico utilizando registos civis de nascimento e prova do estatuto do progenitor no Reino Unido. A lei do Reino Unido permite livremente a dupla cidadania. Para além dessa única geração, operam apenas as disposições restritas de registo de menores de 18 anos das Secções 3(2) e 3(5).",
          "questions": [
            {
              "id": "parent-otherwise-than-by-descent",
              "text": "Pelo menos um dos seus progenitores era cidadão britânico por outro título que não a descendência quando o senhor nasceu, por exemplo nascido, adoptado, naturalizado ou registado no Reino Unido, em vez de nascido no estrangeiro filho de um progenitor britânico?",
              "openIf": "yes",
              "note": "O British Nationality Act 1981 divide os cidadãos entre os britânicos por outro título que não a descendência e os britânicos por descendência. Apenas um progenitor da classe dos britânicos por outro título que não a descendência transmite automaticamente a cidadania britânica a filhos nascidos fora do Reino Unido ao abrigo da Secção 2."
            },
            {
              "id": "parent-by-descent",
              "text": "Pelo menos um dos seus progenitores era cidadão britânico por descendência, nascido fora do Reino Unido filho de um progenitor britânico?",
              "showIf": {
                "q": "parent-otherwise-than-by-descent",
                "is": "no"
              },
              "failIf": "no",
              "note": "A cidadania britânica automática por descendência termina estritamente numa geração nascida fora do Reino Unido, e não existe uma via geral de cidadania através de avós: um avô nascido no Reino Unido, por si só, não confere a um neto adulto qualquer direito automático. O visto UK Ancestry de cinco anos não é uma via de cidadania e está restrito a cidadãos da Commonwealth (acrescidos dos British Overseas Citizens, BOTCs, BN(O)s e cidadãos do Zimbabué), pelo que um cidadão apenas dos Estados Unidos não é elegível para ele, salvo se detiver também um passaporte da Commonwealth."
            },
            {
              "id": "under-18-registration",
              "text": "A pessoa em causa tem menos de 18 anos, com três anos contínuos de residência no Reino Unido (ausências totais não superiores a 270 dias), quer pelo progenitor britânico por descendência, terminados antes do nascimento da criança, com um avô que era britânico por outro título que não a descendência (Secção 3(2)), quer pela criança e por ambos os progenitores imediatamente antes do pedido (Secção 3(5))?",
              "showIf": {
                "q": "parent-by-descent",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Quando uma criança nasce no estrangeiro filha de um progenitor britânico apenas por descendência, a transmissão automática termina. O registo ao abrigo das Secções 3(2) e 3(5) opera estritamente antes dos 18 anos, e ambas as disposições exigem três anos contínuos de residência no Reino Unido, com ausências totais limitadas a 270 dias; ambas as vias encerram permanentemente aos 18 anos."
            },
            {
              "id": "records",
              "text": "Pode documentar o pedido com registos civis de nascimento e prova do estatuto britânico do progenitor no momento relevante?",
              "dependsIf": "no",
              "note": "Os adultos elegíveis ao abrigo da Secção 2 requerem directamente um passaporte britânico utilizando registos civis de nascimento e prova do estatuto do progenitor no Reino Unido. O registo ao abrigo da Secção 3(5) exige adicionalmente o consentimento escrito de ambos os progenitores e bom carácter a partir dos 10 anos."
            }
          ]
        }
      ]
    },
    {
      "id": "uruguay",
      "name": "Uruguai",
      "guide": "../uruguay.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade natural por descendência (Leis 16.021 e 19.362)",
          "source": "Guia de Uruguai, «Filhos e netos ao abrigo das Leis 16.021 e 19.362»",
          "summary": "Nacionalidade natural irrevogável ao abrigo da Lei n.º 16.021 e da Lei n.º 19.362 para filhos e netos nascidos no estrangeiro de uruguaios de nascimento, documentada pela inscrição do nascimento estrangeiro no Registo Civil do Uruguai (Libro de Extranjeros): não é necessária mudança para o Uruguai para uma cédula e um passaporte, embora o voto exija avecinamiento.",
          "openWhy": "Interpretando o Artigo 74 da Constituição, a Lei n.º 16.021 reconheceu os filhos nascidos no estrangeiro de uruguaios de nascimento como nacionais naturais, e a Lei n.º 19.362 (31 de dezembro de 2015) alargou o mesmo estatuto aos netos de uruguaios de nascimento. Uma vez formalmente inscrito o nascimento estrangeiro no Registo Civil do Uruguai (Libro de Extranjeros), o descendente pode requerer uma cédula de identidad uruguaia e um passaporte pela primeira vez junto da DNIC ou de um posto consular sem residir no Uruguai, e ao abrigo do Artigo 81 a nacionalidade natural é constitucionalmente irrevogável e nunca se perde por naturalização noutro país.",
          "questions": [
            {
              "id": "parent-or-grandparent-natural-born",
              "text": "Pelo menos um dos seus progenitores ou avós era uruguaio de nascimento?",
              "failIf": "no",
              "note": "O alcance geracional termina no nível dos netos: os bisnetos não adquirem estatuto automático de descendência ao abrigo da Lei n.º 19.362, e o antepassado tem de ser um uruguaio de nascimento: os cidadãos legais ao abrigo do Artigo 75 detêm ciudadanía legal em vez de nacionalidade natural e não a transmitem ao abrigo destas leis."
            },
            {
              "id": "inscription",
              "text": "O seu nascimento estrangeiro foi formalmente inscrito no Registo Civil do Uruguai (Libro de Extranjeros), quer no Uruguai quer através de um consulado uruguaio?",
              "dependsIf": "no",
              "note": "Inscrever o nascimento estrangeiro no Libro de Extranjeros é uma condição prévia obrigatória antes de a DNIC ou um consulado emitirem uma cédula ou um passaporte. Detenção de um passaporte consular satisfaz o reconhecimento da nacionalidade sem conceder automaticamente o sufrágio: o voto e a inscrição no Registo Cívico (Credencial Cívica) exigem um Certificado de Avecinamiento da Corte Electoral que prove pelo menos dois laços legais de domicílio no Uruguai."
            },
            {
              "id": "records",
              "text": "Pode documentar o pedido com a certidão de nascimento uruguaia do seu progenitor ou avô uruguaio, registos de nascimento estrangeiros apostilados e traduzidos para espanhol ao longo da linha familiar, e um testimonio recente da inscrição no Registo Civil (emitido nos 30 dias anteriores para emissão de documentos)?",
              "dependsIf": "no",
              "note": "A documentação essencial inclui a certidão de nascimento uruguaia do progenitor ou avô uruguaio, registos de nascimento estrangeiros apostilados e traduzidos para espanhol ao longo da linha familiar, um testimonio recente da inscrição no Registo Civil (emitido nos 30 dias anteriores para emissão de documentos), identificação válida e, para requerentes adultos com mais de 18 anos no estrangeiro, um certificado de antecedentes criminais apostilado e traduzido, como uma verificação do FBI nos Estados Unidos. A taxa comum do passaporte consular é de USD $72."
            }
          ]
        }
      ]
    },
    {
      "id": "venezuela",
      "name": "Venezuela",
      "guide": "../venezuela.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidade por nascimento no estrangeiro (Artigo 32)",
          "source": "Guia de Venezuela, «Nacionalidade por nascimento no estrangeiro (Artigo 32)»",
          "summary": "Nacionalidade venezuelana por nascimento para pessoas nascidas no estrangeiro ao abrigo do Artigo 32 da Constituição de 1999: incondicional quando ambos os progenitores são venezuelanos por nascimento, condicionada à residência na Venezuela ou a uma declaração de vontade quando apenas um progenitor o é, e sujeita aos prazos etários de 18/25 anos quando o progenitor é venezuelano por naturalização.",
          "openWhy": "O Artigo 32 da Constituição considera venezuelana por nascimento a pessoa nascida no estrangeiro quando ambos os progenitores são venezuelanos por nascimento (Artigo 32(2)); quando um progenitor é venezuelano por nascimento, mediante o estabelecimento de residência na Venezuela ou a declaração da vontade de adotar a nacionalidade venezuelana (Artigo 32(3)); e quando o progenitor é venezuelano por naturalização, mediante o estabelecimento de residência antes dos dezoito anos e a declaração da vontade antes dos vinte e cinco (Artigo 32(4)). O Artigo 34 estabelece que a nacionalidade venezuelana não se perde pela aquisição de outra nacionalidade.",
          "questions": [
            {
              "id": "both-parents-by-birth",
              "text": "Ambos os seus progenitores eram venezuelanos por nascimento?",
              "note": "Nos termos do Artigo 32(2), a pessoa nascida em território estrangeiro de pai e mãe ambos venezuelanos por nascimento é venezuelana por nascimento, sem qualquer outra condição. Quando apenas um progenitor reúne os requisitos, o Artigo 32(3) acrescenta uma condição, e o filho de um progenitor naturalizado está sujeito aos prazos etários do Artigo 32(4)."
            },
            {
              "id": "one-parent-by-birth",
              "text": "Pelo menos um dos seus progenitores era venezuelano por nascimento?",
              "showIf": {
                "q": "both-parents-by-birth",
                "is": "no"
              },
              "note": "Todas as categorias de nascimento no estrangeiro do Artigo 32 são definidas pelo estatuto de um progenitor. Um avô ou uma avó venezuelanos não transmitem a nacionalidade por si só: o progenitor intermédio tem de deter a nacionalidade venezuelana por nascimento por direito próprio, incluindo, nos casos em que o Artigo 32(3) se lhe aplica, tê-la aperfeiçoado através da residência ou de uma declaração, antes de a geração seguinte poder reclamar através dele."
            },
            {
              "id": "residence-or-declaration",
              "text": "Estabeleceu a sua residência na Venezuela ou declarou formalmente a sua vontade de adotar a nacionalidade venezuelana?",
              "showIf": {
                "q": "one-parent-by-birth",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "O Artigo 32(3) condiciona o estatuto ao estabelecimento de residência na Venezuela ou à declaração da vontade de adotar a nacionalidade; a omissão de ambos os atos deixa o direito por aperfeiçoar. Nos termos do Artigo 10 da Ley de Nacionalidad y Ciudadanía, a declaração é inscrita no Registro Civil da jurisdição do último domicílio dos progenitores na Venezuela, e os consulados venezuelanos registam os nascimentos no estrangeiro e emitem gratuitamente uma partida de nacimiento venezuelana."
            },
            {
              "id": "naturalized-parent",
              "text": "Pelo menos um dos seus progenitores era venezuelano por naturalização?",
              "showIf": {
                "q": "one-parent-by-birth",
                "is": "no"
              },
              "failIf": "no",
              "note": "Se nenhum dos progenitores era venezuelano por nascimento ou por naturalização, nenhuma categoria de nascimento no estrangeiro do Artigo 32 é aplicável: todas as categorias dependem do estatuto de um progenitor, e um avô ou uma avó não transmitem nada diretamente. A via restante é a naturalização ordinária ao abrigo do Artigo 21 da Ley de Nacionalidad y Ciudadanía: dez anos de residência, reduzidos a cinco para nacionais de Espanha, Portugal, Itália e de países da América Latina e das Caraíbas."
            },
            {
              "id": "age-windows",
              "text": "Estabeleceu residência na Venezuela antes de completar dezoito anos e declarou a sua vontade de adotar a nacionalidade venezuelana antes de completar vinte e cinco anos?",
              "showIf": {
                "q": "naturalized-parent",
                "is": "yes"
              },
              "failIf": "no",
              "note": "O Artigo 32(4) fixa ambos os prazos para o filho de um venezuelano naturalizado: residência na Venezuela antes dos dezoito anos e a declaração de vontade antes dos vinte e cinco. O incumprimento de qualquer um dos prazos encerra a categoria por nascimento, restando como via a naturalização ordinária ao abrigo do Artigo 21 da Ley de Nacionalidad y Ciudadanía."
            },
            {
              "id": "records",
              "text": "Consegue documentar o pedido para o registo de nascimento consular: a sua certidão de nascimento local apostilada, a cédula de identidad, o passaporte e a própria partida de nacimiento do progenitor venezuelano (mais a gazeta de naturalização, quando um progenitor é naturalizado) e o endereço do último domicílio dos progenitores na Venezuela?",
              "dependsIf": "no",
              "note": "Os nascimentos no estrangeiro são inscritos nos serviços consulares venezuelanos, que exercem funções de Registro Civil, e o ato de registo consular é gratuito nos termos do Artigo 55 da Ley Orgánica de Servicio Consular. A sequência é importante: o registo tem de estar concluído antes da primeira marcação de passaporte junto do SAIME, porque o registo de nascimento venezuelano é o requisito principal para a emissão do passaporte."
            }
          ]
        },
        {
          "id": "article-36",
          "name": "Recuperação da nacionalidade (Artigo 36)",
          "source": "Guia de Venezuela, «Renúncia e recuperação da nacionalidade»",
          "summary": "Recuperação da nacionalidade venezuelana por nascimento ao abrigo do Artigo 36 da Constituição e do Artigo 16 da Ley de Nacionalidad y Ciudadanía, por uma pessoa que a ela renunciou formalmente, após não menos de dois anos de domicílio na Venezuela e a declaração de vontade de a recuperar.",
          "openWhy": "O Artigo 36 da Constituição e o Artigo 16 da Ley de Nacionalidad y Ciudadanía permitem que uma pessoa que renunciou à nacionalidade venezuelana por nascimento a recupere fixando domicílio no território da República por um período não inferior a dois anos e manifestando a vontade de o fazer. Como o Artigo 34 estabelece que a nacionalidade não se perde pela aquisição de outra nacionalidade, a recuperação só é relevante para quem completou uma renúncia formal.",
          "questions": [
            {
              "id": "venezuelan-by-birth",
              "text": "Era o próprio venezuelano por nascimento?",
              "failIf": "no",
              "note": "A recuperação ao abrigo do Artigo 36 devolve a nacionalidade por nascimento à pessoa que a ela renunciou; não é uma via de ascendência para quem nunca a deteve. Um venezuelano por naturalização que renunciou só recupera a nacionalidade se voltar a cumprir os requisitos de naturalização do Artigo 33 da Constituição."
            },
            {
              "id": "express-renunciation",
              "text": "Perdeu essa nacionalidade por renúncia expressa perante a autoridade venezuelana competente: o Registro Civil, ou um consulado, se renunciou no estrangeiro?",
              "dependsIf": "no",
              "note": "A nacionalidade por nascimento só se perde por renúncia expressa (Artigo 13 da Ley), válida apenas quando já se detém outra nacionalidade, e uma renúncia feita no estrangeiro não produz efeitos na Venezuela até ser inscrita no Registro Civil (Artigo 15). Os venezuelanos que se naturalizaram no estrangeiro sem nunca terem renunciado continuam venezuelanos ao abrigo do Artigo 34 e não precisam de recuperar nada."
            },
            {
              "id": "two-years-domicile",
              "text": "Está domiciliado na Venezuela há não menos de dois anos e está pronto para fazer a declaração de vontade de recuperar a nacionalidade?",
              "dependsIf": "no",
              "note": "O Artigo 36 da Constituição e o Artigo 16 da Ley exigem ambos os elementos: domicílio no território da República por um período não inferior a dois anos, seguido da declaração de vontade de recuperar a nacionalidade, na forma prevista no Regulamento. A recuperação não pode ser concluída a partir do estrangeiro sem esse período de residência."
            }
          ]
        }
      ]
    },
    {
      "id": "vietnam",
      "name": "Vietnã",
      "guide": "../vietnam.html",
      "routes": [
        {
          "id": "facilitated",
          "name": "Naturalização facilitada e restauração (Artigos 19 e 23, Lei n.º 79/2025/QH15)",
          "source": "Guia de Vietnã, «Vias de linhagem por progenitor e avós ao abrigo da Lei n.º 79/2025/QH15»",
          "summary": "Naturalização facilitada ao abrigo do Artigo 19 alterado e restauração ao abrigo do Artigo 23 alterado da Lei da Nacionalidade, na redação dada pela Lei n.º 79/2025/QH15 (em vigor desde 1 de julho de 2025), para vietnamitas residentes no estrangeiro e requerentes com um progenitor ou avô biológico que é ou foi cidadão vietnamita: dispensa os testes de cinco anos de residência, de língua vietnamita e de meios financeiros, mas nunca garante a manutenção de um passaporte estrangeiro.",
          "openWhy": "Os Artigos 19 (naturalização facilitada) e 23 (restauração) alterados abrem os pedidos de nacionalidade a vietnamitas residentes no estrangeiro e a requerentes que documentem um progenitor biológico ou um avô ou uma avó paternos ou maternos (bem como um cônjuge ou um filho) que detém atualmente ou deteve anteriormente a cidadania vietnamita. Os descendentes que reúnem os requisitos ficam dispensados das regras normais de residência permanente de cinco anos, de proficiência na língua vietnamita e de autossuficiência financeira, e podem apresentar os processos quer em embaixadas ou consulados vietnamitas no estrangeiro, quer em Departamentos de Justiça provinciais dentro do Vietnã.",
          "questions": [
            {
              "id": "parent-or-grandparent-citizen",
              "text": "Tem um progenitor biológico, ou um avô ou uma avó paternos ou maternos, que detém atualmente ou deteve anteriormente a cidadania vietnamita?",
              "failIf": "no",
              "note": "As vias facilitadas dos Artigos 19 e 23 passam por um progenitor biológico ou um avô ou uma avó que é ou foi cidadão vietnamita (os artigos alterados abrangem também o cônjuge ou um filho de um cidadão vietnamita). Sem essa ligação, o guia identifica apenas vias baseadas exclusivamente na residência: os vistos de investidor DT1-DT4 e os Cartões de Residência Temporária conferem residência, nunca nacionalidade, e o Vietnã não tem nenhum programa de cidadania por investimento."
            },
            {
              "id": "dual-retention",
              "text": "Se pretende manter uma nacionalidade estrangeira existente a par da nacionalidade vietnamita, o seu outro Estado permite a dupla nacionalidade?",
              "dependsIf": "no",
              "note": "O Vietnã mantém um quadro de base de nacionalidade única, e a manutenção de um passaporte estrangeiro nunca é automática: a conservação da nacionalidade estrangeira existente exige o cumprimento de três testes legais cumulativos: o outro Estado do requerente tem de permitir a dupla nacionalidade, o requerente não pode usar a nacionalidade estrangeira para prejudicar a segurança nacional, os interesses ou os direitos legais do Vietnã, e o Presidente do Vietnã tem de conceder aprovação discricionária explícita. Dentro do Vietnã, as autoridades reconhecem exclusivamente a nacionalidade vietnamita. Assumir que a dupla nacionalidade está garantida ao abrigo da Lei n.º 79/2025/QH15 é um dos modos de insucesso identificados no guia."
            },
            {
              "id": "records",
              "text": "Consegue documentar que o seu progenitor ou avô ou avó é ou foi cidadão vietnamita e apresentar o processo numa embaixada ou consulado vietnamita no estrangeiro ou num Departamento de Justiça provincial dentro do Vietnã?",
              "dependsIf": "no",
              "note": "Os descendentes que reúnem os requisitos podem apresentar os processos quer em embaixadas ou consulados vietnamitas no estrangeiro, quer em Departamentos de Justiça provinciais dentro do Vietnã. O pedido depende da documentação da cidadania vietnamita, passada ou presente, do progenitor ou do avô ou avó; quais os registos que comprovam esse estatuto no caso da sua família é um facto que um escritório de advogados precisa de verificar."
            }
          ]
        },
        {
          "id": "birth-registration",
          "name": "Nacionalidade para um filho de um casal de nacionalidades mistas (Artigo 16(2))",
          "source": "Guia de Vietnã, «Vias de linhagem por progenitor e avós ao abrigo da Lei n.º 79/2025/QH15»",
          "summary": "Nacionalidade vietnamita para um filho nascido no estrangeiro de um progenitor vietnamita e um progenitor estrangeiro ao abrigo do Artigo 16(2) alterado: exige um acordo parental documentado que opte pela cidadania vietnamita no registo de nascimento. A solução automática aplicável quando os progenitores estão em desacordo aplica-se apenas a crianças nascidas dentro do Vietnã.",
          "openWhy": "O Artigo 16(2) alterado rege os filhos de casais de nacionalidades mistas (um progenitor vietnamita e um progenitor estrangeiro): quando a criança nasce no estrangeiro, a nacionalidade vietnamita decorre do acordo formal dos progenitores em optar pela cidadania vietnamita no registo de nascimento.",
          "questions": [
            {
              "id": "one-vietnamese-parent",
              "text": "A criança nasceu no estrangeiro, filha de um progenitor que é cidadão vietnamita e de um progenitor estrangeiro?",
              "failIf": "no",
              "note": "O Artigo 16(2) trata dos casais de nacionalidades mistas: um progenitor vietnamita e um progenitor estrangeiro. As crianças com um progenitor ou avô ou avó vietnamitas noutras configurações são tratadas, em vez disso, pelas vias de naturalização facilitada e restauração ao abrigo dos Artigos 19 e 23."
            },
            {
              "id": "parental-agreement",
              "text": "Ambos os progenitores concordaram formalmente em optar pela cidadania vietnamita para a criança no registo de nascimento?",
              "failIf": "no",
              "note": "Nos termos do Artigo 16(2) alterado, uma criança nascida fora do Vietnã, filha de um progenitor vietnamita e de um progenitor estrangeiro, exige um acordo parental registado que opte pela nacionalidade vietnamita no registo de nascimento. A solução legal automática que concede a nacionalidade vietnamita quando os progenitores estão em desacordo aplica-se apenas a crianças nascidas em território vietnamita; a omissão da escolha da nacionalidade pelos progenitores no caso de uma criança de um casal misto nascida no estrangeiro é um dos modos de insucesso identificados no guia."
            }
          ]
        }
      ]
    }
  ]
};

  /* ---------- inquiry-form handoff ---------- */

  /* The inquiry form's route values (assets/form.js COUNTRY_ROUTES).
   * Every checker flow maps to "Descent" except the reacquisition
   * flows (Philippine RA 9225, Sri Lanka Section 19(2), Venezuela
   * Article 36), whose form route value is "Reacquisition", the
   * marriage flows, whose form route value is "Marriage" (every
   * country with a marriage flow offers "Marriage" on its own form),
   * the citizenship-by-investment flows, whose form route value is
   * "Investment", the Panama and UAE residency flows, whose form
   * route value is "Residency", and the India OCI flow, whose form
   * route value is "OCI Status". */
  var FORM_ROUTES = {
    'philippines/ra-9225': 'Reacquisition',
    'sri-lanka/section-19': 'Reacquisition',
    'venezuela/article-36': 'Reacquisition',
    'brazil/marriage': 'Marriage',
    'croatia/marriage': 'Marriage',
    'france/marriage': 'Marriage',
    'germany/marriage': 'Marriage',
    'greece/marriage': 'Marriage',
    'ireland/marriage': 'Marriage',
    'italy/marriage': 'Marriage',
    'mexico/marriage': 'Marriage',
    'portugal/marriage': 'Marriage',
    'spain/marriage': 'Marriage',
    'ecuador/marriage': 'Marriage',
    'israel/marriage': 'Marriage',
    'jamaica/marriage': 'Marriage',
    'serbia/marriage': 'Marriage',
    'switzerland/marriage': 'Marriage',
    'turkey/investment': 'Investment',
    'antigua-and-barbuda/investment': 'Investment',
    'dominica/investment': 'Investment',
    'grenada/investment': 'Investment',
    'st-kitts-and-nevis/investment': 'Investment',
    'el-salvador/investment': 'Investment',
    'panama/residency': 'Residency',
    'uae/golden-visa': 'Residency',
    'india/oci': 'OCI Status'
  };

  function formRouteFor(countryId, routeId) {
    return FORM_ROUTES[countryId + '/' + routeId] || 'Descent';
  }

  /* Short plain-English labels for each question, used to build the
   * compact answers summary carried in the inquiry link. Keyed by
   * country id / route id / question id. */
  var SHORT_LABELS = {
  "austria/section-58c": {
    "direct-descendant": "Descendente em linha direta da pessoa perseguida",
    "persecuted": "Antepassado perseguido pelo regime nazi",
    "residence-departure": "Antepassado viveu na Áustria e saiu até 15 de maio de 1955",
    "ancestor-status": "Antepassado detinha cidadania austríaca ou de Estado sucessor, ou era apátrida"
  },
  "belgium/descent": {
    "parent-belgian": "O progenitor era cidadão belga ao seu nascimento",
    "parent-born-in-belgium": "Progenitor belga nascido na Bélgica, ou o senhor nasceu na Bélgica",
    "attribution-declaration": "O progenitor assinou uma declaração de atribuição antes do seu 5.º aniversário",
    "retention-28-parent": "Manteve a nacionalidade belga para lá dos 28 (medida de conservação do Article 22, dos 18 aos 28 anos)",
    "retention-28-attribution": "Manteve a nacionalidade belga para lá dos 28 (medida de conservação do Article 22, dos 18 aos 28 anos)",
    "grandparent-belgian": "O avô era cidadão belga",
    "parent-held-at-birth": "O progenitor detinha a cidadania belga quando o senhor nasceu",
    "records": "Consegue documentar o pedido com extratos do registo belga e uma certidão de nascimento traduzida"
  },
  "canada/descent": {
    "canadian-ancestor": "Antepassado cidadão canadiano na linha direta",
    "born-before-cutoff": "Nascido ou adotado fora do Canadá antes de 15 de dez. de 2025",
    "parent-born-in-canada": "Progenitor canadiano nascido no Canadá",
    "presence-test": "Progenitor pode documentar 1,095 dias no Canadá, ou estava ao serviço da Coroa",
    "records": "Pode obter registos civis de formato longo junto dos serviços originais"
  },
  "croatia/article-11": {
    "emigrant": "Antepassado deixou a Croácia permanentemente antes de 8 de out. de 1991",
    "lineal-descendant": "Descendente direto em linha reta desse emigrante",
    "records": "Pode documentar cada geração com registos apostilados"
  },
  "germany/restoration": {
    "persecuted": "Antepassado perseguido pelo regime nazi, 1933-45",
    "loss": "Antepassado perdeu, ou viu recusada, a cidadania através dessa perseguição",
    "descendant": "Descendente desse antepassado perseguido",
    "records": "Consegue documentar a linha com registos e certidões alemães"
  },
  "germany/section-5": {
    "born-after-1949": "O pedido passa por uma pessoa nascida depois de 23 de maio de 1949",
    "category": "A família corresponde a uma das situações da Secção 5",
    "deadline": "Consegue apresentar de modo que a declaração chegue até 19 de agosto de 2031"
  },
  "greece/descent": {
    "descendant": "Descendente direto de um cidadão grego",
    "municipal-roll": "O antepassado consta de um registo municipal grego",
    "chain-recorded": "Todas as gerações registadas nos registos civis gregos, ou registáveis"
  },
  "ireland/descent-fbr": {
    "parent-born": "Progenitor nascido na ilha da Irlanda",
    "grandparent-born": "Avô nascido na ilha da Irlanda",
    "great-grandparent-born": "Bisavô nascido na ilha da Irlanda",
    "parent-registered-first": "Progenitor estava no Foreign Births Register antes do seu nascimento",
    "records": "Consegue documentar cada elo com registos civis em formato longo"
  },
  "italy/descent": {
    "pre-cutoff-filing": "Apresentado, marcado ou requerido até 27 de março de 2025",
    "exclusive-parent-grandparent": "Progenitor ou avô detinha apenas a cidadania italiana",
    "parent-residence": "Progenitor italiano viveu na Itália 2+ anos antes do seu nascimento",
    "naturalization-break": "Antepassado naturalizou-se no estrangeiro antes de a geração seguinte nascer"
  },
  "lithuania/reinstatement": {
    "pre-1940-citizen": "Antepassado detinha a cidadania lituana antes de 15 de jun. de 1940",
    "within-three-generations": "Dentro de três gerações desse antepassado",
    "archival-proof": "Cidadania anterior a 1940 confirmável nos arquivos lituanos",
    "dual-exception": "Antepassado foi deportado, ou partiu, antes de 11 de mar. de 1990 (exceção de dupla cidadania)"
  },
  "luxembourg/descent": {
    "parent-luxembourgish": "Progenitor era nacional luxemburguês à data do seu nascimento",
    "grandparent-luxembourgish": "Avô ou avó (ou progenitor adotivo) era nacional luxemburguês",
    "adult-vetting-signing": "18 anos ou mais; consegue assinar pessoalmente no Luxemburgo e apresentar certificados de registo criminal",
    "great-grandparent-luxembourgish": "Bisavô ou bisavó era nacional luxemburguês",
    "intervening-established": "Progenitor ou avô ou avó estabeleceu, ou poderia estabelecer primeiro, a nacionalidade luxemburguesa",
    "records": "Consegue documentar cada geração e apresentar certificados de registo criminal"
  },
  "mexico/descent": {
    "parent-national": "Progenitor detém ou deteve a nacionalidade mexicana",
    "mexican-ancestor": "Avô ou avó nascido no México ou outro antepassado mexicano em linha direta",
    "parent-registered": "Progenitor já documentou a sua própria nacionalidade mexicana",
    "records": "Consegue apresentar prova certificada da nacionalidade do progenitor e o próprio registo de nascimento"
  },
  "netherlands/descent": {
    "parent-dutch": "Progenitor detinha a nacionalidade neerlandesa à data do seu nascimento",
    "clock-reset": "Prazo de 13 anos reiniciado com passaporte neerlandês, cartão de identidade ou Certificado de Posse",
    "latent-dutch": "Nascido antes de 1 de jan. de 1985, filho de mãe neerlandesa e de pai não neerlandês (neerlandês latente)",
    "former-dutch-loss": "O requerente ou o seu progenitor perdeu a cidadania neerlandesa ao abrigo da regra dos 10 anos ou dos 13 anos",
    "grandparent-dutch": "Avô ou avó era cidadão neerlandês",
    "parent-held-at-birth": "Progenitor detinha a nacionalidade neerlandesa à data do seu nascimento",
    "records": "Consegue documentar cada geração e o estatuto neerlandês do progenitor à data do seu nascimento"
  },
  "norway/descent": {
    "parent-norwegian": "Progenitor era cidadão norueguês à data do seu nascimento",
    "born-after-2006": "Nascido em ou após 1 de set. de 2006",
    "pre-2006-transmission": "Nascimento anterior a 2006: mãe norueguesa, ou pai norueguês casado com a sua mãe",
    "retention-after-2006": "Manteve a cidadania norueguesa para além dos 22 anos (mínimos de residência ou bibehold da UDI)",
    "retention-pre-2006": "Manteve a cidadania norueguesa para além dos 22 anos (mínimos de residência ou bibehold da UDI)",
    "former-citizen": "Deteve pessoalmente a cidadania norueguesa e perdeu-a antes de 2020",
    "grandparent-norwegian": "Avô ou avó era cidadão norueguês",
    "parent-held-at-birth": "Progenitor detinha a cidadania norueguesa quando nasceu",
    "records": "Consegue documentar o pedido com registos do registo da população ou de passaportes e certidões"
  },
  "philippines/ra-9225": {
    "natural-born": "Era cidadão de nascimento das Filipinas",
    "lost-by-naturalization": "Perdeu a cidadania filipina por se naturalizar noutro país",
    "records": "Consegue documentar o anterior estatuto de nascimento e o certificado de naturalização"
  },
  "australia/descent": {
    "parent-citizen-at-birth": "O progenitor era cidadão australiano ao seu nascimento",
    "parent-by-descent": "O progenitor era cidadão por descendência ou ao abrigo das disposições sobre adoção",
    "parent-two-years": "O progenitor passou um total de 2+ anos presente na Austrália antes do pedido",
    "records": "Consegue documentar o pedido com uma certidão de nascimento completa e prova da cidadania do progenitor ao seu nascimento"
  },
  "new-zealand/descent": {
    "parent-citizen": "Progenitor era cidadão neozelandês à data do seu nascimento",
    "parent-otherwise-than-descent": "Progenitor era cidadão por título distinto da descendência (nascido na NZ ou por concessão)",
    "stateless-exception": "Ficaria de outro modo apátrida (exceção da Secção 7(1)(b))",
    "registration": "Descendência registada, ou registável, junto do Department of Internal Affairs (NZ$278)"
  },
  "sri-lanka/descent": {
    "parent-citizen": "Progenitor era cidadão do Sri Lanka ao seu nascimento",
    "registered-within-year": "Nascimento registado no prazo de um ano ao abrigo da Secção 5(2)",
    "records": "Consegue documentar o pedido com certidões de nascimento, de nascimento consular e dos progenitores"
  },
  "sri-lanka/section-19": {
    "former-citizen": "Foi anteriormente cidadão do Sri Lanka",
    "ceased-by-naturalization": "Cidadania cessou ao adquirir voluntariamente outra cidadania",
    "category-a-g": "Enquadra-se numa categoria de dupla cidadania A a G",
    "records": "Consegue reunir o processo do Formulário ‘S’ com declaração juramentada, certificado de cidadania estrangeira e certidão policial"
  },
  "venezuela/descent": {
    "both-parents-by-birth": "Ambos os progenitores venezuelanos por nascimento",
    "one-parent-by-birth": "Um progenitor venezuelano por nascimento",
    "residence-or-declaration": "Estabeleceu residência na Venezuela ou declarou a vontade de adotar a nacionalidade",
    "naturalized-parent": "Progenitor venezuelano por naturalização",
    "age-windows": "Cumpriu os prazos do Artigo 32(4) (residência antes dos 18 anos, declaração antes dos 25)",
    "records": "Consegue documentar o pedido para o registo de nascimento consular"
  },
  "venezuela/article-36": {
    "venezuelan-by-birth": "Era venezuelano por nascimento",
    "express-renunciation": "Perdeu-a por renúncia expressa perante uma autoridade venezuelana",
    "two-years-domicile": "Domiciliado na Venezuela há 2+ anos e pronto para declarar a vontade de a recuperar"
  },
  "poland/descent": {
    "ancestor-post-1920": "Antepassado detinha a cidadania polaca em ou após 31 de jan. de 1920",
    "loss-events": "Antepassado perdeu a cidadania polaca antes de a geração seguinte nascer",
    "records": "Consegue documentar todas as gerações com registos civis e arquivísticos"
  },
  "finland/descent": {
    "parent-finnish": "O progenitor era cidadão finlandês no momento do seu nascimento",
    "retention-kept": "Conservou a cidadania finlandesa para além dos 22 anos (ligação da Secção 34 ou passo de conservação)",
    "former-citizen": "Deteve pessoalmente a cidadania finlandesa no passado",
    "grandparent-finnish": "O avô ou a avó era cidadão finlandês por nascimento",
    "residence-permit": "Consideraria a autorização de residência para descendentes da Migri"
  },
  "france/descent-cnf": {
    "parent-french": "O progenitor detinha a nacionalidade francesa no momento do seu nascimento",
    "direct-line": "Antepassado francês na linha direta",
    "fifty-years": "Família viveu continuamente fora de França durante mais de 50 anos",
    "possession-detat": "O senhor ou o progenitor transmissor deteve documentos franceses ou registo consular",
    "records": "Consegue documentar a cadeia com extratos do registo civil francês e registos legalizados"
  },
  "hungary/simplified-naturalisation": {
    "hungarian-ancestor": "Antepassado deteve cidadania húngara",
    "unbroken-chain": "Pode já ser cidadão por nascimento através de uma cadeia ininterrupta",
    "spoken-hungarian": "Consegue conversar em húngaro e escrever uma biografia manuscrita em húngaro",
    "records": "Consegue documentar cada geração com registos e traduções para húngaro"
  },
  "portugal/descent": {
    "parent-portuguese": "Progenitor é cidadão português",
    "grandparent-portuguese": "Avô ou avó é cidadão português originário",
    "grandparent-kept": "Avô ou avó nunca perdeu a nacionalidade portuguesa",
    "language-ties": "Consegue demonstrar conhecimento da língua portuguesa / laços de efetiva ligação a Portugal",
    "criminal-record": "Consegue apresentar certificados de registo criminal sem averbações"
  },
  "romania/article-11": {
    "within-third-degree": "Dentro de três graus do antigo cidadão romeno",
    "involuntary-loss": "Antepassado perdeu a cidadania romena involuntariamente (p. ex., alterações territoriais de 1940)",
    "language-exempt": "Mais de 65 anos, ou o próprio antigo cidadão romeno",
    "b1-language": "Consegue provar romeno de nível B1 ou três anos de estudo em romeno",
    "records": "Consegue documentar a linha com certidões apostiladas e prova arquivística"
  },
  "slovakia/descent": {
    "within-three-generations": "Antepassado é progenitor, avô ou bisavô",
    "born-in-slovakia": "Antepassado nascido dentro da atual Eslováquia",
    "czechoslovak-citizen": "Antepassado detinha efetivamente a cidadania checoslovaca",
    "records": "Consegue provar com registos arquivísticos eslovacos e registos geracionais apostilados"
  },
  "spain/descent": {
    "spanish-parent": "Progenitor é cidadão espanhol",
    "parent-originally-spanish": "Progenitor era originalmente espanhol e nasceu em Espanha",
    "spanish-grandparent": "Avô era originalmente espanhol",
    "dml-receipt": "Recibo da Lei da Memória Democrática obtido antes de 22 de out. de 2025",
    "one-year-residence": "Poderia viver legalmente em Espanha durante um ano contínuo"
  },
  "ukraine/territorial-origin": {
    "territorial-link": "Família nascida ou residente em território ucraniano antes de 24 de ago. de 1991",
    "aggressor-citizenship": "Detém cidadania russa",
    "records": "Pode documentar o laço anterior a 1991 e a linhagem com registos arquivísticos",
    "exams-travel": "Consegue deslocar-se à Ucrânia para os três exames estatais"
  },
  "united-kingdom/descent": {
    "parent-otherwise-than-by-descent": "Progenitor era britânico por outro título que não a descendência",
    "parent-by-descent": "Progenitor era britânico por descendência",
    "under-18-registration": "Menos de 18 anos com o teste de três anos de residência no Reino Unido cumprido (Secção 3(2) ou 3(5))",
    "records": "Pode documentar o pedido com registos de nascimento e prova do estatuto do progenitor"
  },
  "brazil/marriage": {
    "indefinite-residence": "Detém residência por prazo indeterminado no Brasil há 1+ ano (CRNM)",
    "union-standing": "Casado com um cidadão brasileiro, ou em união estável reconhecida com ele, sem separação",
    "portuguese": "Consegue comunicar em português, ou está isento como nacional de língua portuguesa",
    "criminal-record": "Consegue apresentar registos criminais limpos do Brasil e do país de origem"
  },
  "croatia/marriage": {
    "permanent-residence": "Detém residência permanente aprovada na Croácia e vive lá",
    "marriage-registered": "Casamento registado na Croácia; cidadania croata do cônjuge documentada",
    "legal-standing": "Pode passar nas verificações de idoneidade jurídica e de ordem constitucional"
  },
  "france/marriage": {
    "married-four-years": "Casado com um cidadão francês há 4+ anos",
    "married-five-years": "Casado há 5+ anos",
    "residence-or-consular": "3+ anos de residência legal em França desde o casamento, ou cônjuge no registo consular no estrangeiro",
    "community-of-life": "Comunidade de vida ininterrupta; cônjuge manteve a nacionalidade francesa ao longo de todo o período",
    "transcription-b2": "Casamento transcrito nos registos franceses; francês de nível B2 provado"
  },
  "germany/marriage": {
    "residence-three-years": "Viveu legal e habitualmente na Alemanha durante 3+ anos",
    "married-two-years": "Casado ou em parceria registada há 2+ anos",
    "b1-civic": "Critérios de alemão B1 e de exame cívico cumpridos",
    "self-support": "Agregado familiar autossustentado sem prestações sociais; registo criminal limpo"
  },
  "greece/marriage": {
    "resident-greece": "Vive permanente e legalmente na Grécia com uma autorização elegível",
    "common-child": "O casal tem um filho comum",
    "residence-three-years": "Completou 3 anos de residência legal na Grécia",
    "residence-seven-years": "Completou 7 anos de residência legal contínua na Grécia",
    "exams-transcription": "Casamento transcrito no Registo Civil Especial; exames de grego B1 e de conhecimentos cívicos passíveis de aprovação"
  },
  "ireland/marriage": {
    "residence-island": "3 anos de residência computável na ilha da Irlanda nos últimos 5, últimos 12 meses contínuos",
    "married-three-years": "Casado ou em parceria civil há 3+ anos, vivendo juntos",
    "intention-character": "Pretende continuar a residir na ilha; requisitos de bom caráter cumpridos"
  },
  "italy/marriage": {
    "duration": "Casado há 3+ anos no estrangeiro ou residente há 2+ anos na Itália (metade com filhos menores)",
    "marriage-intact": "Casamento legalmente intacto, sem separação, até ao decreto",
    "b1-italian": "Italiano B1 certificado comprovado",
    "transcription-aire": "Casamento transcrito na Itália; registo AIRE do cônjuge atual",
    "criminal-record": "Registos criminais limpos dos países de origem e de residência desde os 14 anos"
  },
  "mexico/marriage": {
    "residence-two-years": "2 anos contínuos de residência legal no México com um cartão de residente do INM",
    "marriage-household": "Casamento documentado há 2+ anos; vida conjugal contínua no México",
    "exams-spanish": "Adulto; capacidade em espanhol e exames da SRE de história/cultura exequíveis",
    "records": "Consegue apresentar cartões do INM, certidão de nascimento apostilada e traduzida, cópias do passaporte"
  },
  "portugal/marriage": {
    "married-three-years": "Casado ou em união de facto há mais de 3 anos",
    "union-recognised": "Casamento transcrito em Portugal, ou união de facto reconhecida por um tribunal português",
    "ties": "Consegue demonstrar laços de efetiva ligação à comunidade portuguesa",
    "criminal-record": "Consegue apresentar certificados de registo criminal sem averbações"
  },
  "spain/marriage": {
    "residence-one-year": "Detém, ou completará, 1 ano de residência legal contínua em Espanha",
    "married-one-year": "Casado há 1+ ano no momento do pedido, sem separação legal ou de facto",
    "registry-exams": "Casamento registado no Registo Civil espanhol; CCSE e DELE A2 superáveis",
    "criminal-record": "Consegue provar conduta cívica através de certidões de registo criminal limpas"
  },
  "ecuador/marriage": {
    "two-years": "2+ anos desde o casamento ou a união de facto registada",
    "domicile-ecuador": "Domicílio principal no Equador",
    "regular-status": "Detém um estatuto válido de residência regular da LOMH (não categorias de visitante ou asilo)",
    "interview-records": "Pode completar a verificação e a entrevista da Cancilleria com o dossiê completo"
  },
  "israel/marriage": {
    "law-of-return": "Elegível de forma independente ao abrigo da Law of Return",
    "legally-married": "Legalmente casado com um cidadão israelita",
    "entry-center-of-life": "Consegue entrar com autorização prévia e manter o centro de vida em Israel (fase B/1, depois 4 anos A/5)",
    "presence": "Consegue cumprir as regras de presença (3 dos 4 anos A/5 em Israel, últimos 2 contínuos)",
    "genuine-marriage-records": "Consegue documentar a vida partilhada genuína e passar nas entrevistas e auditorias da PIBA"
  },
  "jamaica/marriage": {
    "spouse-jamaican": "Casado com um cidadão jamaicano",
    "police-record": "Consegue obter um certificado de registo criminal emitido nos últimos 6 meses",
    "dossier": "Consegue reunir o processo completo do Form R1 em duplicado"
  },
  "serbia/marriage": {
    "married-three-years": "Casado com um cidadão sérvio há 3+ anos",
    "permanent-settlement": "Detém residência permanente aprovada (stalno nastanjenje) na Sérvia",
    "statement-records": "Consegue apresentar a declaração certificada de lealdade com os documentos de apoio"
  },
  "switzerland/marriage": {
    "spouse-eligible": "Cônjuge detinha a cidadania suíça à data do casamento e ainda está vivo",
    "lives-in-switzerland": "Vive na Suíça com o cônjuge suíço",
    "union-three-years": "Casado e em união matrimonial estável há 3+ anos (via interna)",
    "residence-five-years": "5 anos no total de residência na Suíça, incl. a totalidade dos últimos 12 meses",
    "integration": "Integração provada: língua B1 oral / A2 escrita, ordem pública, autossuficiência",
    "union-six-years": "Casado e em união matrimonial há 6+ anos (via no estrangeiro)",
    "close-ties": "Pode provar laços estreitos com a Suíça"
  },
  "albania/descent": {
    "direct-line-within-third-degree": "Antepassado albanês dentro do terceiro grau (progenitor, avô, bisavô)",
    "ancestor-status-proof": "Registos oficiais comprovam a cidadania ou a origem albanesa do antepassado",
    "records": "Consegue documentar cada elo com registos apostilados e traduções albanesas"
  },
  "antigua-and-barbuda/investment": {
    "inv-ndf": "Consegue contribuir com US$230,000 para o National Development Fund",
    "inv-uwi": "Consegue contribuir com US$260,000 para o Fundo UWI (família de 6+)",
    "inv-real-estate": "Consegue comprar US$300,000 em imóveis aprovados e mantê-los 5 anos",
    "inv-business": "Consegue investir US$1,500,000 num negócio aprovado (investidor único)",
    "agent-and-diligence": "Adulto com registo limpo, a apresentar através de um agente licenciado pela CIU",
    "five-day-presence": "Vai passar 5 dias em Antígua e Barbuda nos primeiros 5 anos"
  },
  "argentina/option": {
    "parent-native": "O progenitor era cidadão argentino nativo (argentino nativo)",
    "records": "Consegue comprovar o nascimento nativo/DNI do progenitor e a filiação com registos apostilados"
  },
  "armenia/ethnic-descent": {
    "ethnicity-document": "Tem um registo oficial ou uma certidão de batismo de igreja listada que declare a etnia arménia",
    "portal-filing": "Consegue apresentar através de mcs-citizenship.am e entregar os originais pessoalmente"
  },
  "bolivia/descent": {
    "parent-bolivian": "O progenitor era cidadão boliviano",
    "chain-registered": "Estatuto boliviano do progenitor intermédio inscrito primeiro na SERECI",
    "age-track": "O requerente tem 12 anos ou menos (inscrição consular direta)",
    "records": "Consegue documentar com registos de nascimento apostilados e traduzidos para espanhol e o documento de identificação boliviano do progenitor"
  },
  "bosnia/descent": {
    "parent-bih": "O progenitor era cidadão da BiH ao seu nascimento",
    "both-parents-or-born-in-bih": "Ambos os progenitores eram cidadãos da BiH, ou o senhor nasceu na BiH",
    "age-23-registration": "Nascimento no estrangeiro com um só progenitor: registo apresentado (ou apresentável) antes dos 23 anos",
    "records": "Consegue documentar com extratos do registo municipal/de entidade e registos apostilados"
  },
  "bulgaria/descent": {
    "qualifying-link": "Enquadra-se num grupo do Article 15 (origem búlgara, progenitor búlgaro, ou adoção plena)",
    "within-third-degree": "Antepassado búlgaro dentro do terceiro grau na linha direta",
    "records": "Consegue provar a linha com registos oficiais civis/de arquivo"
  },
  "chile/descent": {
    "qualifying-ascendant": "Progenitor ou avô ou avó tornou-se chileno por nascimento no Chile, carta de naturalização, ou graça",
    "chain-registered": "Nascimento do progenitor interveniente inscrito primeiro nos registos chilenos",
    "records": "Pode documentar com registos chilenos e certidões apostiladas, geração a geração"
  },
  "colombia/descent": {
    "parent-colombian": "O progenitor era cidadão colombiano",
    "chain-documented": "O progenitor interveniente detém a cidadania colombiana documentada (cédula)",
    "records": "Pode completar o registo consular ou o domicílio com registos apostilados"
  },
  "costa-rica/descent": {
    "parent-by-birth": "O progenitor era costa-riquenho por nascimento",
    "registered-before-25": "Nascimento registado junto do TSE/consulado antes dos 25 anos (ou ainda com menos de 25)",
    "records": "Pode documentar com prova do estatuto do progenitor e certidão de nascimento apostilada"
  },
  "cyprus/descent": {
    "cypriot-parent-or-ancestor": "Nasceu, filho de um progenitor cipriota, ou descende de um antepassado cipriota que se qualifica",
    "ancestor-registry-entry": "A entrada exata do progenitor/antepassado no registo civil cipriota pode ser confirmada",
    "records": "Pode documentar com registos cipriotas e certidões apostiladas"
  },
  "czechia/section-31": {
    "former-citizen-ancestor": "Progenitor ou avô ou avó deteve a cidadania checa/checoslovaca e perdeu-a antes de 1 de jan. de 2014",
    "disqualifiers": "Aplica-se um fator de exclusão da secção 31 (Decretos Beneš, tratado de 1946, linha eslovaca, cidadania eslovaca)",
    "records": "Pode provar a cidadania e a sua perda antes de 2014 com registos de arquivo"
  },
  "denmark/descent": {
    "parent-danish": "O progenitor detinha a cidadania dinamarquesa ao seu nascimento",
    "pre-2014-father-bar": "Nascido no estrangeiro antes de 1 de jul. de 2014, filho de pai dinamarquês não casado e mãe estrangeira",
    "retention-22": "Conservou a cidadania dinamarquesa depois dos 22 (marco da secção 8 ou decisão de conservação)",
    "records": "Pode documentar com extratos do CPR/prova de cidadania e uma certidão de nascimento completa"
  },
  "dominica/investment": {
    "inv-edf": "Pode contribuir para o EDF (US$200,000 sozinho / US$250,000 família de 4)",
    "inv-real-estate": "Pode comprar imobiliário aprovado de US$200,000 mais taxas governamentais, detenção de 3 anos",
    "agent-and-interview": "Apresentação através de Authorised Agent da CBIU; requerentes com 16+ completam a entrevista"
  },
  "dominican-republic/descent": {
    "parent-dominican": "O progenitor era nacional dominicano",
    "chain-documented": "Nacionalidade dominicana do progenitor interveniente documentada nos registos da JCE",
    "records": "Pode completar a declaração consular ou a transcrição na JCE com registos apostilados"
  },
  "el-salvador/investment": {
    "contribution": "Pode fazer a contribuição de US$1,000,000 em BTC ou USDT",
    "deposit-and-thin-rules": "Pode pagar o depósito de US$999 e aceitar um processo caso a caso (não regulamentado)",
    "article-94-loss": "Pode evitar os fatores de perda do artigo 94 para cidadãos naturalizados"
  },
  "estonia/descent": {
    "pre-1940-chain": "Linha ininterrupta a partir de um cidadão estoniano anterior a 16 de junho de 1940",
    "dual-status": "Detém também outra nacionalidade",
    "records": "Consegue documentar com registos dos Arquivos Nacionais e certidões ininterruptas"
  },
  "grenada/investment": {
    "inv-ntf": "Consegue contribuir com US$235,000 para o National Transformation Fund",
    "inv-real-estate": "Consegue investir em imóveis aprovados (US$270,000 partilhado / US$350,000 exclusivo) mais a taxa de US$50,000",
    "agent-and-interview": "Pedido através de um Authorised Local Agent da IMA; entrevistas para requerentes com 17+ anos"
  },
  "guatemala/descent": {
    "parent-guatemalan": "O progenitor era cidadão guatemalteco",
    "chain-inscribed": "Progenitor intermédio inscrito primeiro no RENAP",
    "records": "Consegue documentar com certidão de nascimento de formato longo apostilada e certificação do RENAP/DPI do progenitor"
  },
  "honduras/descent": {
    "parent-by-birth": "O progenitor era hondurenho por nascimento (por nacimiento), incl. estatuto acreditado ao abrigo do Decreto 13-2001",
    "filing-jurisdiction": "O requerente tem menos de 21 anos (apresentação consular)",
    "records": "Consegue documentar com registos apostilados e a certidão de nascimento hondurenha certificada do progenitor"
  },
  "india/oci": {
    "cat-former-citizen": "Antigo cidadão indiano ou origem com a data de referência de 1950",
    "cat-descendant": "Filho/neto/bisneto da classe com a data de referência de 1950, ou menor elegível",
    "cat-spouse": "Cônjuge estrangeiro de cidadão indiano/titular de OCI, casamento registado com 2+ anos",
    "pakistan-bangladesh-exclusion": "É ou alguma vez foi cidadão do Paquistão ou do Bangladeche",
    "records": "Consegue documentar a categoria com passaporte, certificado de entrega, linhagem ou registos de casamento"
  },
  "kosovo/article-6": {
    "parent-kosovar": "Progenitor era cidadão do Kosovo (ou detinha residência permanente baseada na origem) ao seu nascimento",
    "under-18": "Menos de 18 anos (ou menos de 23 e de outro modo apátrida)",
    "consents": "Consentimento escrito de ambos os progenitores (mais o consentimento do filho aos 14-18) obtenível"
  },
  "kosovo/article-15": {
    "born-or-descendant": "Nascido no Kosovo ou descendente direto de uma pessoa nascida no Kosovo",
    "lawful-abroad-and-ties": "Residente legal no estrangeiro com laços familiares/económicos contínuos e documentados com o Kosovo",
    "records": "Consegue documentar a linhagem, a residência legal no estrangeiro e um registo criminal limpo"
  },
  "kosovo/article-31": {
    "sfrj-1998-resident": "O requerente ou o seu antepassado direto detinha residência permanente da SFRY no Kosovo em 1 de janeiro de 1998",
    "records": "Consegue documentar a residência de 1998 e a linha direta com registos civis"
  },
  "kyrgyzstan/parental": {
    "parent-kyrgyz": "Progenitor é cidadão quirguiz",
    "border-state-bar": "Detém a cidadania de um Estado fronteiriço (Cazaquistão, Usbequistão, Tajiquistão, China)",
    "adult-one-year-residence": "Adulto ao abrigo do Article 14(1): consegue cumprir o período de residência de um ano",
    "records": "Consegue provar a cidadania quirguiz do progenitor com registos de nascimento/identidade"
  },
  "kyrgyzstan/kairylman": {
    "ethnicity-documented": "Registos do registo civil indicam explicitamente a nacionalidade étnica quirguiz",
    "kairylman-certificate": "Consegue obter o certificado kairylman ao abrigo da Law No. 175",
    "border-state-bar": "Detém a cidadania de um Estado fronteiriço (Cazaquistão, Usbequistão, Tajiquistão, China)",
    "records": "Consegue documentar com registos de etnia, passaporte traduzido e certificado kairylman"
  },
  "latvia/exile-descent": {
    "citizen-1940": "Antepassado detinha a cidadania letã em 17 de junho de 1940",
    "flight-deportation": "Antepassado fugiu, foi deportado ou não pôde regressar, 1940-1990",
    "records": "Consegue documentar com registos dos Arquivos Históricos do Estado e registos de cada geração legalizados"
  },
  "malta/descent": {
    "parent-born-in-malta": "Progenitor nasceu em Malta",
    "two-generation-foundation": "Ascendente em linha direta nascido em Malta cujo próprio progenitor também nasceu em Malta",
    "living-parent-registration": "Progenitor intermédio vivo registado (ou irá registar-se até 1 de ago. de 2028)",
    "records": "Consegue documentar com extratos do Registo Público e certidões apostiladas"
  },
  "moldova/recognition": {
    "adult": "Requerente tem 18 anos ou mais",
    "ground-modern": "Progenitor, avô ou avó, ou bisavô ou bisavó nascido na República da Moldávia",
    "ground-historical": "Linhagem de nascimento/domicílio anterior a 28 de junho de 1940 na Bessarábia, Bucovina do N., Hertsa ou RASS da Moldávia",
    "ground-deportee": "Deportado ou refugiado do território moldavo a partir de 28 de junho de 1940 (ou descendente)",
    "language-constitution": "Consegue passar nas avaliações de língua romena e da Constituição",
    "in-person": "Consegue apresentar pessoalmente na ASP ou num consulado moldavo (sem procuração)",
    "records": "Consegue documentar com registos civis ininterruptos e certificados de antecedentes criminais"
  },
  "montenegro/descent": {
    "parent-montenegrin": "Progenitor era cidadão montenegrino",
    "emigrant-ancestor": "Antepassado emigrante montenegrino dentro dos graus de parentesco da Lei",
    "dual-position": "Detém outra cidadania que tenciona manter",
    "records": "Consegue documentar com extratos do registo montenegrino e certidões apostiladas"
  },
  "morocco/descent": {
    "parent-moroccan": "Progenitor era nacional marroquino",
    "chain-documented": "Nacionalidade marroquina do progenitor intermédio documentada em registos civis",
    "pre-2007-maternal": "Pedido através de mãe marroquina e nascimento antes de 2 de abril de 2007",
    "records": "Consegue documentar com certidões de cópia integral, CNIE do progenitor e prova de filiação"
  },
  "nicaragua/descent": {
    "parent-nicaraguan": "Progenitor era nacional da Nicarágua",
    "other-citizenship": "Detém também cidadania dos Estados Unidos ou outra cidadania estrangeira",
    "legal-counsel": "Obteve aconselhamento jurídico especializado sobre a Ley No. 1268 antes de apresentar o pedido"
  },
  "north-macedonia/descent": {
    "parent-citizen": "Progenitor era cidadão da Macedônia do Norte à data do seu nascimento",
    "emigrant-child": "Emigrante da Macedônia do Norte, ou filho do emigrante (primeiro grau)",
    "records": "Consegue documentar com extratos de registo e certidões apostiladas"
  },
  "panama/residency": {
    "track-qualified-investor": "Consegue fazer uma afetação de Investidor Qualificado e mantê-la durante 5 anos",
    "track-friendly-nations": "Nacional de Nações Amigas com laços através de imóvel, depósito ou emprego de US$200,000",
    "track-pensionado": "Reformado com pensão vitalícia garantida de US$1,000+/mês",
    "track-reforestation": "Consegue investir B/.100,000 (provisória) ou B/.350,000 (RP imediata) em florestação certificada",
    "qi-property-tier": "Imóvel de Investidor Qualificado cumpre o escalão correto (US$300,000 novo / US$500,000 revenda)",
    "records": "Consegue documentar com certificados policiais/médicos e provas específicas da via"
  },
  "paraguay/descent-option": {
    "parent-paraguayan": "Progenitor era cidadão paraguaio",
    "permanent-residence": "Estabeleceu residência permanente (radicación permanente) no Paraguai",
    "judicial-declaration": "Adulto capaz de declarar perante um tribunal paraguaio (ou de ratificar aos 18 anos)",
    "records": "Consegue documentar com certidão de nascimento apostilada e traduzida pela CSJ e registos do progenitor"
  },
  "peru/descent": {
    "parent-by-birth": "Progenitor era peruano por nascimento",
    "third-generation": "Linhagem dentro da terceira geração a partir de um cidadão nascido no Peru",
    "records": "Consegue concluir a inscrição consular/na RENIEC com registos apostilados e o DNI do progenitor"
  },
  "slovenia/origin": {
    "parent-slovenian": "Progenitor era cidadão esloveno ao seu nascimento",
    "automatic-origin": "Ambos os progenitores eslovenos, ou nasceu na Eslovênia",
    "declaration-window": "Registado antes dos 18 anos, ou pode declarar entre os 18 e os 36 anos",
    "records": "Consegue documentar com extratos do registo civil e uma certidão de nascimento legalizada"
  },
  "slovenia/article-12": {
    "within-fourth-generation": "Descendente direto de um emigrante esloveno dentro da quarta geração",
    "one-year-residence": "Consegue completar um ano de residência contínua na Eslovênia com estatuto regulado",
    "article-10-standards": "Consegue cumprir os critérios de esloveno básico, subsistência e registo limpo",
    "records": "Consegue documentar a cadeia completa de linhagem e o ano de residência"
  },
  "slovenia/article-13": {
    "within-second-generation": "Emigrante, descendente dentro da segunda geração, ou membro da minoria autóctone",
    "five-years-active-ties": "Consegue documentar 5 anos de envolvimento ativo em organizações eslovenas no estrangeiro",
    "records": "Consegue documentar a linhagem, além de registos de atividade organizacional de 5 anos"
  },
  "south-africa/descent": {
    "parent-citizen-at-birth": "Progenitor detinha a cidadania sul-africana ao seu nascimento (incl. ZACC 8, considerado nunca perdido)",
    "parent-loss-not-reversed": "Progenitor perdeu a cidadania por renúncia da Secção 7, privação da Secção 8, ou antes de 6 de out. de 1995",
    "registration-records": "Consegue concluir o registo DHA-24/BI-24 e BI-529 com prova do estatuto"
  },
  "south-korea/restoration": {
    "personally-held": "Deteve pessoalmente a nacionalidade coreana no passado e perdeu-a",
    "age-65-dual-exception": "65 anos ou mais, restabelece com intenção de residência permanente, pode assinar o Voto de Não Exercício",
    "restoration-steps": "Consegue concluir as etapas de Declaração de Perda, residência doméstica e aprovação do Ministério da Justiça",
    "records": "Consegue documentar com extratos do registo familiar, declaração de perda e certidões apostiladas"
  },
  "st-kitts-and-nevis/descent": {
    "born-1983": "Nascido no estrangeiro em ou após 19 de setembro de 1983",
    "adult": "18 anos ou mais",
    "parent-qualifies": "O progenitor é cidadão ao abrigo das ss. 90/91 da Constituição ou de um registo da s. 3(2)",
    "grandparent-qualifies": "O avô ou a avó tornou-se cidadão na Independência ao abrigo da s. 90(a) ou (b)",
    "records": "Pode reunir o dossiê de linhagem (certidões de nascimento, registos de mudança de nome, passaporte, fotografias, certificados de registo criminal)"
  },
  "st-kitts-and-nevis/investment": {
    "inv-sisc": "Pode contribuir com US$250,000 para a Sustainable Island State Contribution",
    "inv-pbo": "Pode contribuir com US$250,000 para um Public Benefit Project",
    "inv-real-estate": "Pode adquirir imóveis aprovados (US$325,000 condomínio/promotor ou US$600,000 moradia), detenção de 7 anos",
    "agent-interview-biometrics": "Apresentação através de Authorised Agent da CIU; entrevistas (16+) e biometria concluídas"
  },
  "sweden/descent": {
    "parent-swedish": "Progenitor detinha a cidadania sueca à data do seu nascimento",
    "pre-2015-father-bar": "Nascido no estrangeiro antes de 1 de abr. de 2015, filho de pai sueco não casado e de mãe estrangeira",
    "retention-22": "Conservou a cidadania sueca após os 22 anos (residência, afinidade, anos nórdicos ou pedido de conservação)",
    "records": "Pode documentar com prova do Registo da População/passaporte e uma certidão de nascimento completa"
  },
  "trinidad-and-tobago/descent": {
    "parent-or-grandparent-citizen": "Progenitor ou avô detinha a cidadania de T&T à data do seu nascimento",
    "born-after-1976": "Nascido fora de Trinidad e Tobago em ou após 1 de ago. de 1976",
    "records": "Pode documentar a linha ininterrupta e o estatuto do antepassado à data do seu nascimento"
  },
  "tunisia/descent": {
    "parent-tunisian": "Progenitor era nacional tunisino",
    "chain-documented": "Cidadania tunisina do progenitor intermédio documentada e transcrita",
    "records": "Pode concluir a transcrição consular com certidão de nascimento completa e CIN/passaporte do progenitor"
  },
  "turkey/descent": {
    "parent-turkish": "Progenitor era cidadão turco à data do seu nascimento",
    "paternity-established": "Pedido paterno fora do casamento: paternidade legal (soy bağı) estabelecida",
    "records": "Pode documentar com certidão de nascimento apostilada e traduzida para turco e Kimlik/nüfus kaydı do progenitor"
  },
  "turkey/investment": {
    "inv-real-estate": "Pode investir US$400,000 em imóveis elegíveis (anotação de não venda por 3 anos)",
    "inv-500k": "Pode investir US$500,000 em capital, depósito, obrigações, participações em fundos ou pensão BES",
    "inv-jobs": "Pode criar pelo menos 50 postos de trabalho na Turquia",
    "property-type": "Imóvel é kat mülkiyeti / kat irtifakı / urbanizado com edifício (não terreno bruto ou agrícola)",
    "conformity-and-discretion": "Pode obter o Certificado de Conformidade e a autorização de residência para investidores"
  },
  "uae/golden-visa": {
    "gv-real-estate": "Detém imóveis nos Emirados Árabes Unidos avaliados em 2 milhões de AED ou mais",
    "gv-other-categories": "Enquadra-se noutra categoria do Visto Dourado (investidor, fundador, talento, profissional qualificado)",
    "maintain-basis": "Pode manter o fundamento elegível de imóvel, empresa ou emprego",
    "records": "Pode documentar com escrituras, registos autenticados, aprovação médica e registo do Emirates ID"
  },
  "uruguay/descent": {
    "parent-or-grandparent-natural-born": "Progenitor ou avô era uruguaio de nascimento",
    "inscription": "Nascimento estrangeiro inscrito no Registo Civil (Libro de Extranjeros)",
    "records": "Pode documentar com a certidão de nascimento uruguaia do antepassado e registos apostilados"
  },
  "vietnam/facilitated": {
    "parent-or-grandparent-citizen": "Progenitor biológico ou avô ou avó é ou foi cidadão vietnamita",
    "dual-retention": "O outro Estado permite a dupla nacionalidade (para manter um passaporte estrangeiro)",
    "records": "Consegue documentar a cidadania vietnamita do progenitor ou do avô ou avó e apresentar o processo"
  },
  "vietnam/birth-registration": {
    "one-vietnamese-parent": "Criança nascida no estrangeiro, filha de um progenitor vietnamita e de um progenitor estrangeiro",
    "parental-agreement": "Ambos os progenitores concordaram formalmente em optar pela cidadania vietnamita no registo de nascimento"
  }
};

  function answerLabel(a) {
    return a === 'yes' ? 'Sim' : a === 'no' ? 'Não' : 'Não tenho certeza';
  }

  /* Compact plain-English summary of the questions actually answered,
   * e.g. "Parent born on the island of Ireland: No; Grandparent born
   * on the island of Ireland: Yes". Capped so the URL stays short. */
  function buildSummaryText(country, route, answers) {
    var labels = SHORT_LABELS[country.id + '/' + route.id] || {};
    var parts = [];
    route.questions.forEach(function (q) {
      if (!isVisible(q, answers)) return;
      var a = answers[q.id];
      if (a !== 'yes' && a !== 'no' && a !== 'unsure') return;
      parts.push((labels[q.id] || q.id) + ': ' + answerLabel(a));
    });
    var text = parts.join('; ');
    while (text.length > 320 && parts.length > 1) {
      parts.pop();
      text = parts.join('; ');
    }
    if (text.length > 320) text = text.slice(0, 317) + '...';
    return text;
  }

  /* ---------- evaluation ---------- */

  function findCountry(id) {
    for (var i = 0; i < DATA.countries.length; i++) {
      if (DATA.countries[i].id === id) return DATA.countries[i];
    }
    return null;
  }

  function findRoute(country, id) {
    for (var i = 0; i < country.routes.length; i++) {
      if (country.routes[i].id === id) return country.routes[i];
    }
    return null;
  }

  function isVisible(q, answers) {
    if (!q.showIf) return true;
    return answers[q.showIf.q] === q.showIf.is;
  }

  /* Walk the route's questions in order against the answers given.
   * Returns one of:
   *   { state: 'pending' }                                  - more answers needed
   *   { state: 'open'|'closed'|'depends', reasons: [...] }  - a result
   */
  function evaluate(route, answers) {
    var dependsReasons = [];
    var groups = {}; // anyOf group -> { yes: bool, unsure: bool }
    var i, q, a;

    for (i = 0; i < route.questions.length; i++) {
      q = route.questions[i];
      if (!isVisible(q, answers)) continue;
      a = answers[q.id];
      if (a !== 'yes' && a !== 'no' && a !== 'unsure') {
        return { state: 'pending' };
      }
      if (q.anyOf) {
        if (!groups[q.anyOf]) groups[q.anyOf] = { yes: false, unsure: false };
        if (a === 'yes') groups[q.anyOf].yes = true;
        if (a === 'unsure') groups[q.anyOf].unsure = true;
      }
      if (q.openIf && a === q.openIf) {
        return { state: 'open', reasons: [q.note, route.openWhy] };
      }
      if (q.failIf && a === q.failIf) {
        if (q.failOutcome === 'depends') {
          return { state: 'depends', reasons: [q.note] };
        }
        return { state: 'closed', reasons: [q.note] };
      }
      if (q.dependsIf && a === q.dependsIf) {
        dependsReasons.push(q.note);
      }
      if (a === 'unsure' && !q.anyOf) {
        dependsReasons.push(q.note);
      }
    }

    if (route.anyGroups) {
      for (var g in route.anyGroups) {
        if (!Object.prototype.hasOwnProperty.call(route.anyGroups, g)) continue;
        var grp = groups[g] || { yes: false, unsure: false };
        if (!grp.yes) {
          if (grp.unsure) {
            return { state: 'depends', reasons: [route.anyGroups[g].note] };
          }
          return { state: 'closed', reasons: [route.anyGroups[g].note] };
        }
      }
    }

    if (dependsReasons.length) {
      return { state: 'depends', reasons: dependsReasons };
    }
    return { state: 'open', reasons: [route.openWhy] };
  }

  /* ---------- rendering ---------- */

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function init() {
    var root = document.getElementById('eligibility-checker');
    if (!root) return;

    var countrySelect = document.getElementById('checker-country');
    var routeWrap = document.getElementById('checker-route-wrap');
    var routeSelect = document.getElementById('checker-route');
    var routeSummary = document.getElementById('checker-route-summary');
    var questionsWrap = document.getElementById('checker-questions');
    var resultWrap = document.getElementById('checker-result');
    var restartBtn = document.getElementById('checker-restart');

    var answers = {};

    DATA.countries.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.name;
      countrySelect.appendChild(opt);
    });

    function currentRoute() {
      var country = findCountry(countrySelect.value);
      if (!country) return null;
      return findRoute(country, routeSelect.value);
    }

    function renderRoutes() {
      var country = findCountry(countrySelect.value);
      routeSelect.innerHTML = '';
      answers = {};
      questionsWrap.innerHTML = '';
      resultWrap.innerHTML = '';
      resultWrap.hidden = true;
      restartBtn.hidden = true;
      if (!country) {
        routeWrap.hidden = true;
        routeSummary.textContent = '';
        return;
      }
      country.routes.forEach(function (r) {
        var opt = document.createElement('option');
        opt.value = r.id;
        opt.textContent = r.name;
        routeSelect.appendChild(opt);
      });
      routeWrap.hidden = false;
      renderQuestions();
    }

    function renderQuestions() {
      var route = currentRoute();
      questionsWrap.innerHTML = '';
      resultWrap.innerHTML = '';
      resultWrap.hidden = true;
      restartBtn.hidden = true;
      if (!route) {
        routeSummary.textContent = '';
        return;
      }
      routeSummary.textContent = route.summary;

      var shown = 0;
      for (var qi = 0; qi < route.questions.length; qi++) {
        var q = route.questions[qi];
        if (!isVisible(q, answers)) continue;
        shown++;
        var block = el('fieldset', 'checker-question');
        var legend = el('legend', 'checker-question-text', shown + '. ' + q.text);
        block.appendChild(legend);
        ['yes', 'no', 'unsure'].forEach(function (val) {
          var label = el('label', 'checker-answer');
          var input = document.createElement('input');
          input.type = 'radio';
          input.name = 'q-' + q.id;
          input.value = val;
          if (answers[q.id] === val) input.checked = true;
          input.addEventListener('change', function () {
            answers[q.id] = val;
            renderQuestions();
          });
          label.appendChild(input);
          label.appendChild(document.createTextNode(
            val === 'yes' ? ' Sim' : val === 'no' ? ' Não' : ' Não tenho certeza'
          ));
          block.appendChild(label);
        });
        questionsWrap.appendChild(block);

        /* Progressive disclosure: stop revealing further questions once
         * one is unanswered, or once an answer settles the flow. */
        var a = answers[q.id];
        if (a !== 'yes' && a !== 'no' && a !== 'unsure') break;
        if (q.openIf && a === q.openIf) break;
        if (q.failIf && a === q.failIf) break;
      }

      var result = evaluate(route, answers);
      if (result.state !== 'pending') {
        renderResult(route, result);
      }
    }

    function renderResult(route, result) {
      var country = findCountry(countrySelect.value);
      resultWrap.innerHTML = '';

      var headingText = result.state === 'open'
        ? 'Segundo o guia, esta rota parece aberta no seu caso'
        : result.state === 'closed'
          ? 'Com estes dados, esta rota parece encerrada'
          : 'Depende de factos que um escritório deve verificar';
      resultWrap.appendChild(el('h3', 'checker-result-heading checker-result-' + result.state, headingText));

      var whyTitle = el('p', 'checker-result-why-title', 'Motivos:');
      resultWrap.appendChild(whyTitle);
      var list = el('ul', 'checker-result-reasons');
      result.reasons.forEach(function (r) {
        list.appendChild(el('li', null, r));
      });
      resultWrap.appendChild(list);

      var links = el('p', 'checker-result-links');
      var guideLink = document.createElement('a');
      guideLink.href = country.guide;
      guideLink.textContent = 'Leia o guia completo de ' + country.name;
      links.appendChild(guideLink);
      resultWrap.appendChild(links);

      var cta = document.createElement('a');
      cta.className = 'checker-cta';
      /* Carry the visitor's own context to the guide's inquiry form:
       * country slug, the form's route value, the checker's route
       * label, the outcome state, and a compact summary of the
       * answers they gave. assets/form.js reads these parameters and
       * pre-fills the form. If the visitor never clicks, nothing
       * leaves this page. */
      cta.href = country.guide +
        '?from=checker' +
        '&country=' + encodeURIComponent(country.id) +
        '&route=' + encodeURIComponent(formRouteFor(country.id, route.id)) +
        '&route_label=' + encodeURIComponent(route.name) +
        '&outcome=' + encodeURIComponent(result.state) +
        '&summary=' + encodeURIComponent(buildSummaryText(country, route, answers)) +
        '#inquiry';
      cta.textContent = 'Pergunte sobre ' + country.name + ': envie uma consulta';
      resultWrap.appendChild(cta);

      resultWrap.hidden = false;
      restartBtn.hidden = false;
    }

    countrySelect.addEventListener('change', renderRoutes);
    routeSelect.addEventListener('change', function () {
      answers = {};
      renderQuestions();
    });
    restartBtn.addEventListener('click', function () {
      answers = {};
      countrySelect.value = '';
      renderRoutes();
      countrySelect.focus();
    });

    routeWrap.hidden = true;
    resultWrap.hidden = true;
    restartBtn.hidden = true;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      DATA: DATA,
      evaluate: evaluate,
      formRouteFor: formRouteFor,
      buildSummaryText: buildSummaryText
    };
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})();
