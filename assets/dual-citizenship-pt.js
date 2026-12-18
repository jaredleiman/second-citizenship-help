/* Second Citizenship Help: verificador de dupla cidadania (versão em português).
 *
 * Toda a lógica é executada no navegador do visitante a partir do
 * objeto de dados abaixo. O verificador não armazena nada, não rastreia
 * nada e não faz nenhuma chamada de rede.
 *
 * Cada veredito e cada explicação provêm do guia do país correspondente
 * neste site: a posição que o próprio guia estabelece sobre a dupla
 * nacionalidade, na seção do guia nomeada no campo `source` de cada
 * entrada. Os guias que não estabelecem nenhuma posição sobre a dupla
 * nacionalidade são incluídos nos dados com um veredito nulo, e o
 * verificador mostra-os como ainda não cobertos em vez de responder a
 * partir de fontes externas. O verificador apresenta informações
 * gerais provenientes apenas dos guias; não é aconselhamento jurídico.
 *
 * Esta é uma tradução fiel do conjunto de dados em inglês verificado:
 * cada veredito, regra de origem e afirmação significa exatamente o
 * mesmo que no original.
 *
 * Vereditos:
 *   allowed     - o guia estabelece que o país permite manter a sua
 *                 cidadania juntamente com uma existente.
 *   restricted  - o guia estabelece uma permissão com condições, ou
 *                 uma que cobre algumas rotas e não outras.
 *   not_allowed - o guia estabelece que o país proíbe a dupla
 *                 nacionalidade, ou exige a renúncia.
 *   special     - o guia cobre um estatuto que não é cidadania de
 *                 todo (OCI, Direito de Residência, residência),
 *                 pelo que não há uma resposta de dupla cidadania
 *                 para dar.
 *
 * Quatro entradas dependem também da cidadania atual do visitante,
 * porque os seus guias fazem a resposta depender dela: a lista de
 * países permitidos da Letônia e as isenções de renúncia da Espanha
 * (originAllowed), e as proibições legais para origens específicas
 * nos guias do Quirguistão e da Índia (originBlocked).
 */
(function () {
  'use strict';

  var VERDICT_LABELS = {
    allowed: 'Permitida',
    restricted: 'Restrita ou condicional',
    not_allowed: 'Não permitida',
    special: 'Um estatuto especial em seu lugar'
  };

  var ORIGINS = [
    { id: 'united-states', name: 'Estados Unidos' },
    { id: 'canada', name: 'Canadá' },
    { id: 'united-kingdom', name: 'Reino Unido' },
    { id: 'australia', name: 'Austrália' },
    { id: 'new-zealand', name: 'Nova Zelândia' },
    { id: 'brazil', name: 'Brasil' },
    { id: 'mexico', name: 'México' },
    { id: 'argentina', name: 'Argentina' },
    { id: 'colombia', name: 'Colômbia' },
    { id: 'philippines', name: 'Filipinas' },
    { id: 'south-africa', name: 'África do Sul' },
    { id: 'israel', name: 'Israel' },
    { id: 'japan', name: 'Japão' },
    { id: 'south-korea', name: 'Coreia do Sul' },
    { id: 'india', name: 'Índia' },
    { id: 'pakistan', name: 'Paquistão' },
    { id: 'bangladesh', name: 'Bangladesh' },
    { id: 'china', name: 'China' },
    { id: 'kazakhstan', name: 'Cazaquistão' },
    { id: 'uzbekistan', name: 'Uzbequistão' },
    { id: 'tajikistan', name: 'Tajiquistão' },
    { id: 'russia', name: 'Rússia' },
    { id: 'ukraine', name: 'Ucrânia' }
  ];

  var DATA = {
    countries: [
      {
        id: "albania", name: "Albânia", guide: "../albania.html", verdict: "allowed",
        source: "Guia da Albânia, perguntas frequentes: «A Albânia permite a dupla cidadania?»",
        explanation: "A Lei n.º 113/2020 permite a dupla e a múltipla cidadania. Adquirir a cidadania albanesa por origem ou por naturalização não exige renunciar a uma nacionalidade existente segundo a legislação albanesa."
      },
      {
        id: "antigua-and-barbuda", name: "Antígua e Barbuda", guide: "../antigua-and-barbuda.html", verdict: "allowed",
        source: "Guia de Antígua e Barbuda, perguntas frequentes: «Antígua e Barbuda permite a dupla cidadania para requerentes do CIP?»",
        explanation: "Antígua e Barbuda permite a dupla e a múltipla cidadania. Os requerentes de cidadania por investimento não têm de renunciar à sua nacionalidade existente."
      },
      {
        id: "argentina", name: "Argentina", guide: "argentina.html", verdict: "allowed",
        source: "Guia da Argentina, perguntas frequentes: «A Argentina exige renunciar à cidadania anterior ao exercer a opção ou ao naturalizar-se?»",
        explanation: "A Lei 346 não exige que os requerentes que exercem a opção ou se naturalizam como cidadãos argentinos renunciem à sua nacionalidade anterior. A sobrevivência da cidadania de origem depende das normas do próprio país de origem."
      },
      {
        id: "armenia", name: "Armênia", guide: "../armenia.html", verdict: "allowed",
        source: "Guia da Armênia, perguntas frequentes: «A Armênia exige renunciar à cidadania existente ao abrigo do Artigo 13(3)?»",
        explanation: "A Armênia reconhece a dupla e a múltipla nacionalidade na íntegra. Os armênios étnicos que recebem a cidadania por decreto presidencial ao abrigo do Artigo 13(3) mantêm a sua nacionalidade estrangeira existente depois de prestar o juramento."
      },
      {
        id: "australia", name: "Austrália", guide: "../australia.html", verdict: "allowed",
        source: "Guia da Austrália, perguntas frequentes: «A Austrália permite a dupla cidadania?»",
        explanation: "A Austrália permite a dupla e a múltipla cidadania, pelo que nenhuma rota do guia exige renunciar à cidadania dos EUA ou a qualquer outra cidadania existente. A sobrevivência da outra cidadania é decidida pela legislação desse país."
      },
      {
        id: "austria", name: "Áustria", guide: "austria.html", verdict: "restricted",
        source: "Guia da Áustria, resumo introdutório e «Três formas de os pedidos austríacos falharem»",
        explanation: "A Áustria mantém uma regra geral rigorosa contra a dupla cidadania, e a naturalização ordinária de dez anos ao abrigo da Seção 10 da StbG exige geralmente a liberação formal da cidadania anterior antes de a nacionalidade austríaca ser conferida. A exceção que o guia cobre é a restauração ao abrigo da Seção 58c, que permite manter a cidadania anterior."
      },
      {
        id: "bahamas", name: "Bahamas", guide: "../bahamas.html", verdict: "not_allowed",
        source: "Guia das Bahamas, perguntas frequentes: «As Bahamas oferecem cidadania por investimento ou permitem a dupla cidadania de adultos?»",
        explanation: "As Bahamas não mantêm nenhum programa de cidadania por investimento, e a dupla cidadania de adultos é proibida pela legislação de nacionalidade das Bahamas. Prosseguir a naturalização após residência prolongada exige geralmente renunciar às cidadanias existentes, e a Residência Permanente Econômica nunca confere a nacionalidade das Bahamas nem um passaporte."
      },
      {
        id: "bahrain", name: "Bahrein", guide: "../bahrain.html", verdict: "not_allowed",
        source: "Guia do Bahrein, perguntas frequentes: «A Residência Dourada (Golden Residency) do Bahrein conduz alguma vez à cidadania do Bahrein?»",
        explanation: "A nacionalidade do Bahrein é regida pela Lei da Cidadania do Bahrein de 1963, na qual a naturalização é discricionária e geralmente incompatível com a dupla cidadania. A Residência Dourada coberta no guia nunca se converte em cidadania, por mais tempo que seja mantida."
      },
      {
        id: "barbados", name: "Barbados", guide: "../barbados.html", verdict: "allowed",
        source: "Guia de Barbados, «Autorizações de residência ativas de Barbados»",
        explanation: "Barbados reconhece a dupla e a múltipla cidadania sem exigir a renúncia à nacionalidade existente, embora nenhuma das duas rotas de residência descritas no guia confira diretamente a cidadania de Barbados."
      },
      {
        id: "belgium", name: "Bélgica", guide: "../belgium.html", verdict: "allowed",
        source: "Guia da Bélgica, «Descendência: filiação do Artigo 8 e conservação aos 28 anos do Artigo 22»",
        explanation: "A Bélgica permite a plena dupla nacionalidade desde 28 de abril de 2008, e adquirir outra cidadania já não levanta questões de renúncia. Resta uma regra de conservação: os duplos nacionais nascidos no estrangeiro depois de 1 de janeiro de 1967 perdem a nacionalidade belga aos 28 anos, a menos que tomem uma medida prevista na lei entre os 18 e os 28 anos, como obter ou renovar um passaporte belga ou um eID."
      },
      {
        id: "belize", name: "Belize", guide: "../belize.html", verdict: "allowed",
        source: "Guia de Belize, «QRP de Belize versus Residência Permanente do Departamento de Imigração»",
        explanation: "Belize permite a dupla nacionalidade ao abrigo da Lei da Nacionalidade de Belize (Cap. 161) e reconhece a dupla cidadania. Os titulares de residência permanente podem, separadamente, requerer a cidadania por registro após cinco anos de residência permanente."
      },
      {
        id: "bolivia", name: "Bolívia", guide: "../bolivia.html", verdict: "allowed",
        source: "Guia da Bolívia, perguntas frequentes: «Registrar a cidadania boliviana ou adquirir outro passaporte afetará a dupla nacionalidade?»",
        explanation: "A dupla e a múltipla cidadania gozam de proteção constitucional expressa ao abrigo do Artigo 143(I) da Constituição de 2009. Os bolivianos mantêm a sua nacionalidade quando se casam com estrangeiros ou adquirem outra cidadania."
      },
      {
        id: "bosnia", name: "Bósnia e Herzegovina", guide: "../bosnia.html", verdict: "restricted",
        source: "Guia da Bósnia e Herzegovina, perguntas frequentes: «A Bósnia e Herzegovina permite a dupla cidadania?»",
        explanation: "Ao abrigo do Artigo 4 da Lei da Cidadania, a Bósnia e Herzegovina permite a dupla cidadania apenas com Estados que tenham um acordo bilateral de dupla cidadania ratificado com a BiH. Na naturalização ordinária ao abrigo do Artigo 9, os nacionais de países sem esse tratado são geralmente obrigados a renunciar à sua cidadania anterior."
      },
      {
        id: "brazil", name: "Brasil", guide: "brazil.html", verdict: "allowed",
        source: "Guia do Brasil, «Base legal e a emenda de outubro de 2023»",
        explanation: "A Emenda Constitucional n.º 131 de 2023 revisou o Artigo 12 da Constituição Federal para abolir a perda automática da cidadania brasileira ao adquirir outra nacionalidade. A nacionalidade brasileira agora só termina por cancelamento judicial por fraude ou por infrações constitucionais, ou por renúncia voluntária expressa que não cause apatridia."
      },
      {
        id: "bulgaria", name: "Bulgária", guide: "bulgaria.html", verdict: "restricted",
        source: "Guia da Bulgária, «Três formas de os pedidos búlgaros falharem»",
        explanation: "A posição divide-se por rota. Os requerentes por descendência e origem ao abrigo do Artigo 15 podem manter a cidadania anterior, enquanto a naturalização ordinária após cinco anos de residência permanente ao abrigo do Artigo 12 exige geralmente a liberação da nacionalidade estrangeira para nacionais de fora da UE/EEE/Suíça, fora de exceções legais restritas."
      },
      {
        id: "canada", name: "Canadá", guide: "canada.html", verdict: "allowed",
        source: "Guia do Canadá, «Cidadania por descendência e o Formulário CIT 0001»",
        explanation: "O Canadá não impõe nenhuma restrição à dupla ou múltipla nacionalidade. Obter um Certificado de Cidadania por descendência não exige renunciar à cidadania dos EUA ou a outra cidadania estrangeira."
      },
      {
        id: "chile", name: "Chile", guide: "../chile.html", verdict: "allowed",
        source: "Guia do Chile, «A dupla nacionalidade na Constituição»",
        explanation: "A orientação consular chilena trata a dupla nacionalidade como permitida, e reconhecer a nacionalidade chilena por descendência não exige renunciar a uma cidadania existente segundo a legislação chilena. O Artigo 11 da Constituição enumera as causas de perda, incluindo a naturalização voluntária no estrangeiro, com exceções para a Espanha e países com tratado, pelo que os chilenos que tomam outra cidadania devem ler essas causas primeiro."
      },
      {
        id: "colombia", name: "Colômbia", guide: "../colombia.html", verdict: "allowed",
        source: "Guia da Colômbia, perguntas frequentes: «A Colômbia permite a dupla cidadania, e como devem os duplos cidadãos viajar para a Colômbia?»",
        explanation: "O Artigo 96 da Constituição protege a dupla nacionalidade, pelo que adquirir outra nacionalidade nunca causa a perda do estatuto colombiano. Uma vez reconhecidos ou naturalizados, os duplos cidadãos devem usar os documentos de identidade e o passaporte colombianos ao entrar e sair da Colômbia."
      },
      {
        id: "costa-rica", name: "Costa Rica", guide: "../costa-rica.html", verdict: "allowed",
        source: "Guia da Costa Rica, «Cidadania por descendência e o limite constitucional dos 25 anos»",
        explanation: "A Costa Rica permite a dupla e a múltipla cidadania na íntegra. Ao abrigo dos Artigos 16 e 17 da Constituição, a nacionalidade costa-riquenha é irrenunciável e sobrevive à naturalização estrangeira."
      },
      {
        id: "croatia", name: "Croácia", guide: "croatia.html", verdict: "restricted",
        source: "Guia da Croácia, resumo introdutório",
        explanation: "A isenção que o guia estabelece é específica da rota: os descendentes de emigrantes ao abrigo do Artigo 11 estão isentos de renunciar à nacionalidade estrangeira existente, e do requisito de oito anos de residência. Essa isenção é estabelecida para a rota dos emigrantes, não como uma permissão geral em toda a naturalização croata."
      },
      {
        id: "cyprus", name: "Chipre", guide: "../cyprus.html", verdict: "allowed",
        source: "Guia de Chipre, perguntas frequentes: «Chipre permite a dupla cidadania para requerentes por descendência e naturalização?»",
        explanation: "A República de Chipre permite a dupla cidadania, pelo que registrar a cidadania por descendência cipriota ou naturalizar-se após residência qualificada não exige renunciar à cidadania anterior segundo a legislação cipriota."
      },
      {
        id: "czechia", name: "Tchéquia", guide: "czechia.html", verdict: "allowed",
        source: "Guia da Tchéquia, perguntas frequentes: «A Tchéquia permite a dupla cidadania?»",
        explanation: "Desde que a atual Lei da Cidadania entrou em vigor em 1 de janeiro de 2014, a Tchéquia permite a dupla e a múltipla cidadania, tanto para os declarantes da Seção 31 como para os requerentes que se naturalizam através da residência permanente."
      },
      {
        id: "denmark", name: "Dinamarca", guide: "../denmark.html", verdict: "allowed",
        source: "Guia da Dinamarca, «Descendência: transmissão parental da Seção 1 e marcos de conservação da Seção 8»",
        explanation: "A Dinamarca permite a dupla cidadania desde 1 de setembro de 2015. A condição a observar é a conservação: os duplos nacionais nascidos no estrangeiro enfrentam a expiração automática aos 22 anos ao abrigo da Seção 8, a menos que cumpram os vínculos legais de residência ou estadia com a Dinamarca ou a região nórdica, ou obtenham previamente uma decisão de conservação."
      },
      {
        id: "dominica", name: "Dominica", guide: "../dominica.html", verdict: "allowed",
        source: "Guia da Dominica, perguntas frequentes: «Obter a cidadania da Dominica por investimento exige renunciar à nacionalidade existente ou mudar-se para a ilha?»",
        explanation: "A dupla e a múltipla nacionalidade são permitidas ao abrigo do Capítulo VII da Constituição e da Lei da Cidadania. Os investidores aprovados mantêm as cidadanias anteriores sem renúncia, e a Dominica não impõe nenhum dever de residência física, nem antes da apresentação nem depois de receber a cidadania."
      },
      {
        id: "dominican-republic", name: "República Dominicana", guide: "../dominican-republic.html", verdict: "allowed",
        source: "Guia da República Dominicana, perguntas frequentes: «A República Dominicana permite a dupla cidadania?»",
        explanation: "O Artigo 20 da Constituição permite expressamente a dupla nacionalidade sem perda da cidadania dominicana, e o Artigo 18(4) reconhece os filhos nascidos no estrangeiro de um progenitor dominicano como nacionais, mesmo quando a nacionalidade do local de nascimento também se aplica. A única exceção que o guia nomeia aplica-se aos candidatos a Presidente ou Vice-Presidente."
      },
      {
        id: "ecuador", name: "Equador", guide: "../ecuador.html", verdict: "allowed",
        source: "Guia do Equador, resumo introdutório",
        explanation: "O Artigo 6 da Constituição garante que a nacionalidade equatoriana nunca se perde por casamento, divórcio ou aquisição de outra nacionalidade, permitindo a dupla cidadania tanto no reconhecimento por nascimento como na naturalização."
      },
      {
        id: "egypt", name: "Egito", guide: "../egypt.html", verdict: "restricted",
        source: "Guia do Egito, perguntas frequentes: «O Egito permite a dupla cidadania?»",
        explanation: "O Egito restringe a dupla nacionalidade ao abrigo do Artigo 10 da Lei n.º 26 de 1975. Um egípcio não pode adquirir uma nacionalidade estrangeira senão depois de obter permissão por decreto do Ministro do Interior, e manter a nacionalidade egípcia exige que a permissão cubra também a manutenção, além de uma declaração do desejo de beneficiar dessa manutenção no prazo de um ano a contar da aquisição da nacionalidade estrangeira."
      },
      {
        id: "el-salvador", name: "El Salvador", guide: "../el-salvador.html", verdict: "allowed",
        source: "Guia de El Salvador, «Adoção dos termos do Freedom Visa de El Salvador»",
        explanation: "O Artigo 91 da Constituição garante a dupla ou múltipla nacionalidade irrevogável aos salvadorenhos de nascimento, e a legislação salvadorenha não exige que os candidatos à naturalização pelo Freedom Visa renunciem às cidadanias existentes."
      },
      {
        id: "estonia", name: "Estônia", guide: "../estonia.html", verdict: "not_allowed",
        source: "Guia da Estônia, «Base legal sobre a dupla cidadania»",
        explanation: "A Lei da Cidadania proíbe um cidadão estoniano de deter simultaneamente outra nacionalidade, e os requerentes de naturalização devem renunciar à cidadania anterior. A única nuance é protetora e não permissiva: a cidadania adquirida por nascimento não pode ser retirada, pelo que uma pessoa que detém a cidadania estoniana por nascimento juntamente com outra nacionalidade adquirida ao nascer não pode ser privada à força do estatuto estoniano."
      },
      {
        id: "finland", name: "Finlândia", guide: "../finland.html", verdict: "allowed",
        source: "Guia da Finlândia, perguntas frequentes: «A Finlândia exige renunciar a um passaporte estrangeiro ao readquirir ou reivindicar a cidadania por descendência?»",
        explanation: "A Finlândia aceita a múltipla cidadania sem renúncia desde que a Lei da Nacionalidade (Kansalaisuuslaki 359/2003) entrou em vigor em 1 de junho de 2003. Os duplos nacionais nascidos no estrangeiro perdem a cidadania aos 22 anos ao abrigo da Seção 34, a menos que estabeleçam uma ligação suficiente entre os 18 e os 21 anos, ou através de sete anos de residência nórdica."
      },
      {
        id: "france", name: "França", guide: "france.html", verdict: "allowed",
        source: "Guia da França, perguntas frequentes: «Adquirir a cidadania francesa exige renunciar à minha nacionalidade existente?»",
        explanation: "A França permite múltiplas nacionalidades, pelo que obter a cidadania francesa por filiação, declaração por casamento ou naturalização por decreto não exige renunciar à cidadania anterior segundo a legislação francesa."
      },
      {
        id: "germany", name: "Alemanha", guide: "germany.html", verdict: "allowed",
        source: "Guia da Alemanha, perguntas frequentes: «Tenho de renunciar à minha cidadania existente para me tornar alemão?»",
        explanation: "Ao abrigo da atual Lei da Nacionalidade da Alemanha, a dupla e a múltipla cidadania são permitidas na descendência, na restauração, na declaração, na naturalização por casamento e na naturalização por cinco anos de residência, embora os requerentes devam verificar se o seu próprio país restringe a dupla nacionalidade."
      },
      {
        id: "greece", name: "Grécia", guide: "greece.html", verdict: "allowed",
        source: "Guia da Grécia, «A dupla cidadania no Código da Cidadania»",
        explanation: "A legislação grega trata as pessoas com mais de uma nacionalidade, sendo uma delas grega, como cidadãos gregos, e o Código da Cidadania (Lei 3284/2004) não exige que uma pessoa reconhecida como grega por descendência renuncie a uma cidadania existente. Ao abrigo do Artigo 16 do Código, adquirir uma cidadania estrangeira só termina a cidadania grega com permissão do Ministro do Interior."
      },
      {
        id: "grenada", name: "Granada", guide: "../grenada.html", verdict: "allowed",
        source: "Guia de Granada, «Categorias de cidadania por investimento de Granada»",
        explanation: "Granada concede a cidadania diretamente após a aprovação, em vez de um cartão de residência provisório, e a Seção 99 da Ordem Constitucional de Granada de 1973, juntamente com a Lei da Cidadania, permite explicitamente a dupla e a múltipla nacionalidade."
      },
      {
        id: "guatemala", name: "Guatemala", guide: "../guatemala.html", verdict: "allowed",
        source: "Guia da Guatemala, «Registro de Guatemalteco de Origen através do MINEX e do RENAP»",
        explanation: "A dupla cidadania está salvaguardada para os guatemaltecos de origen ao abrigo do Artigo 144 da Constituição e dos Artigos 3 e 5 do Decreto 1613, e adquirir outra cidadania não retira a nacionalidade guatemalteca de origem. Dentro do território guatemalteco, porém, o Estado reconhece exclusivamente a nacionalidade guatemalteca, pelo que os duplos nacionais não podem invocar proteção diplomática estrangeira contra a Guatemala enquanto estiverem presentes no país."
      },
      {
        id: "honduras", name: "Honduras", guide: "../honduras.html", verdict: "restricted",
        source: "Guia de Honduras, perguntas frequentes: «Quais artigos constitucionais regem a dupla cidadania em Honduras?»",
        explanation: "As regras divergem fortemente consoante a forma como a cidadania foi adquirida. O Artigo 28 protege os hondurenhos de nascimento contra a perda da nacionalidade ao tomar uma segunda cidadania, enquanto o Artigo 29 retira a nacionalidade hondurenha aos cidadãos naturalizados que se naturalizam noutro país."
      },
      {
        id: "hong-kong", name: "Hong Kong", guide: "../hong-kong.html", verdict: "special",
        source: "Guia de Hong Kong, perguntas frequentes: «Obter o Direito de Residência (Right of Abode) em Hong Kong concede um passaporte da RAE de Hong Kong?»",
        explanation: "Hong Kong não emite uma cidadania separada. O Direito de Residência (Right of Abode) é um estatuto de residência que permite aos estrangeiros manter a sua cidadania de origem, mas deter um passaporte da RAE de Hong Kong exige a nacionalidade chinesa, e os estrangeiros que se naturalizam como cidadãos chineses através do Departamento de Imigração devem renunciar à nacionalidade anterior."
      },
      {
        id: "hungary", name: "Hungria", guide: "hungary.html", verdict: "allowed",
        source: "Guia da Hungria, perguntas frequentes: «A Hungria permite a dupla cidadania para requerentes de naturalização simplificada?»",
        explanation: "A legislação húngara permite a dupla e a múltipla cidadania, pelo que adquirir a cidadania húngara por naturalização simplificada, verificação ou naturalização ordinária não exige renunciar a uma nacionalidade existente segundo a legislação húngara."
      },
      {
        id: "india", name: "Índia", guide: "../india.html", verdict: "special",
        source: "Guia da Índia, perguntas frequentes: «Um cartão de Cidadão Ultramarino da Índia (OCI) é cidadania indiana ou dupla cidadania?»",
        explanation: "A Índia não permite a dupla cidadania ao abrigo do Artigo 9 da Constituição e da Seção 9 da Lei da Cidadania de 1955: qualquer cidadão indiano que adquira voluntariamente uma cidadania estrangeira deixa de ser cidadão indiano. O estatuto que o guia cobre em seu lugar é o registro de Cidadão Ultramarino da Índia (OCI) ao abrigo da Seção 7A, um estatuto de visto vitalício de múltiplas entradas. O OCI não é cidadania indiana e não confere direitos de voto.",
        originBlocked: {
          origins: ["pakistan", "bangladesh"],
          verdict: "not_allowed",
          note: "Com a sua cidadania atual, este estatuto está fechado: o guia da Índia estabelece que qualquer pessoa que é ou alguma vez foi cidadã do Paquistão ou do Bangladesh está legalmente impedida de se registrar como OCI."
        }
      },
      {
        id: "indonesia", name: "Indonésia", guide: "../indonesia.html", verdict: "not_allowed",
        source: "Guia da Indonésia, perguntas frequentes: «Um cidadão dos EUA de descendência indonésia pode deter dupla cidadania indonésia como adulto?»",
        explanation: "A Lei n.º 12 de 2006 proíbe a dupla cidadania de adultos, e qualquer via separada de naturalização de adultos exige a entrega da nacionalidade estrangeira anterior. Um filho de progenitor indonésio pode deter dupla cidadania limitada (kewarganegaraan ganda terbatas) apenas enquanto menor ao abrigo do Artigo 6, e deve escolher formalmente uma nacionalidade no prazo de três anos após completar 18 anos, o mais tardar aos 21. O Golden Visa e as autorizações de estadia do guia não conferem cidadania."
      },
      {
        id: "ireland", name: "Irlanda", guide: "ireland.html", verdict: "allowed",
        source: "Guia da Irlanda, perguntas frequentes: «A Irlanda permite a dupla cidadania para requerentes por descendência e naturalização?»",
        explanation: "A Irlanda permite a dupla cidadania, pelo que obter a cidadania irlandesa através do Registro de Nascimentos no Estrangeiro (Foreign Births Register) ou através da naturalização não exige renunciar a uma nacionalidade existente segundo a legislação irlandesa."
      },
      {
        id: "israel", name: "Israel", guide: "../israel.html", verdict: "allowed",
        source: "Guia de Israel, «Autorizações de residência e naturalização geral»",
        explanation: "Os imigrantes ao abrigo da Lei do Retorno podem manter a dupla cidadania. A condição de renúncia recai sobre a via separada: a naturalização geral ao abrigo da Lei da Nacionalidade para residentes não abrangidos pela Lei do Retorno exige geralmente renunciar à nacionalidade estrangeira existente."
      },
      {
        id: "italy", name: "Itália", guide: "italy.html", verdict: "allowed",
        source: "Guia da Itália, «A dupla cidadania na Lei 91/1992»",
        explanation: "A dupla cidadania é permitida pela legislação italiana. O Artigo 11 da Lei 91/1992 dispõe que um cidadão italiano que adquire outra cidadania mantém a cidadania italiana, a menos que renuncie expressamente a ela, e reivindicar a cidadania italiana por descendência ou casamento não exige renunciar a uma cidadania atual segundo a legislação italiana."
      },
      {
        id: "jamaica", name: "Jamaica", guide: "../jamaica.html", verdict: "allowed",
        source: "Guia da Jamaica, perguntas frequentes: «A Jamaica permite a dupla cidadania para requerentes por descendência e casamento?»",
        explanation: "A Jamaica reconhece e aceita oficialmente a dupla cidadania em todas as suas vias de nacionalidade, administradas pela Agência de Passaportes, Imigração e Cidadania (PICA). Aconselha-se apenas aos requerentes que verifiquem se o seu outro país de nacionalidade também permite deter um segundo passaporte."
      },
      {
        id: "kosovo", name: "Kosovo", guide: "../kosovo.html", verdict: "allowed",
        source: "Guia do Kosovo, resumo introdutório",
        explanation: "O Artigo 4 da Lei da Cidadania permite a plena múltipla cidadania. A advertência que o guia levanta é prática: o reconhecimento diplomático do Kosovo é parcial, pelo que os duplos nacionais normalmente mantêm e viajam com o seu outro passaporte ao visitar jurisdições que não o reconhecem."
      },
      {
        id: "kyrgyzstan", name: "Quirguistão", guide: "../kyrgyzstan.html", verdict: "restricted",
        source: "Guia do Quirguistão, «Base legal e regras de dupla nacionalidade»",
        explanation: "A dupla cidadania com Estados limítrofes (Cazaquistão, Uzbequistão, Tajiquistão e China) é proibida e desencadeia a perda automática da nacionalidade quirguiz. Para outras nacionalidades, o Artigo 14(2) continua a especificar um requerimento escrito indicando a renúncia à cidadania estrangeira para a admissão de quirguizes étnicos, e o Artigo 6(1) trata os duplos nacionais apenas como cidadãos quirguizes dentro do Quirguistão.",
        originBlocked: {
          origins: ["kazakhstan", "uzbekistan", "tajikistan", "china"],
          verdict: "not_allowed",
          note: "Com a sua cidadania atual, a resposta é não: o guia do Quirguistão estabelece que a dupla cidadania com os quatro Estados limítrofes, incluindo o seu, é proibida ao abrigo do Artigo 22(2) e desencadeia a perda automática da nacionalidade quirguiz ao abrigo do Artigo 26(2)."
        }
      },
      {
        id: "latvia", name: "Letônia", guide: "../latvia.html", verdict: "restricted",
        source: "Guia da Letônia, perguntas frequentes: «Quais países estão na lista de dupla cidadania permitida da Letônia?»",
        explanation: "A dupla cidadania é permitida condicionalmente. Os descendentes que se registram ao abrigo da cláusula histórica do exílio podem manter qualquer outra cidadania, enquanto os cidadãos letões comuns e os candidatos à naturalização só podem deter dupla nacionalidade com Estados membros da UE, da EFTA ou da NATO, além da Austrália, do Brasil e da Nova Zelândia. Um requerente que detenha a cidadania de um país não permitido e se candidate através de uma categoria não relacionada com o exílio deve renunciar à nacionalidade anterior.",
        originAllowed: {
          origins: ["united-states", "canada", "united-kingdom", "australia", "new-zealand", "brazil"],
          verdict: "allowed",
          note: "A sua cidadania atual está na lista permitida da Letônia para cidadãos comuns e candidatos à naturalização (Estados membros da UE, da EFTA e da NATO, além da Austrália, do Brasil e da Nova Zelândia). Separadamente, os descendentes que se registram ao abrigo da cláusula histórica do exílio podem manter qualquer outra cidadania, esteja ou não na lista permitida."
        }
      },
      {
        id: "lithuania", name: "Lituânia", guide: "lithuania.html", verdict: "restricted",
        source: "Guia da Lituânia, perguntas frequentes: «Posso manter a minha cidadania atual se restaurar a cidadania lituana?»",
        explanation: "O quadro constitucional da Lituânia restringe a dupla cidadania a exceções legais definidas, em vez de um direito geral, e o referendo de 2024 não alterou isso. Um requerente que restaure a cidadania deve geralmente renunciar à nacionalidade anterior, a menos que prove uma exceção, como um antepassado lituano anterior a 1940 que tenha sido deportado ou tenha saído da Lituânia antes de 11 de março de 1990 para um país fora da antiga União Soviética."
      },
      {
        id: "luxembourg", name: "Luxemburgo", guide: "luxembourg.html", verdict: "allowed",
        source: "Guia do Luxemburgo, perguntas frequentes: «O Luxemburgo permite a dupla cidadania se eu adquirir a nacionalidade ao abrigo do Artigo 23 ou do Artigo 7?»",
        explanation: "Ao abrigo da Lei de 8 de março de 2017, o Luxemburgo permite a dupla e a múltipla nacionalidade, pelo que adquirir a cidadania luxemburguesa ao abrigo do Artigo 23 ou do Artigo 7 não exige renunciar à cidadania dos EUA ou a outras cidadanias existentes."
      },
      {
        id: "malta", name: "Malta", guide: "../malta.html", verdict: "allowed",
        source: "Guia de Malta, «Cidadania por descendência e registro»",
        explanation: "Malta permite a dupla cidadania. Não é exigida residência em Malta nem exame de língua maltesa para o registro por descendência ao abrigo do Artigo 5(3)."
      },
      {
        id: "mexico", name: "México", guide: "mexico.html", verdict: "allowed",
        source: "Guia do México, perguntas frequentes: «O México permite a dupla cidadania para requerentes por descendência e naturalização?»",
        explanation: "Os mexicanos de nascimento gozam de proteção constitucional ao abrigo do Artigo 37(A) e das reformas da Lei da Nacionalidade de 1998, pelo que registrar a nacionalidade mexicana de nascimento no estrangeiro não exige renunciar a outro passaporte segundo a legislação mexicana. Os mexicanos naturalizados enfrentam regras mais rigorosas ao abrigo do Artigo 37(B), que enumera causas de perda, incluindo adquirir voluntariamente outra nacionalidade posteriormente."
      },
      {
        id: "moldova", name: "Moldávia", guide: "../moldova.html", verdict: "allowed",
        source: "Guia da Moldávia, perguntas frequentes: «A Moldávia permite a dupla cidadania, e quais territórios históricos se qualificam?»",
        explanation: "A Moldávia permite a dupla e a múltipla cidadania, desde que os requerentes divulguem e apresentem documentos de identidade de todas as cidadanias detidas."
      },
      {
        id: "monaco", name: "Mônaco", guide: "../monaco.html", verdict: "not_allowed",
        source: "Guia de Mônaco, «Carte de séjour de terceiros e padrões probatórios»",
        explanation: "A dupla nacionalidade não é permitida para cidadãos naturalizados. Ao abrigo da Lei n.º 1.155 de 18 de dezembro de 1992 (Artigo 5), a naturalização exige dez anos de residência habitual após os 18 anos, a renúncia ou perda da cidadania anterior, e uma Portaria Soberana discricionária do Príncipe."
      },
      {
        id: "montenegro", name: "Montenegro", guide: "../montenegro.html", verdict: "restricted",
        source: "Guia de Montenegro, perguntas frequentes: «Montenegro permite a dupla cidadania?»",
        explanation: "A Lei da Cidadania de Montenegro restringe fortemente a dupla cidadania: a naturalização ordinária ao abrigo do Artigo 8 exige a liberação da cidadania estrangeira anterior, e um cidadão montenegrino adulto que adquira voluntariamente outra nacionalidade arrisca perder a cidadania montenegrina ao abrigo do Artigo 24, a menos que se aplique um tratado bilateral ou uma exceção legal específica. A dupla cidadania adquirida automaticamente ao nascimento através de progenitores de nacionalidades mistas não desencadeia essa perda."
      },
      {
        id: "morocco", name: "Marrocos", guide: "../morocco.html", verdict: "allowed",
        source: "Guia de Marrocos, «Nacionalidade por origem através da filiação (Artigo 6 do Código)»",
        explanation: "Marrocos permite a dupla cidadania. Ao abrigo do Artigo 19(1°) do Código da Nacionalidade, adquirir voluntariamente uma nacionalidade estrangeira no estrangeiro não desencadeia a perda automática da cidadania marroquina; a desvinculação exige autorização expressa por decreto do governo marroquino, um passo discricionário raramente concedido."
      },
      {
        id: "netherlands", name: "Países Baixos", guide: "../netherlands.html", verdict: "restricted",
        source: "Guia dos Países Baixos, «Rijkswet op het Nederlanderschap: transmissão parental, opção e conservação»",
        explanation: "A dupla nacionalidade enfrenta limites apertados ao abrigo da Rijkswet op het Nederlanderschap. Mesmo quando a dupla nacionalidade foi adquirida legalmente ao nascimento ou através da opção neerlandesa latente, o Artigo 15(1)(c) termina automaticamente a cidadania neerlandesa quando um duplo nacional adulto reside fora do Reino dos Países Baixos e da União Europeia durante 13 anos consecutivos, a menos que reinicie o relógio com um passaporte neerlandês, um cartão de identidade neerlandês ou uma Declaração de Posse da Nacionalidade Neerlandesa."
      },
      {
        id: "new-zealand", name: "Nova Zelândia", guide: "../new-zealand.html", verdict: "allowed",
        source: "Guia da Nova Zelândia, perguntas frequentes: «A Nova Zelândia permite a dupla cidadania?»",
        explanation: "A Nova Zelândia não impõe nenhuma restrição à dupla ou múltipla nacionalidade, e nem o registro da cidadania por descendência nem a concessão de cidadania exigem renunciar à cidadania dos EUA ou a qualquer outra cidadania existente. A advertência corre no sentido contrário: o outro país pode não permitir a dupla cidadania, pelo que as suas regras devem ser verificadas antes de se candidatar."
      },
      {
        id: "nicaragua", name: "Nicarágua", guide: "../nicaragua.html", verdict: "not_allowed",
        source: "Guia da Nicarágua, «Aviso principal: a dupla nacionalidade foi eliminada em 16 de janeiro de 2026»",
        explanation: "A Nicarágua eliminou a dupla nacionalidade com efeitos a partir de 16 de janeiro de 2026 ao abrigo da Lei n.º 1268. Naturalizar-se na Nicarágua agora exige renunciar à nacionalidade anterior para todos, exceto os centro-americanos de origem, e a aplicação prática e a retroatividade para os duplos nacionais nascidos nos EUA e para os duplos cidadãos existentes permanecem por resolver, o que torna qualquer pedido por descendência juridicamente sensível."
      },
      {
        id: "north-macedonia", name: "Macedônia do Norte", guide: "../north-macedonia.html", verdict: "restricted",
        source: "Guia da Macedônia do Norte, perguntas frequentes: «Posso manter a minha cidadania atual se adquirir a cidadania da Macedônia do Norte ao abrigo do Artigo 8?»",
        explanation: "Os requerentes admitidos como emigrantes ou descendentes em primeiro grau ao abrigo do Artigo 8 não são obrigados pela legislação da Macedônia do Norte a renunciar à sua nacionalidade estrangeira existente. Os requerentes que ficam fora do Artigo 8 e se candidatam através da residência ordinária enfrentam, em vez disso, os critérios completos de naturalização."
      },
      {
        id: "norway", name: "Noruega", guide: "../norway.html", verdict: "allowed",
        source: "Guia da Noruega, resumo introdutório",
        explanation: "A dupla nacionalidade é legal na Noruega desde 1 de janeiro de 2020, e os antigos cidadãos que perderam a nacionalidade ao abrigo da antiga regra da cidadania única podem recuperá-la por notificação sem renunciar ao seu passaporte estrangeiro. Os duplos nacionais nascidos no estrangeiro perdem a cidadania ao completar 22 anos ao abrigo da Seção 24, a menos que tenham residido dois anos na Noruega, vivido sete anos na região nórdica, ou obtido previamente uma decisão de conservação da UDI."
      },
      {
        id: "panama", name: "Panamá", guide: "../panama.html", verdict: "not_allowed",
        source: "Guia do Panamá, perguntas frequentes: «O Panamá oferece cidadania por investimento ou dupla cidadania na naturalização?»",
        explanation: "O guia do Panamá cobre rotas de residência, e nenhum estatuto de residência confere cidadania. A via separada de naturalização ao abrigo do Artigo 10 da Constituição exige cinco anos consecutivos de residência permanente (ou três anos com cônjuge ou filho panamenho), exames de língua espanhola e de educação cívica, história e geografia, e uma declaração constitucional expressa de renúncia à nacionalidade anterior."
      },
      {
        id: "paraguay", name: "Paraguai", guide: "../paraguay.html", verdict: "restricted",
        source: "Guia do Paraguai, «Residência ordinária (Lei 6984/2022) e naturalização pela CSJ»",
        explanation: "O Paraguai não exige a renúncia à nacionalidade anterior para conceder uma Carta de Naturalización, e o Artigo 149 trata da múltipla nacionalidade através de tratado de reciprocidade. Mas o Artigo 150 da Constituição revoga a cidadania paraguaia naturalizada em caso de ausência injustificada do Paraguai declarada judicialmente por mais de três anos, ou ao adquirir voluntariamente outra nacionalidade posteriormente."
      },
      {
        id: "peru", name: "Peru", guide: "../peru.html", verdict: "allowed",
        source: "Guia do Peru, «A dupla nacionalidade na Constituição e na Lei 26574»",
        explanation: "O Peru aceita a dupla e até a múltipla nacionalidade. O Artigo 53 da Constituição dispõe que a nacionalidade peruana não se perde senão por renúncia expressa perante uma autoridade peruana, e o Artigo 9 da Lei n.º 26574 dispõe que os peruanos de nascimento que adotam outra nacionalidade mantêm a nacionalidade peruana, a menos que renunciem expressamente a ela. Reconhecer a nacionalidade peruana por descendência não exige renunciar a uma cidadania atual segundo a legislação peruana."
      },
      {
        id: "philippines", name: "Filipinas", guide: "../philippines.html", verdict: "allowed",
        source: "Guia das Filipinas, perguntas frequentes: «Readquirir a cidadania filipina ao abrigo da Lei da República n.º 9225 permite-me manter a minha cidadania atual?»",
        explanation: "A Lei da República n.º 9225 permite expressamente que antigos cidadãos filipinos de nascimento que se naturalizaram no estrangeiro readquiram a cidadania filipina prestando o Juramento de Fidelidade previsto na lei, mantendo a dupla cidadania com a sua nacionalidade estrangeira. A via aplica-se estritamente a antigos cidadãos de nascimento e aos seus filhos solteiros incluídos com menos de 18 anos, e não como uma via de ascendência pela primeira vez para pessoas que nunca detiveram a cidadania filipina."
      },
      {
        id: "poland", name: "Polônia", guide: "poland.html", verdict: "allowed",
        source: "Guia da Polônia, «A dupla cidadania na Lei da Cidadania de 2009»",
        explanation: "O Artigo 3 da Lei de 2 de abril de 2009 sobre a Cidadania Polonesa dispõe que um cidadão polonês que também detém outra cidadania tem os mesmos direitos e obrigações que uma pessoa que detém apenas a cidadania polonesa, e não pode invocar a outra cidadania contra a Polônia. Confirmar a cidadania polonesa por descendência não exige renunciar a uma cidadania atual segundo a legislação polonesa."
      },
      {
        id: "portugal", name: "Portugal", guide: "portugal.html", verdict: "allowed",
        source: "Guia de Portugal, «A dupla cidadania na Lei da Nacionalidade»",
        explanation: "A legislação portuguesa permite a dupla cidadania, e adquirir a cidadania portuguesa não implica a perda da cidadania de origem. Ao abrigo do Artigo 8 da Lei da Nacionalidade (Lei n.º 37/81), a perda segue-se a uma declaração de um duplo nacional de que não quer ser português, sem prejuízo de outras disposições da lei."
      },
      {
        id: "romania", name: "Romênia", guide: "romania.html", verdict: "allowed",
        source: "Guia da Romênia, perguntas frequentes: «Tenho de viver na Romênia depois de restaurar a cidadania ao abrigo do Artigo 11?»",
        explanation: "A Lei n.º 21/1991 permite expressamente que os requerentes de restauração ao abrigo do Artigo 11 optem por manter o domicílio no estrangeiro e manter a sua cidadania estrangeira existente enquanto readquirem a nacionalidade romena."
      },
      {
        id: "saudi-arabia", name: "Arábia Saudita", guide: "../saudi-arabia.html", verdict: "not_allowed",
        source: "Guia da Arábia Saudita, resumo introdutório",
        explanation: "A Arábia Saudita proíbe geralmente a dupla cidadania ao abrigo do Sistema de Nacionalidade da Arábia Saudita. O guia estabelece essa proibição no seu resumo e não documenta nenhuma rota que preserve uma nacionalidade existente juntamente com a nacionalidade saudita."
      },
      {
        id: "serbia", name: "Sérvia", guide: "serbia.html", verdict: "restricted",
        source: "Guia da Sérvia, resumo introdutório",
        explanation: "Os Artigos 17, 18 e 23 da Lei da Cidadania permitem que cônjuges qualificados, descendentes de emigrantes e sérvios étnicos no estrangeiro mantenham a dupla cidadania, enquanto a admissão ordinária através da residência permanente ao abrigo do Artigo 14 exige a liberação da cidadania estrangeira anterior, fora de exceções legais restritas."
      },
      {
        id: "singapore", name: "Singapura", guide: "../singapore.html", verdict: "not_allowed",
        source: "Guia de Singapura, perguntas frequentes: «Um cidadão dos EUA pode adquirir a cidadania de Singapura por descendência ou naturalização e manter a cidadania dos EUA?»",
        explanation: "Singapura proíbe rigorosamente a dupla cidadania de adultos ao abrigo da Parte X da Constituição (Artigo 122(4) e regras da ICA). O guia cobre o Programa do Investidor Global (Global Investor Programme), que conduz no máximo à Residência Permanente; não é oferecida nem a descendência nem a naturalização para a dupla cidadania."
      },
      {
        id: "slovakia", name: "Eslováquia", guide: "slovakia.html", verdict: "allowed",
        source: "Guia da Eslováquia, perguntas frequentes: «Posso manter a minha cidadania existente se a Eslováquia me conceder a cidadania por descendência?»",
        explanation: "Adquirir a cidadania eslovaca através da disposição de descendência de três gerações não exige renunciar à sua nacionalidade estrangeira existente segundo a legislação eslovaca."
      },
      {
        id: "slovenia", name: "Eslovênia", guide: "slovenia.html", verdict: "restricted",
        source: "Guia da Eslovênia, resumo introdutório",
        explanation: "As reivindicações de origem ao abrigo dos Artigos 4 a 6, a naturalização facilitada de expatriados de quarta geração ao abrigo do Artigo 12 e a naturalização por motivos nacionais de segunda geração ao abrigo do Artigo 13 isentam todos os requerentes de renunciar à nacionalidade estrangeira anterior. A naturalização ordinária por residência ao abrigo do Artigo 10 exige dez anos de residência contínua e geralmente exige a liberação da cidadania anterior."
      },
      {
        id: "south-africa", name: "África do Sul", guide: "../south-africa.html", verdict: "allowed",
        source: "Guia da África do Sul, «Cidadania por nascimento no estrangeiro através de um progenitor sul-africano (Seção 2(1)(b))»",
        explanation: "A dupla cidadania está protegida ao abrigo da Seção 20 da Constituição, sem permissão prévia de conservação."
      },
      {
        id: "south-korea", name: "Coreia do Sul", guide: "../south-korea.html", verdict: "restricted",
        source: "Guia da Coreia do Sul, perguntas frequentes: «Quem pode deter dupla cidadania ao restaurar a nacionalidade sul-coreana?»",
        explanation: "Ao abrigo dos Artigos 9 e 10 da Lei da Nacionalidade, a Coreia do Sul proíbe geralmente a dupla nacionalidade na restauração ou naturalização. A exceção específica são os antigos nacionais coreanos com 65 anos ou mais que restauram a nacionalidade com a intenção de residir permanentemente na Coreia do Sul, desde que apresentem o Juramento de Não Exercício da Nacionalidade Estrangeira no prazo de um ano após a aprovação. O visto F-4 de Coreano no Estrangeiro é uma autorização de residência, não cidadania."
      },
      {
        id: "spain", name: "Espanha", guide: "spain.html", verdict: "restricted",
        source: "Guia da Espanha, «A dupla nacionalidade: a regra geral e as suas exceções»",
        explanation: "A Espanha restringe a dupla nacionalidade com amplas exceções. O Artigo 23(b) do Código Civil exige geralmente renunciar a uma nacionalidade anterior ao adquirir a nacionalidade espanhola por opção, carta de naturalização ou residência, mas os nacionais de países ibero-americanos, Andorra, Filipinas, Guiné Equatorial e Portugal, e os judeus sefarditas originários da Espanha, estão isentos, e os nacionais franceses estão cobertos pela convenção Espanha-França de 2022. A nacionalidade de origem por descendência fica fora da condição de renúncia.",
        originAllowed: {
          origins: ["argentina", "colombia", "mexico", "philippines"],
          verdict: "allowed",
          note: "A sua cidadania atual está na lista de isentos do Artigo 23(b) do Código Civil (os países ibero-americanos e as Filipinas são nomeados nela, juntamente com Andorra, Guiné Equatorial e França), pelo que adquirir a nacionalidade espanhola não exige renunciar a ela segundo a legislação espanhola."
        }
      },
      {
        id: "sri-lanka", name: "Sri Lanka", guide: "../sri-lanka.html", verdict: "restricted",
        source: "Guia do Sri Lanka, «Dupla cidadania: retoma e manutenção ao abrigo da Seção 19»",
        explanation: "O Sri Lanka não permite a dupla cidadania como direito: ao abrigo das Seções 20 e 21, um cidadão que tome voluntariamente outra cidadania deixa de ser cingalês. A exceção é o regime de dupla cidadania administrado pelo Departamento de Imigração e Emigração, ao abrigo do qual o Ministro pode fazer uma declaração de retoma ao abrigo da Seção 19(2) ou uma declaração de manutenção ao abrigo da Seção 19(3) para requerentes nas categorias A a G, desde os maiores de 55 anos e qualificações profissionais até às categorias de propriedade e negócios."
      },
      {
        id: "st-kitts-and-nevis", name: "São Cristóvão e Neves", guide: "../st-kitts-and-nevis.html", verdict: "allowed",
        source: "Guia de São Cristóvão e Neves, perguntas frequentes: «São Cristóvão e Neves protege a dupla cidadania e permite os pais como dependentes?»",
        explanation: "A Seção 93 da Constituição de 1983 protege explicitamente a dupla cidadania, garantindo que os requerentes não são forçados a renunciar às nacionalidades existentes nem obrigados a entregar passaportes estrangeiros."
      },
      {
        id: "sweden", name: "Suécia", guide: "../sweden.html", verdict: "allowed",
        source: "Guia da Suécia, perguntas frequentes: «As reformas da cidadania sueca de 6 de junho de 2026 restringiram a dupla cidadania?»",
        explanation: "A Suécia permite a dupla e a múltipla cidadania sem renúncia desde 1 de julho de 2001 ao abrigo da Lag (2001:82). A reforma legislativa abrangente de 6 de junho de 2026 apertou a naturalização ordinária por residência e acrescentou regras restritas de recuperação antes dos 22 anos, deixando a dupla cidadania completamente intacta."
      },
      {
        id: "switzerland", name: "Suíça", guide: "../switzerland.html", verdict: "allowed",
        source: "Guia da Suíça, «Descendência: filiação do Artigo 1, perda do Artigo 7 e restauração do Artigo 27»",
        explanation: "A Suíça permite a dupla cidadania sem restrições desde 1 de janeiro de 1992, e a legislação federal permite a múltipla cidadania sem renúncia. Os duplos cidadãos nascidos no estrangeiro enfrentam a perda automática aos 25 anos ao abrigo do Artigo 7, a menos que o seu nascimento tenha sido notificado a uma autoridade suíça ou que tenham declarado por escrito, antes de completar 25 anos, que desejam manter a nacionalidade suíça."
      },
      {
        id: "taiwan", name: "Taiwan", guide: "../taiwan.html", verdict: "restricted",
        source: "Guia de Taiwan, «Naturalização através do casamento e a sua condição de renúncia»",
        explanation: "A naturalização acarreta uma condição de renúncia: ao abrigo do Artigo 9 da Lei da Nacionalidade, um estrangeiro aprovado para naturalização deve apresentar um certificado de perda da nacionalidade de origem no prazo de um ano a contar da permissão, ou de atingir a idade em que a renúncia é permitida ao abrigo da legislação do país de origem. O aviso de dupla nacionalidade do guia recai sobre as rotas de naturalização, incluindo a naturalização através do casamento."
      },
      {
        id: "thailand", name: "Tailândia", guide: "../thailand.html", verdict: "restricted",
        source: "Guia da Tailândia, «Dupla nacionalidade: o que a lei realmente diz»",
        explanation: "A legislação tailandesa não reconhece a dupla nacionalidade como um direito geral. A Lei da Nacionalidade B.E. 2508 prevê declarações de renúncia nas Seções 13 a 15, a perda da nacionalidade tailandesa por naturalização estrangeira ao abrigo da Seção 22, e a revogação da nacionalidade tailandesa naturalizada em casos definidos nas Seções 16 e 19, incluindo o uso continuado de uma nacionalidade anterior. A orientação oficial trata os casos individualmente, pelo que deve procurar aconselhamento sobre os seus fatos específicos."
      },
      {
        id: "trinidad-and-tobago", name: "Trinidad e Tobago", guide: "../trinidad-and-tobago.html", verdict: "restricted",
        source: "Guia de Trinidad e Tobago, perguntas frequentes: «Trinidad e Tobago permite a dupla cidadania para requerentes por descendência?»",
        explanation: "A Lei n.º 8 de 1988 concedeu proteção de dupla cidadania especificamente aos cidadãos por nascimento ou por descendência. Os cidadãos naturalizados e registrados não partilham dessa salvaguarda automática de dupla nacionalidade."
      },
      {
        id: "tunisia", name: "Tunísia", guide: "../tunisia.html", verdict: "allowed",
        source: "Guia da Tunísia, «Esclarecimento legal: Artigo 30 (Lei 75-79) versus Artigo 32»",
        explanation: "O Artigo 30 do Código da Nacionalidade não impõe nenhuma regra de autorização prévia nem perda automática da nacionalidade quando um tunisiano se naturaliza no estrangeiro; a perda só pode ocorrer por decreto presidencial. Dentro da Tunísia, os duplos nacionais são tratados exclusivamente como cidadãos tunisianos e não estão abrangidos pelos estatutos de residência no estrangeiro."
      },
      {
        id: "turkey", name: "Turquia", guide: "../turkey.html", verdict: "allowed",
        source: "Guia da Turquia, «Cidadania por descendência através da filiação (Artigo 7 da Lei 5901)»",
        explanation: "A dupla cidadania é plenamente permitida ao abrigo dos Artigos 3 e 44 da Lei 5901, desde que os cidadãos turcos comuniquem qualquer nova nacionalidade, com prova documental, à direção do registro civil (NVI) ou a um consulado turco."
      },
      {
        id: "uae", name: "Emirados Árabes Unidos", guide: "../uae.html", verdict: "special",
        source: "Guia dos Emirados Árabes Unidos, perguntas frequentes: «Viver nos EAU com um Golden Visa ou visto de trabalho conduz alguma vez à cidadania dos EAU?»",
        explanation: "Os Emirados Árabes Unidos não oferecem uma via de cidadania para estrangeiros através de residência, propriedade ou emprego. Tanto o Golden Visa de 10 anos como as autorizações de residência ordinárias conferem apenas direitos de residência renováveis, pelo que estas rotas não produzem nenhuma cidadania dos EAU para deter juntamente com uma existente."
      },
      {
        id: "ukraine", name: "Ucrânia", guide: "ukraine.html", verdict: "restricted",
        source: "Guia da Ucrânia, perguntas frequentes: «Quais restrições se aplicam aos duplos cidadãos dentro da Ucrânia ao abrigo da Lei n.º 4502-IX?»",
        explanation: "A múltipla cidadania regulada opera estritamente dentro de limites legais. A múltipla cidadania com um Estado agressor, como a Federação Russa, é proibida e causa a perda da cidadania ucraniana, e dentro do território ucraniano os duplos cidadãos são tratados apenas como cidadãos ucranianos e continuam impedidos de ocupar cargos de serviço público, de funcionário público ou judiciais."
      },
      {
        id: "united-kingdom", name: "Reino Unido", guide: "united-kingdom.html", verdict: "allowed",
        source: "Guia do Reino Unido, perguntas frequentes: «O Reino Unido permite a dupla cidadania com os Estados Unidos?»",
        explanation: "Ao abrigo das regras oficiais de nacionalidade do GOV.UK, o Reino Unido permite a dupla cidadania sem restrições, pelo que reconhecer a cidadania britânica por descendência ou registrar um menor elegível nunca exige renunciar à cidadania dos EUA ou a outra cidadania estrangeira."
      },
      {
        id: "uruguay", name: "Uruguai", guide: "../uruguay.html", verdict: "restricted",
        source: "Guia do Uruguai, «Ciudadanía legal ao abrigo do Artigo 75 da Constituição»",
        explanation: "O Artigo 81 da Constituição estabelece a fronteira entre as duas vias. A nacionalidade natural detida por cidadãos nascidos no Uruguai e por filhos ou netos qualificados é constitucionalmente irrevogável e nunca se perde por naturalização noutro país. Os cidadãos legais ao abrigo do Artigo 75 detêm cidadania legal e não nacionalidade natural, e arriscam perder a cidadania legal uruguaia se posteriormente se naturalizarem noutro Estado estrangeiro."
      },
      {
        id: "venezuela", name: "Venezuela", guide: "../venezuela.html", verdict: "allowed",
        source: "Guia da Venezuela, «Dupla nacionalidade (Artigo 34)»",
        explanation: "A Venezuela permite plenamente a dupla nacionalidade ao abrigo do Artigo 34 da Constituição, e a nacionalidade por nascimento só pode perder-se por renúncia expressa, que o Artigo 36 permite reverter após dois anos de residência na Venezuela. Como adquirir outra nacionalidade nunca causa, por si só, a perda, a recuperação só é relevante para quem completou uma renúncia formal."
      },
      {
        id: "vietnam", name: "Vietnã", guide: "../vietnam.html", verdict: "restricted",
        source: "Guia do Vietnã, perguntas frequentes: «Manter a cidadania estrangeira é automático ao restaurar a nacionalidade vietnamita?»",
        explanation: "Manter um passaporte estrangeiro nunca é concedido automaticamente. Manter a nacionalidade estrangeira existente juntamente com a aquisição ou restauração vietnamita exige três testes legais cumulativos: o outro Estado do requerente deve permitir a dupla nacionalidade, o requerente não deve usar a nacionalidade estrangeira para prejudicar a segurança nacional, os interesses ou os direitos legais do Vietnã, e o Presidente do Vietnã deve conceder aprovação discricionária expressa."
      }
    ]
  };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function link(href, text) {
    var a = el('a', null, text);
    a.setAttribute('href', href);
    return a;
  }

  function originName(id) {
    for (var i = 0; i < ORIGINS.length; i++) {
      if (ORIGINS[i].id === id) return ORIGINS[i].name;
    }
    return '';
  }

  function countryById(id) {
    for (var i = 0; i < DATA.countries.length; i++) {
      if (DATA.countries[i].id === id) return DATA.countries[i];
    }
    return null;
  }

  function fillSelect(select, items, placeholder) {
    var ph = el('option', null, placeholder);
    ph.value = '';
    select.appendChild(ph);
    items.forEach(function (item) {
      var opt = el('option', null, item.name);
      opt.value = item.id;
      select.appendChild(opt);
    });
  }

  function render(originId, targetId, body) {
    body.textContent = '';
    if (!targetId) {
      body.appendChild(el('p', 'dual-prompt', 'Escolha o país que você está considerando e a sua cidadania atual para ver a posição que o guia desse país estabelece.'));
      return;
    }
    var country = countryById(targetId);
    var origin = originName(originId || 'united-states');

    if (!country || !country.verdict) {
      var nc = el('div', null);
      nc.appendChild(el('p', 'dual-verdict dual-verdict-none', 'Ainda não coberto'));
      var ncp = el('p', null, 'O guia de ' + country.name + ' neste site não estabelece uma posição sobre a dupla nacionalidade, por isso este verificador não responde por ' + country.name + ' em vez de preencher a lacuna com fontes externas. O guia continua a cobrir as rotas do país na íntegra.');
      nc.appendChild(ncp);
      var ncl = el('p', null);
      ncl.appendChild(document.createTextNode('Leia o '));
      ncl.appendChild(link(country.guide, 'Guia de ' + country.name));
      ncl.appendChild(document.createTextNode(', ou verifique as suas rotas no '));
      ncl.appendChild(link('../eligibility-checker.html', 'verificador de elegibilidade'));
      ncl.appendChild(document.createTextNode('.'));
      nc.appendChild(ncl);
      body.appendChild(nc);
      return;
    }

    var verdict = country.verdict;
    var notes = [];
    if (country.originBlocked && country.originBlocked.origins.indexOf(originId) !== -1) {
      verdict = country.originBlocked.verdict;
      notes.push(country.originBlocked.note);
    } else if (country.originAllowed && country.originAllowed.origins.indexOf(originId) !== -1) {
      verdict = country.originAllowed.verdict;
      notes.push(country.originAllowed.note);
    }

    var wrap = el('div', null);
    var heading = el('p', 'dual-verdict dual-verdict-' + verdict,
      'Cidadania de ' + origin + ' e de ' + country.name + ': ' + VERDICT_LABELS[verdict]);
    wrap.appendChild(heading);
    notes.forEach(function (note) {
      wrap.appendChild(el('p', 'dual-note', note));
    });
    wrap.appendChild(el('p', null, country.explanation));
    var src = el('span', 'dual-source', 'Fonte: ' + country.source + '.');
    var srcP = el('p', null);
    srcP.appendChild(src);
    wrap.appendChild(srcP);
    var links = el('p', null);
    links.appendChild(document.createTextNode('Leia o '));
    links.appendChild(link(country.guide, 'Guia de ' + country.name));
    links.appendChild(document.createTextNode(' para conhecer as regras completas, ou verifique se uma rota está aberta para você no '));
    links.appendChild(link('../eligibility-checker.html', 'verificador de elegibilidade'));
    links.appendChild(document.createTextNode('.'));
    wrap.appendChild(links);
    body.appendChild(wrap);
  }

  function init() {
    var originSelect = document.getElementById('dual-origin');
    var targetSelect = document.getElementById('dual-target');
    var body = document.getElementById('dual-body');
    var count = document.getElementById('dual-count');
    if (!originSelect || !targetSelect || !body || !count) return;

    fillSelect(originSelect, ORIGINS, 'Selecione a sua cidadania atual');
    originSelect.value = 'united-states';
    fillSelect(targetSelect, DATA.countries, 'Selecione um país');

    var covered = 0;
    DATA.countries.forEach(function (c) { if (c.verdict) covered++; });
    count.textContent = covered + ' dos ' + DATA.countries.length + ' guias de países neste site estabelecem uma posição sobre a dupla nacionalidade.' +
      (covered < DATA.countries.length ? ' Os restantes são mostrados como ainda não cobertos.' : '');

    function update() {
      render(originSelect.value, targetSelect.value, body);
    }
    originSelect.addEventListener('change', update);
    targetSelect.addEventListener('change', update);
    render('united-states', '', body);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
