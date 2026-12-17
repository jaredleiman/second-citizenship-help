/* Second Citizenship Help: verificador de doble ciudadanía (versión en español).
 *
 * Toda la lógica se ejecuta en el navegador del visitante a partir del
 * objeto de datos siguiente. El verificador no almacena nada, no rastrea
 * nada y no realiza ninguna llamada de red.
 *
 * Cada veredicto y cada explicación proceden de la guía del país
 * correspondiente en este sitio: la posición que la propia guía establece
 * sobre la doble nacionalidad, en la sección de la guía nombrada en el
 * campo `source` de cada entrada. Las guías que no establecen ninguna
 * posición sobre la doble nacionalidad se incluyen en los datos con un
 * veredicto nulo, y el verificador las muestra como aún no cubiertas en
 * lugar de responder desde fuentes externas. El verificador ofrece
 * información general procedente solo de las guías; no es asesoramiento
 * jurídico.
 *
 * Esta es una traducción fiel del conjunto de datos en inglés verificado:
 * cada veredicto, regla de origen y afirmación significa exactamente lo
 * mismo que en el original.
 *
 * Veredictos:
 *   allowed     - la guía establece que el país permite mantener su
 *                 ciudadanía junto a una existente.
 *   restricted  - la guía establece un permiso con condiciones, o uno
 *                 que cubre unas rutas y no otras.
 *   not_allowed - la guía establece que el país prohíbe la doble
 *                 nacionalidad, o exige la renuncia.
 *   special     - la guía cubre un estatus que no es ciudadanía en
 *                 absoluto (OCI, Derecho de Residencia, residencia),
 *                 por lo que no hay una respuesta de doble ciudadanía
 *                 que dar.
 *
 * Cuatro entradas dependen también de la ciudadanía actual del
 * visitante, porque sus guías hacen que la respuesta dependa de ella:
 * la lista de países permitidos de Letonia y las exenciones de renuncia
 * de España (originAllowed), y las prohibiciones legales para orígenes
 * concretos en las guías de Kirguistán y la India (originBlocked).
 */
(function () {
  'use strict';

  var VERDICT_LABELS = {
    allowed: 'Permitida',
    restricted: 'Restringida o condicional',
    not_allowed: 'No permitida',
    special: 'Un estatus especial en su lugar'
  };

  var ORIGINS = [
    { id: 'united-states', name: 'Estados Unidos' },
    { id: 'canada', name: 'Canadá' },
    { id: 'united-kingdom', name: 'Reino Unido' },
    { id: 'australia', name: 'Australia' },
    { id: 'new-zealand', name: 'Nueva Zelanda' },
    { id: 'brazil', name: 'Brasil' },
    { id: 'mexico', name: 'México' },
    { id: 'argentina', name: 'Argentina' },
    { id: 'colombia', name: 'Colombia' },
    { id: 'philippines', name: 'Filipinas' },
    { id: 'south-africa', name: 'Sudáfrica' },
    { id: 'israel', name: 'Israel' },
    { id: 'japan', name: 'Japón' },
    { id: 'south-korea', name: 'Corea del Sur' },
    { id: 'india', name: 'India' },
    { id: 'pakistan', name: 'Pakistán' },
    { id: 'bangladesh', name: 'Bangladés' },
    { id: 'china', name: 'China' },
    { id: 'kazakhstan', name: 'Kazajistán' },
    { id: 'uzbekistan', name: 'Uzbekistán' },
    { id: 'tajikistan', name: 'Tayikistán' },
    { id: 'russia', name: 'Rusia' },
    { id: 'ukraine', name: 'Ucrania' }
  ];

  var DATA = {
    countries: [
      {
        id: "albania", name: "Albania", guide: "albania.html", verdict: "allowed",
        source: "Guía de Albania, preguntas frecuentes: «¿Permite Albania la doble ciudadanía?»",
        explanation: "La Ley n.º 113/2020 permite la doble y múltiple ciudadanía. Adquirir la ciudadanía albanesa por origen o por naturalización no exige renunciar a una nacionalidad existente según la legislación albanesa."
      },
      {
        id: "antigua-and-barbuda", name: "Antigua y Barbuda", guide: "../antigua-and-barbuda.html", verdict: "allowed",
        source: "Guía de Antigua y Barbuda, preguntas frecuentes: «¿Permite Antigua y Barbuda la doble ciudadanía para los solicitantes del programa de ciudadanía por inversión?»",
        explanation: "Antigua y Barbuda permite la doble y múltiple ciudadanía. Los solicitantes de la ciudadanía por inversión no tienen que renunciar a su nacionalidad existente."
      },
      {
        id: "argentina", name: "Argentina", guide: "argentina.html", verdict: "allowed",
        source: "Guía de Argentina, preguntas frecuentes: «¿Exige Argentina renunciar a la ciudadanía anterior al optar o naturalizarse?»",
        explanation: "La Ley 346 no exige que quienes ejercen la opción o se naturalizan como ciudadanos argentinos renuncien a su nacionalidad anterior. Que la ciudadanía de origen se conserve depende de las normas del propio país de origen."
      },
      {
        id: "armenia", name: "Armenia", guide: "armenia.html", verdict: "allowed",
        source: "Guía de Armenia, preguntas frecuentes: «¿Exige Armenia renunciar a la ciudadanía existente según el artículo 13(3)?»",
        explanation: "Armenia reconoce plenamente la doble y múltiple nacionalidad. Los armenios étnicos que reciben la ciudadanía por decreto presidencial conforme al artículo 13(3) conservan su nacionalidad extranjera existente después de prestar juramento."
      },
      {
        id: "australia", name: "Australia", guide: "../australia.html", verdict: "allowed",
        source: "Guía de Australia, preguntas frecuentes: «¿Permite Australia la doble ciudadanía?»",
        explanation: "Australia permite la doble y múltiple ciudadanía, por lo que ninguna ruta de la guía exige renunciar a la ciudadanía estadounidense ni a ninguna otra existente. Que la otra ciudadanía se conserve lo decide la legislación de ese otro país."
      },
      {
        id: "austria", name: "Austria", guide: "austria.html", verdict: "restricted",
        source: "Guía de Austria, resumen introductorio y «Tres formas en que fracasan las reclamaciones austriacas»",
        explanation: "Austria mantiene una regla general estricta contra la doble ciudadanía, y la naturalización ordinaria de diez años conforme al artículo 10 de la StbG exige por lo general la liberación formal de la ciudadanía anterior antes de que se confiera la nacionalidad austriaca. La excepción que cubre la guía es la restauración del artículo 58c, que permite conservar la ciudadanía anterior."
      },
      {
        id: "bahamas", name: "Bahamas", guide: "../bahamas.html", verdict: "not_allowed",
        source: "Guía de Bahamas, preguntas frecuentes: «¿Ofrece Bahamas ciudadanía por inversión o permite la doble ciudadanía en adultos?»",
        explanation: "Bahamas no mantiene ningún programa de ciudadanía por inversión, y la doble ciudadanía en adultos está prohibida por la legislación bahameña de nacionalidad. Solicitar la naturalización tras una residencia prolongada exige por lo general renunciar a las ciudadanías existentes, y la Residencia Permanente Económica nunca confiere la nacionalidad bahameña ni un pasaporte."
      },
      {
        id: "bahrain", name: "Baréin", guide: "../bahrain.html", verdict: "not_allowed",
        source: "Guía de Baréin, preguntas frecuentes: «¿Conduce la Visa de Residencia Dorada de Baréin en algún momento a la ciudadanía bahreiní?»",
        explanation: "La nacionalidad bahreiní se rige por la Ley de Ciudadanía de Baréin de 1963, en la que la naturalización es discrecional y por lo general incompatible con la doble ciudadanía. La Residencia Dorada que cubre la guía nunca se convierte en ciudadanía, sin importar cuánto tiempo se mantenga."
      },
      {
        id: "barbados", name: "Barbados", guide: "../barbados.html", verdict: "allowed",
        source: "Guía de Barbados, «Permisos de residencia de Barbados vigentes»",
        explanation: "Barbados reconoce la doble y múltiple ciudadanía sin exigir la renuncia a la nacionalidad existente, aunque ninguna de las dos rutas de residencia descritas en la guía confiere directamente la ciudadanía barbadense."
      },
      {
        id: "belgium", name: "Bélgica", guide: "../belgium.html", verdict: "allowed",
        source: "Guía de Bélgica, «Descendencia: filiación del artículo 8 y conservación a los 28 años del artículo 22»",
        explanation: "Bélgica permite la plena doble nacionalidad desde el 28 de abril de 2008, y adquirir otra ciudadanía ya no plantea problemas de renuncia. Subsiste una regla de conservación: los dobles nacionales nacidos en el extranjero después del 1 de enero de 1967 pierden la nacionalidad belga a los 28 años a menos que realicen un trámite legal entre los 18 y los 28 años, como obtener o renovar un pasaporte belga o una eID."
      },
      {
        id: "belize", name: "Belice", guide: "../belize.html", verdict: "allowed",
        source: "Guía de Belice, «El QRP de Belice frente a la residencia permanente del Departamento de Inmigración»",
        explanation: "Belice permite la doble nacionalidad conforme a la Ley de Nacionalidad de Belice (Cap. 161) y reconoce la doble ciudadanía. Los titulares de residencia permanente pueden solicitar además la ciudadanía por registro tras cinco años de residencia permanente."
      },
      {
        id: "bolivia", name: "Bolivia", guide: "../bolivia.html", verdict: "allowed",
        source: "Guía de Bolivia, preguntas frecuentes: «¿Afectará a la doble nacionalidad registrar la ciudadanía boliviana o adquirir otro pasaporte?»",
        explanation: "La doble y múltiple ciudadanía gozan de protección constitucional expresa conforme al artículo 143(I) de la Constitución de 2009. Los bolivianos conservan su nacionalidad cuando se casan con nacionales extranjeros o adquieren otra ciudadanía."
      },
      {
        id: "bosnia", name: "Bosnia y Herzegovina", guide: "bosnia.html", verdict: "restricted",
        source: "Guía de Bosnia y Herzegovina, preguntas frecuentes: «¿Permite Bosnia y Herzegovina la doble ciudadanía?»",
        explanation: "Conforme al artículo 4 de la Ley de Ciudadanía, Bosnia y Herzegovina permite la doble ciudadanía solo con los Estados que tengan un acuerdo bilateral de doble ciudadanía ratificado con Bosnia y Herzegovina. En la naturalización ordinaria conforme al artículo 9, los nacionales de países sin ese tratado deben por lo general renunciar a su ciudadanía anterior."
      },
      {
        id: "brazil", name: "Brasil", guide: "brazil.html", verdict: "allowed",
        source: "Guía de Brasil, «Base legal y la enmienda de octubre de 2023»",
        explanation: "La Enmienda Constitucional n.º 131 de 2023 revisó el artículo 12 de la Constitución Federal para abolir la pérdida automática de la ciudadanía brasileña al adquirir otra nacionalidad. La nacionalidad brasileña ahora termina solo por cancelación judicial por fraude o delitos constitucionales, o por renuncia voluntaria expresa que no cause apatridia."
      },
      {
        id: "bulgaria", name: "Bulgaria", guide: "bulgaria.html", verdict: "restricted",
        source: "Guía de Bulgaria, «Tres formas en que fracasan las reclamaciones búlgaras»",
        explanation: "La posición se divide según la ruta. Los solicitantes por descendencia y origen del artículo 15 pueden conservar su ciudadanía anterior, mientras que la naturalización ordinaria tras cinco años de residencia permanente conforme al artículo 12 exige por lo general la liberación de la nacionalidad extranjera para los nacionales de fuera de la UE, el EEE y Suiza, fuera de excepciones legales estrictas."
      },
      {
        id: "canada", name: "Canadá", guide: "canada.html", verdict: "allowed",
        source: "Guía de Canadá, «Ciudadanía por descendencia y el formulario CIT 0001»",
        explanation: "Canadá no impone ninguna restricción a la doble o múltiple nacionalidad. Obtener un Certificado de Ciudadanía por descendencia no requiere renunciar a la ciudadanía estadounidense ni a ninguna otra extranjera."
      },
      {
        id: "chile", name: "Chile", guide: "../chile.html", verdict: "allowed",
        source: "Guía de Chile, «La doble nacionalidad en la Constitución»",
        explanation: "La orientación consular chilena trata la doble nacionalidad como permitida, y reconocer la nacionalidad chilena por descendencia no requiere renunciar a una ciudadanía existente según la legislación chilena. El artículo 11 de la Constitución enumera las causas de pérdida, incluida la naturalización voluntaria en el extranjero con excepciones para España y los países con tratado, por lo que los chilenos que tomen otra ciudadanía deben leer primero esas causas."
      },
      {
        id: "colombia", name: "Colombia", guide: "../colombia.html", verdict: "allowed",
        source: "Guía de Colombia, preguntas frecuentes: «¿Permite Colombia la doble ciudadanía y cómo deben viajar a Colombia los dobles ciudadanos?»",
        explanation: "El artículo 96 de la Constitución protege la doble nacionalidad, por lo que adquirir otra nacionalidad nunca causa la pérdida de la condición de colombiano. Una vez reconocidos o naturalizados, los dobles ciudadanos deben usar documentos de identidad y pasaporte colombianos al entrar y salir de Colombia."
      },
      {
        id: "costa-rica", name: "Costa Rica", guide: "../costa-rica.html", verdict: "allowed",
        source: "Guía de Costa Rica, «Ciudadanía por descendencia y el límite constitucional de los 25 años»",
        explanation: "Costa Rica permite plenamente la doble y múltiple ciudadanía. Conforme a los artículos 16 y 17 de la Constitución, la nacionalidad costarricense es irrenunciable y subsiste tras la naturalización en el extranjero."
      },
      {
        id: "croatia", name: "Croacia", guide: "croatia.html", verdict: "restricted",
        source: "Guía de Croacia, resumen introductorio",
        explanation: "La exención que establece la guía es específica de la ruta: los descendientes de emigrantes del artículo 11 están exentos de renunciar a la nacionalidad extranjera existente y del requisito de ocho años de residencia. Esa exención se establece para la ruta de emigrantes, no como un permiso general para toda naturalización croata."
      },
      {
        id: "cyprus", name: "Chipre", guide: "../cyprus.html", verdict: "allowed",
        source: "Guía de Chipre, preguntas frecuentes: «¿Permite Chipre la doble ciudadanía para los solicitantes por descendencia y naturalización?»",
        explanation: "La República de Chipre permite la doble ciudadanía, por lo que registrar la ciudadanía por descendencia chipriota o naturalizarse tras la residencia requerida no exige renunciar a la ciudadanía anterior según la legislación chipriota."
      },
      {
        id: "czechia", name: "Chequia", guide: "czechia.html", verdict: "allowed",
        source: "Guía de Chequia, preguntas frecuentes: «¿Permite Chequia la doble ciudadanía?»",
        explanation: "Desde que la actual Ley de Ciudadanía entró en vigor el 1 de enero de 2014, Chequia permite la doble y múltiple ciudadanía tanto para los declarantes del artículo 31 como para quienes se naturalizan a través de la residencia permanente."
      },
      {
        id: "denmark", name: "Dinamarca", guide: "../denmark.html", verdict: "allowed",
        source: "Guía de Dinamarca, «Descendencia: transmisión parental del artículo 1 y parámetros de conservación del artículo 8»",
        explanation: "Dinamarca permite la doble ciudadanía desde el 1 de septiembre de 2015. La condición a vigilar es la conservación: los dobles nacionales nacidos en el extranjero enfrentan la expiración automática a los 22 años conforme al artículo 8, a menos que cumplan los vínculos legales de residencia o estancia con Dinamarca o la región nórdica, u obtengan previamente una decisión de conservación."
      },
      {
        id: "dominica", name: "Dominica", guide: "../dominica.html", verdict: "allowed",
        source: "Guía de Dominica, preguntas frecuentes: «¿Obtener la ciudadanía de Dominica por inversión requiere renunciar a la nacionalidad existente o mudarse a la isla?»",
        explanation: "La doble y múltiple nacionalidad están permitidas conforme al Capítulo VII de la Constitución y la Ley de Ciudadanía. Los inversionistas aprobados conservan sus ciudadanías anteriores sin renuncia, y Dominica no impone ningún deber de residencia física ni antes de presentar la solicitud ni después de recibir la ciudadanía."
      },
      {
        id: "dominican-republic", name: "República Dominicana", guide: "../dominican-republic.html", verdict: "allowed",
        source: "Guía de la República Dominicana, preguntas frecuentes: «¿Permite la República Dominicana la doble ciudadanía?»",
        explanation: "El artículo 20 de la Constitución permite expresamente la doble nacionalidad sin perder la ciudadanía dominicana, y el artículo 18(4) reconoce como nacionales a los hijos nacidos en el extranjero de padre o madre dominicanos, incluso cuando también les correspondió la nacionalidad del lugar de nacimiento. La única excepción que nombra la guía se aplica a los candidatos a Presidente o Vicepresidente."
      },
      {
        id: "ecuador", name: "Ecuador", guide: "../ecuador.html", verdict: "allowed",
        source: "Guía de Ecuador, resumen introductorio",
        explanation: "El artículo 6 de la Constitución garantiza que la nacionalidad ecuatoriana nunca se pierde por matrimonio, divorcio o adquisición de otra nacionalidad, lo que permite la doble ciudadanía tanto en el reconocimiento por nacimiento como en la naturalización."
      },
      {
        id: "egypt", name: "Egipto", guide: "../egypt.html", verdict: "restricted",
        source: "Guía de Egipto, preguntas frecuentes: «¿Permite Egipto la doble ciudadanía?»",
        explanation: "Egipto restringe la doble nacionalidad conforme al artículo 10 de la Ley n.º 26 de 1975. Un egipcio no puede adquirir una nacionalidad extranjera salvo tras obtener permiso por decreto del Ministro del Interior, y conservar la nacionalidad egipcia requiere que el permiso cubra también la conservación, además de una declaración de la voluntad de acogerse a esa conservación dentro del año siguiente a la adquisición de la nacionalidad extranjera."
      },
      {
        id: "el-salvador", name: "El Salvador", guide: "../el-salvador.html", verdict: "allowed",
        source: "Guía de El Salvador, «Adopción de los términos de la Freedom Visa de El Salvador»",
        explanation: "El artículo 91 de la Constitución garantiza la doble o múltiple nacionalidad irrevocable a los salvadoreños por nacimiento, y la legislación salvadoreña no exige que los candidatos a la naturalización por la Freedom Visa renuncien a sus ciudadanías existentes."
      },
      {
        id: "estonia", name: "Estonia", guide: "estonia.html", verdict: "not_allowed",
        source: "Guía de Estonia, «Base legal sobre la doble ciudadanía»",
        explanation: "La Ley de Ciudadanía prohíbe que un ciudadano estonio posea simultáneamente otra nacionalidad, y los solicitantes de naturalización deben renunciar a su ciudadanía anterior. El único matiz es protector, no permisivo: la ciudadanía adquirida por nacimiento no puede ser retirada, por lo que una persona que posee la ciudadanía estonia por nacimiento junto a otra nacionalidad adquirida al nacer no puede ser privada forzosamente de la condición de estonio."
      },
      {
        id: "finland", name: "Finlandia", guide: "finland.html", verdict: "allowed",
        source: "Guía de Finlandia, preguntas frecuentes: «¿Exige Finlandia renunciar a un pasaporte extranjero al readquirir o reclamar la ciudadanía por descendencia?»",
        explanation: "Finlandia acepta la múltiple ciudadanía sin renuncia desde que la Ley de Nacionalidad (Kansalaisuuslaki 359/2003) entró en vigor el 1 de junio de 2003. Los dobles nacionales nacidos en el extranjero pierden la ciudadanía a los 22 años conforme al artículo 34, a menos que establezcan una conexión suficiente entre los 18 y los 21 años, o mediante siete años de residencia nórdica."
      },
      {
        id: "france", name: "Francia", guide: "france.html", verdict: "allowed",
        source: "Guía de Francia, preguntas frecuentes: «¿Adquirir la ciudadanía francesa exige renunciar a mi nacionalidad existente?»",
        explanation: "Francia permite múltiples nacionalidades, por lo que obtener la ciudadanía francesa por filiación, declaración por matrimonio o naturalización por decreto no requiere renunciar a la ciudadanía anterior según la legislación francesa."
      },
      {
        id: "germany", name: "Alemania", guide: "germany.html", verdict: "allowed",
        source: "Guía de Alemania, preguntas frecuentes: «¿Tengo que renunciar a mi ciudadanía existente para ser alemán?»",
        explanation: "Conforme a la actual Ley de Nacionalidad de Alemania, la doble y múltiple ciudadanía están permitidas en la descendencia, la restauración, la declaración, la naturalización por matrimonio y la naturalización por cinco años de residencia, aunque los solicitantes deben comprobar si su propio país de origen restringe la doble nacionalidad."
      },
      {
        id: "greece", name: "Grecia", guide: "greece.html", verdict: "allowed",
        source: "Guía de Grecia, «La doble ciudadanía en el Código de Ciudadanía»",
        explanation: "La legislación griega trata a las personas con más de una nacionalidad, una de ellas griega, como ciudadanos griegos, y el Código de Ciudadanía (Ley 3284/2004) no exige que una persona reconocida como griega por descendencia renuncie a una ciudadanía existente. Conforme al artículo 16 del Código, adquirir una ciudadanía extranjera solo pone fin a la ciudadanía griega con permiso del Ministro del Interior."
      },
      {
        id: "grenada", name: "Granada", guide: "../grenada.html", verdict: "allowed",
        source: "Guía de Granada, «Categorías de ciudadanía por inversión de Granada»",
        explanation: "Granada otorga la ciudadanía directamente tras la aprobación, en lugar de una tarjeta de residencia provisional, y el artículo 99 de la Orden Constitucional de Granada de 1973, junto con la Ley de Ciudadanía, permite expresamente la doble y múltiple nacionalidad."
      },
      {
        id: "guatemala", name: "Guatemala", guide: "../guatemala.html", verdict: "allowed",
        source: "Guía de Guatemala, «Registro de guatemalteco de origen a través del MINEX y el RENAP»",
        explanation: "La doble ciudadanía está protegida para los guatemaltecos de origen conforme al artículo 144 de la Constitución y los artículos 3 y 5 del Decreto 1613, y adquirir otra ciudadanía no priva de la nacionalidad guatemalteca de origen. Dentro del territorio guatemalteco, sin embargo, el Estado reconoce exclusivamente la nacionalidad guatemalteca, por lo que los dobles nacionales no pueden invocar protección diplomática extranjera contra Guatemala mientras estén presentes allí."
      },
      {
        id: "honduras", name: "Honduras", guide: "../honduras.html", verdict: "restricted",
        source: "Guía de Honduras, preguntas frecuentes: «¿Qué artículos constitucionales rigen la doble ciudadanía en Honduras?»",
        explanation: "Las reglas difieren marcadamente según cómo se adquirió la ciudadanía. El artículo 28 protege a los hondureños por nacimiento frente a la pérdida de la nacionalidad al tomar una segunda ciudadanía, mientras que el artículo 29 priva de la nacionalidad hondureña a los ciudadanos naturalizados que se naturalizan en otro país."
      },
      {
        id: "hong-kong", name: "Hong Kong", guide: "../hong-kong.html", verdict: "special",
        source: "Guía de Hong Kong, preguntas frecuentes: «¿Obtener el Derecho de Residencia (Right of Abode) en Hong Kong otorga un pasaporte de la RAEHK?»",
        explanation: "Hong Kong no emite una ciudadanía separada. El Derecho de Residencia (Right of Abode) es un estatus de residencia que permite a los nacionales extranjeros conservar su ciudadanía de origen, pero poseer un pasaporte de la RAEHK requiere la nacionalidad china, y los extranjeros que se naturalizan como ciudadanos chinos a través del Departamento de Inmigración deben renunciar a su nacionalidad anterior."
      },
      {
        id: "hungary", name: "Hungría", guide: "hungary.html", verdict: "allowed",
        source: "Guía de Hungría, preguntas frecuentes: «¿Permite Hungría la doble ciudadanía para los solicitantes de naturalización simplificada?»",
        explanation: "La legislación húngara permite la doble y múltiple ciudadanía, por lo que adquirir la ciudadanía húngara por naturalización simplificada, verificación o naturalización ordinaria no requiere renunciar a una nacionalidad existente según la legislación húngara."
      },
      {
        id: "india", name: "India", guide: "../india.html", verdict: "special",
        source: "Guía de la India, preguntas frecuentes: «¿Es una tarjeta de Ciudadano de Ultramar de la India (OCI) ciudadanía india o doble ciudadanía?»",
        explanation: "La India no permite la doble ciudadanía conforme al artículo 9 de la Constitución y el artículo 9 de la Ley de Ciudadanía de 1955: todo ciudadano indio que adquiere voluntariamente una ciudadanía extranjera deja de ser ciudadano indio. El estatus que cubre la guía en su lugar es el registro de Ciudadano de Ultramar de la India (OCI) conforme al artículo 7A, un estatus de visa vitalicia de entradas múltiples. El OCI no es ciudadanía india y no confiere derechos de voto.",
        originBlocked: {
          origins: ["pakistan", "bangladesh"],
          verdict: "not_allowed",
          note: "Con su ciudadanía actual, este estatus está cerrado: la guía de la India establece que toda persona que es o alguna vez fue ciudadana de Pakistán o Bangladés tiene prohibido por ley el registro OCI."
        }
      },
      {
        id: "indonesia", name: "Indonesia", guide: "../indonesia.html", verdict: "not_allowed",
        source: "Guía de Indonesia, preguntas frecuentes: «¿Puede un ciudadano estadounidense de ascendencia indonesia tener doble ciudadanía indonesia como adulto?»",
        explanation: "La Ley n.º 12 de 2006 prohíbe la doble ciudadanía en adultos, y cualquier vía separada de naturalización en adultos exige entregar la nacionalidad extranjera anterior. Un hijo de padre o madre indonesios puede tener doble ciudadanía limitada (kewarganegaraan ganda terbatas) solo mientras es menor conforme al artículo 6, y debe elegir formalmente una nacionalidad dentro de los tres años siguientes a cumplir los 18, a más tardar a los 21 años. La Visa Dorada y los permisos de estancia de la guía no confieren ciudadanía."
      },
      {
        id: "ireland", name: "Irlanda", guide: "ireland.html", verdict: "allowed",
        source: "Guía de Irlanda, preguntas frecuentes: «¿Permite Irlanda la doble ciudadanía para los solicitantes por descendencia y naturalización?»",
        explanation: "Irlanda permite la doble ciudadanía, por lo que obtener la ciudadanía irlandesa a través del Registro de Nacimientos en el Extranjero o por naturalización no requiere renunciar a una nacionalidad existente según la legislación irlandesa."
      },
      {
        id: "israel", name: "Israel", guide: "../israel.html", verdict: "allowed",
        source: "Guía de Israel, «Permisos de residencia y naturalización general»",
        explanation: "Los inmigrantes por la Ley del Retorno pueden conservar la doble ciudadanía. La condición de renuncia recae sobre la vía separada: la naturalización general conforme a la Ley de Nacionalidad para residentes que no se acogen a la Ley del Retorno exige por lo general renunciar a la nacionalidad extranjera existente."
      },
      {
        id: "italy", name: "Italia", guide: "italy.html", verdict: "allowed",
        source: "Guía de Italia, «La doble ciudadanía en la Ley 91/1992»",
        explanation: "La doble ciudadanía está permitida por la legislación italiana. El artículo 11 de la Ley 91/1992 dispone que un ciudadano italiano que adquiere otra ciudadanía conserva la italiana a menos que renuncie expresamente a ella, y reclamar la ciudadanía italiana por descendencia o matrimonio no requiere renunciar a una ciudadanía actual según la legislación italiana."
      },
      {
        id: "jamaica", name: "Jamaica", guide: "../jamaica.html", verdict: "allowed",
        source: "Guía de Jamaica, preguntas frecuentes: «¿Permite Jamaica la doble ciudadanía para los solicitantes por descendencia y matrimonio?»",
        explanation: "Jamaica reconoce y acepta oficialmente la doble ciudadanía en todas sus vías de nacionalidad, administradas por la Agencia de Pasaportes, Inmigración y Ciudadanía (PICA). A los solicitantes solo se les aconseja verificar que su otro país de nacionalidad permita igualmente poseer un segundo pasaporte."
      },
      {
        id: "kosovo", name: "Kosovo", guide: "../kosovo.html", verdict: "allowed",
        source: "Guía de Kosovo, resumen introductorio",
        explanation: "El artículo 4 de la Ley de Ciudadanía permite la múltiple ciudadanía plena. La advertencia que plantea la guía es práctica: el reconocimiento diplomático de Kosovo es parcial, por lo que los dobles nacionales suelen conservar su otro pasaporte y viajar con él cuando visitan jurisdicciones que no lo reconocen."
      },
      {
        id: "kyrgyzstan", name: "Kirguistán", guide: "../kyrgyzstan.html", verdict: "restricted",
        source: "Guía de Kirguistán, «Base legal y reglas de doble nacionalidad»",
        explanation: "La doble ciudadanía con los Estados fronterizos (Kazajistán, Uzbekistán, Tayikistán y China) está prohibida y provoca la pérdida automática de la nacionalidad kirguisa. Para otras nacionalidades, el artículo 14(2) sigue exigiendo una solicitud escrita que indique la renuncia a la ciudadanía extranjera para la admisión de kirguisos étnicos, y el artículo 6(1) trata a los dobles nacionales únicamente como ciudadanos kirguisos dentro de Kirguistán.",
        originBlocked: {
          origins: ["kazakhstan", "uzbekistan", "tajikistan", "china"],
          verdict: "not_allowed",
          note: "Con su ciudadanía actual, la respuesta es no: la guía de Kirguistán establece que la doble ciudadanía con los cuatro Estados fronterizos, incluido el suyo, está prohibida conforme al artículo 22(2) y provoca la pérdida automática de la nacionalidad kirguisa conforme al artículo 26(2)."
        }
      },
      {
        id: "latvia", name: "Letonia", guide: "latvia.html", verdict: "restricted",
        source: "Guía de Letonia, preguntas frecuentes: «¿Qué países están en la lista de doble ciudadanía permitida de Letonia?»",
        explanation: "La doble ciudadanía está permitida de forma condicional. Los descendientes que se registran conforme a la cláusula histórica del exilio pueden conservar cualquier otra ciudadanía, mientras que los ciudadanos letones ordinarios y los candidatos a la naturalización solo pueden tener doble nacionalidad con Estados miembros de la UE, la AELC o la OTAN, además de Australia, Brasil y Nueva Zelanda. Un solicitante con ciudadanía de un país no permitido que solicita por una categoría distinta de la del exilio debe renunciar a su nacionalidad anterior.",
        originAllowed: {
          origins: ["united-states", "canada", "united-kingdom", "australia", "new-zealand", "brazil"],
          verdict: "allowed",
          note: "Su ciudadanía actual está en la lista permitida de Letonia para ciudadanos ordinarios y candidatos a la naturalización (Estados miembros de la UE, la AELC y la OTAN, además de Australia, Brasil y Nueva Zelanda). Por separado, los descendientes que se registran conforme a la cláusula histórica del exilio pueden conservar cualquier otra ciudadanía, esté o no en la lista permitida."
        }
      },
      {
        id: "lithuania", name: "Lituania", guide: "lithuania.html", verdict: "restricted",
        source: "Guía de Lituania, preguntas frecuentes: «¿Puedo conservar mi ciudadanía actual si restablezco la ciudadanía lituana?»",
        explanation: "El marco constitucional de Lituania restringe la doble ciudadanía a excepciones legales definidas en lugar de un derecho general, y el referéndum de 2024 no cambió eso. Un solicitante que restablece la ciudadanía debe por lo general renunciar a su nacionalidad anterior, a menos que demuestre una excepción, como un antepasado lituano de antes de 1940 que fue deportado o abandonó Lituania antes del 11 de marzo de 1990 con destino a un país fuera de la antigua Unión Soviética."
      },
      {
        id: "luxembourg", name: "Luxemburgo", guide: "luxembourg.html", verdict: "allowed",
        source: "Guía de Luxemburgo, preguntas frecuentes: «¿Permite Luxemburgo la doble ciudadanía si adquiero la nacionalidad conforme al artículo 23 o al artículo 7?»",
        explanation: "Conforme a la Ley del 8 de marzo de 2017, Luxemburgo permite la doble y múltiple nacionalidad, por lo que adquirir la ciudadanía luxemburguesa conforme al artículo 23 o al artículo 7 no requiere renunciar a la ciudadanía estadounidense ni a ninguna otra existente."
      },
      {
        id: "malta", name: "Malta", guide: "../malta.html", verdict: "allowed",
        source: "Guía de Malta, «Ciudadanía por descendencia y registro»",
        explanation: "Malta permite la doble ciudadanía. No se requiere residencia en Malta ni examen de idioma maltés para el registro por descendencia del artículo 5(3)."
      },
      {
        id: "mexico", name: "México", guide: "mexico.html", verdict: "allowed",
        source: "Guía de México, preguntas frecuentes: «¿Permite México la doble ciudadanía para los solicitantes por descendencia y naturalización?»",
        explanation: "Los mexicanos por nacimiento gozan de protección constitucional conforme al artículo 37(A) y las reformas de 1998 a la Ley de Nacionalidad, por lo que registrar la nacionalidad mexicana por nacimiento en el extranjero no requiere renunciar a otro pasaporte según la legislación mexicana. Los mexicanos naturalizados enfrentan reglas más estrictas conforme al artículo 37(B), que enumera causas de pérdida, incluida la adquisición voluntaria de otra nacionalidad posteriormente."
      },
      {
        id: "moldova", name: "Moldavia", guide: "moldova.html", verdict: "allowed",
        source: "Guía de Moldavia, preguntas frecuentes: «¿Permite Moldavia la doble ciudadanía y qué territorios históricos califican?»",
        explanation: "Moldavia permite la doble y múltiple ciudadanía, siempre que los solicitantes declaren y presenten documentos de identidad de todas las ciudadanías que posean."
      },
      {
        id: "monaco", name: "Mónaco", guide: "../monaco.html", verdict: "not_allowed",
        source: "Guía de Mónaco, «Niveles de la carte de séjour y criterios probatorios»",
        explanation: "La doble nacionalidad no está permitida para los ciudadanos naturalizados. Conforme a la Ley n.º 1.155 del 18 de diciembre de 1992 (artículo 5), la naturalización requiere diez años de residencia habitual después de los 18 años, la renuncia o pérdida de la ciudadanía anterior, y una Ordenanza Soberana discrecional del Príncipe."
      },
      {
        id: "montenegro", name: "Montenegro", guide: "montenegro.html", verdict: "restricted",
        source: "Guía de Montenegro, preguntas frecuentes: «¿Permite Montenegro la doble ciudadanía?»",
        explanation: "La Ley de Ciudadanía Montenegrina restringe severamente la doble ciudadanía: la naturalización ordinaria conforme al artículo 8 exige liberarse de la ciudadanía extranjera anterior, y un ciudadano montenegrino adulto que adquiere voluntariamente otra nacionalidad corre el riesgo de perder la ciudadanía montenegrina conforme al artículo 24, a menos que se aplique un tratado bilateral o una excepción legal específica. La doble ciudadanía adquirida automáticamente al nacer a través de padres de nacionalidades mixtas no provoca esa pérdida."
      },
      {
        id: "morocco", name: "Marruecos", guide: "../morocco.html", verdict: "allowed",
        source: "Guía de Marruecos, «Nacionalidad de origen por filiación (artículo 6 del Código)»",
        explanation: "Marruecos permite la doble ciudadanía. Conforme al artículo 19(1°) del Código de Nacionalidad, adquirir voluntariamente una nacionalidad extranjera en el extranjero no provoca la pérdida automática de la ciudadanía marroquí; la desposesión requiere autorización expresa por decreto del gobierno marroquí, un paso discrecional que rara vez se concede."
      },
      {
        id: "netherlands", name: "Países Bajos", guide: "netherlands.html", verdict: "restricted",
        source: "Guía de los Países Bajos, «Rijkswet op het Nederlanderschap: transmisión parental, opción y conservación»",
        explanation: "La doble nacionalidad enfrenta límites estrictos conforme a la Rijkswet op het Nederlanderschap. Incluso cuando la doble nacionalidad se adquirió legalmente al nacer o mediante la opción neerlandesa latente, el artículo 15(1)(c) pone fin a la ciudadanía neerlandesa automáticamente una vez que un doble nacional adulto reside fuera del Reino de los Países Bajos y de la Unión Europea durante 13 años consecutivos, a menos que reinicie el plazo con un pasaporte neerlandés, una tarjeta de identidad neerlandesa o una Declaración de Posesión de la Nacionalidad Neerlandesa."
      },
      {
        id: "new-zealand", name: "Nueva Zelanda", guide: "../new-zealand.html", verdict: "allowed",
        source: "Guía de Nueva Zelanda, preguntas frecuentes: «¿Permite Nueva Zelanda la doble ciudadanía?»",
        explanation: "Nueva Zelanda no impone ninguna restricción a la doble o múltiple nacionalidad, y ni registrar la ciudadanía por descendencia ni recibir una concesión de ciudadanía requiere renunciar a la ciudadanía estadounidense ni a ninguna otra existente. La advertencia corre en el otro sentido: el otro país podría no permitir la doble ciudadanía, por lo que sus normas deben comprobarse antes de solicitar."
      },
      {
        id: "nicaragua", name: "Nicaragua", guide: "../nicaragua.html", verdict: "not_allowed",
        source: "Guía de Nicaragua, «Advertencia principal: la doble nacionalidad fue eliminada el 16 de enero de 2026»",
        explanation: "Nicaragua eliminó la doble nacionalidad con efecto del 16 de enero de 2026 conforme a la Ley n.º 1268. Naturalizarse en Nicaragua ahora exige renunciar a la nacionalidad anterior para todos, excepto los centroamericanos de origen, y la aplicación práctica y la retroactividad para los dobles nacionales nacidos en Estados Unidos y los dobles ciudadanos existentes siguen sin resolverse, lo que hace que cualquier solicitud por descendencia sea jurídicamente delicada."
      },
      {
        id: "north-macedonia", name: "Macedonia del Norte", guide: "north-macedonia.html", verdict: "restricted",
        source: "Guía de Macedonia del Norte, preguntas frecuentes: «¿Puedo conservar mi ciudadanía actual si adquiero la ciudadanía de Macedonia del Norte conforme al artículo 8?»",
        explanation: "Los solicitantes admitidos como emigrantes o descendientes en primer grado conforme al artículo 8 no están obligados por la legislación de Macedonia del Norte a renunciar a su nacionalidad extranjera existente. Los solicitantes que quedan fuera del artículo 8 y solicitan a través de la residencia ordinaria enfrentan en su lugar los criterios completos de naturalización."
      },
      {
        id: "norway", name: "Noruega", guide: "../norway.html", verdict: "allowed",
        source: "Guía de Noruega, resumen introductorio",
        explanation: "La doble nacionalidad es legal en Noruega desde el 1 de enero de 2020, y los antiguos ciudadanos que perdieron la nacionalidad bajo la antigua regla de ciudadanía única pueden recuperarla por notificación sin renunciar a su pasaporte extranjero. Los dobles nacionales nacidos en el extranjero pierden la ciudadanía al cumplir 22 años conforme al artículo 24, a menos que residieran dos años en Noruega, vivieran siete años en la región nórdica u obtuvieran previamente una decisión de conservación de la UDI."
      },
      {
        id: "panama", name: "Panamá", guide: "../panama.html", verdict: "not_allowed",
        source: "Guía de Panamá, preguntas frecuentes: «¿Ofrece Panamá ciudadanía por inversión o doble ciudadanía al naturalizarse?»",
        explanation: "La guía de Panamá cubre rutas de residencia, y ningún estatus de residencia confiere ciudadanía. La vía separada de naturalización conforme al artículo 10 de la Constitución requiere cinco años consecutivos de residencia permanente (o tres años con cónyuge o hijo panameño), exámenes de idioma español y de educación cívica, historia y geografía, y una declaración constitucional expresa de renuncia a la nacionalidad anterior."
      },
      {
        id: "paraguay", name: "Paraguay", guide: "../paraguay.html", verdict: "restricted",
        source: "Guía de Paraguay, «Residencia ordinaria (Ley 6984/2022) y naturalización ante la CSJ»",
        explanation: "Paraguay no exige renunciar a la nacionalidad anterior para otorgar una Carta de Naturalización, y el artículo 149 aborda la múltiple nacionalidad mediante tratado de reciprocidad. Pero el artículo 150 de la Constitución revoca la ciudadanía paraguaya naturalizada ante una ausencia injustificada de Paraguay declarada judicialmente que supere los tres años, o ante la adquisición voluntaria de otra nacionalidad posteriormente."
      },
      {
        id: "peru", name: "Perú", guide: "../peru.html", verdict: "allowed",
        source: "Guía de Perú, «La doble nacionalidad en la Constitución y la Ley 26574»",
        explanation: "Perú acepta la doble e incluso la múltiple nacionalidad. El artículo 53 de la Constitución dispone que la nacionalidad peruana no se pierde salvo por renuncia expresa ante una autoridad peruana, y el artículo 9 de la Ley n.º 26574 dispone que los peruanos por nacimiento que adoptan otra nacionalidad conservan la peruana a menos que renuncien expresamente a ella. Reconocer la nacionalidad peruana por descendencia no requiere renunciar a una ciudadanía actual según la legislación peruana."
      },
      {
        id: "philippines", name: "Filipinas", guide: "../philippines.html", verdict: "allowed",
        source: "Guía de Filipinas, preguntas frecuentes: «¿Readquirir la ciudadanía filipina conforme a la Ley de la República n.º 9225 me permite conservar mi ciudadanía actual?»",
        explanation: "La Ley de la República n.º 9225 permite expresamente a los antiguos ciudadanos filipinos por nacimiento que se naturalizaron en el extranjero readquirir la ciudadanía filipina prestando el Juramento de Lealtad legal mientras mantienen la doble ciudadanía con su nacionalidad extranjera. La ruta se aplica estrictamente a los antiguos ciudadanos por nacimiento y a sus hijos solteros menores de 18 años incluidos, no como una ruta de ascendencia por primera vez para personas que nunca tuvieron la ciudadanía filipina."
      },
      {
        id: "poland", name: "Polonia", guide: "poland.html", verdict: "allowed",
        source: "Guía de Polonia, «La doble ciudadanía en la Ley de Ciudadanía de 2009»",
        explanation: "El artículo 3 de la Ley del 2 de abril de 2009 sobre la Ciudadanía Polaca dispone que un ciudadano polaco que también posee otra ciudadanía tiene los mismos derechos y obligaciones que una persona que solo posee la ciudadanía polaca, y no puede invocar la otra ciudadanía frente a Polonia. Confirmar la ciudadanía polaca por descendencia no requiere renunciar a una ciudadanía actual según la legislación polaca."
      },
      {
        id: "portugal", name: "Portugal", guide: "portugal.html", verdict: "allowed",
        source: "Guía de Portugal, «La doble ciudadanía en la Ley de Nacionalidad»",
        explanation: "La legislación portuguesa permite la doble ciudadanía, y adquirir la ciudadanía portuguesa no implica la pérdida de la ciudadanía de origen. Conforme al artículo 8 de la Ley de Nacionalidad (Ley n.º 37/81), la pérdida sigue a una declaración de un doble nacional de que no quiere ser portugués, sin perjuicio de otras disposiciones de la ley."
      },
      {
        id: "romania", name: "Rumanía", guide: "romania.html", verdict: "allowed",
        source: "Guía de Rumanía, preguntas frecuentes: «¿Tengo que vivir en Rumanía después de restaurar la ciudadanía conforme al artículo 11?»",
        explanation: "La Ley n.º 21/1991 permite expresamente a los solicitantes de restauración del artículo 11 elegir conservar su domicilio en el extranjero y mantener su ciudadanía extranjera existente mientras readquieren la nacionalidad rumana."
      },
      {
        id: "saudi-arabia", name: "Arabia Saudita", guide: "../saudi-arabia.html", verdict: "not_allowed",
        source: "Guía de Arabia Saudita, resumen introductorio",
        explanation: "Arabia Saudita prohíbe por lo general la doble ciudadanía conforme al Sistema de Nacionalidad de Arabia Saudita. La guía establece esa prohibición en su resumen y no documenta ninguna ruta que conserve una nacionalidad existente junto a la nacionalidad saudita."
      },
      {
        id: "serbia", name: "Serbia", guide: "serbia.html", verdict: "restricted",
        source: "Guía de Serbia, resumen introductorio",
        explanation: "Los artículos 17, 18 y 23 de la Ley de Ciudadanía permiten a los cónyuges que califican, a los descendientes de emigrantes y a los serbios étnicos en el extranjero conservar la doble ciudadanía, mientras que la admisión ordinaria a través de la residencia permanente conforme al artículo 14 requiere liberarse de la ciudadanía extranjera anterior, fuera de excepciones legales estrictas."
      },
      {
        id: "singapore", name: "Singapur", guide: "../singapore.html", verdict: "not_allowed",
        source: "Guía de Singapur, preguntas frecuentes: «¿Puede un ciudadano estadounidense adquirir la ciudadanía de Singapur por descendencia o naturalización y conservar la ciudadanía estadounidense?»",
        explanation: "Singapur prohíbe estrictamente la doble ciudadanía en adultos conforme a la Parte X de la Constitución (artículo 122(4) y las normas de la ICA). La guía cubre el Programa de Inversionista Global, que conduce como máximo a la Residencia Permanente; no se ofrece ni la descendencia ni la naturalización hacia la doble ciudadanía."
      },
      {
        id: "slovakia", name: "Eslovaquia", guide: "slovakia.html", verdict: "allowed",
        source: "Guía de Eslovaquia, preguntas frecuentes: «¿Puedo conservar mi ciudadanía existente si Eslovaquia me otorga la ciudadanía por descendencia?»",
        explanation: "Adquirir la ciudadanía eslovaca a través de la disposición de descendencia de tres generaciones no requiere renunciar a su nacionalidad extranjera existente según la legislación eslovaca."
      },
      {
        id: "slovenia", name: "Eslovenia", guide: "slovenia.html", verdict: "restricted",
        source: "Guía de Eslovenia, resumen introductorio",
        explanation: "Las reclamaciones de origen conforme a los artículos 4 a 6, la naturalización facilitada de expatriados de cuarta generación conforme al artículo 12 y la naturalización por motivos nacionales de segunda generación conforme al artículo 13 eximen a los solicitantes de renunciar a su nacionalidad extranjera anterior. La naturalización por residencia ordinaria conforme al artículo 10 requiere diez años de residencia continua y por lo general exige liberarse de la ciudadanía anterior."
      },
      {
        id: "south-africa", name: "Sudáfrica", guide: "../south-africa.html", verdict: "allowed",
        source: "Guía de Sudáfrica, «Ciudadanía por nacimiento en el extranjero a través de un padre o madre sudafricanos (artículo 2(1)(b))»",
        explanation: "La doble ciudadanía está protegida conforme al artículo 20 de la Constitución, sin permiso previo de conservación."
      },
      {
        id: "south-korea", name: "Corea del Sur", guide: "../south-korea.html", verdict: "restricted",
        source: "Guía de Corea del Sur, preguntas frecuentes: «¿Quiénes pueden tener doble ciudadanía al restaurar la nacionalidad surcoreana?»",
        explanation: "Conforme a los artículos 9 y 10 de la Ley de Nacionalidad, Corea del Sur prohíbe por lo general la doble nacionalidad al restaurar o naturalizarse. La excepción específica son los antiguos nacionales coreanos de 65 años o más que restauran la nacionalidad con la intención de residir permanentemente en Corea del Sur, siempre que presenten el Juramento de No Ejercicio de la Nacionalidad Extranjera dentro del año siguiente a la aprobación. La visa F-4 para coreanos en el extranjero es un permiso de residencia, no ciudadanía."
      },
      {
        id: "spain", name: "España", guide: "spain.html", verdict: "restricted",
        source: "Guía de España, «La doble nacionalidad: la regla general y sus excepciones»",
        explanation: "España restringe la doble nacionalidad con amplias excepciones. El artículo 23(b) del Código Civil exige por lo general renunciar a una nacionalidad anterior al adquirir la nacionalidad española por opción, carta de naturaleza o residencia, pero los nacionales de países iberoamericanos, Andorra, Filipinas, Guinea Ecuatorial y Portugal, y los judíos sefardíes originarios de España, están exentos, y los nacionales franceses están cubiertos por el convenio España-Francia de 2022. La nacionalidad de origen por descendencia queda fuera de la condición de renuncia.",
        originAllowed: {
          origins: ["argentina", "colombia", "mexico", "philippines"],
          verdict: "allowed",
          note: "Su ciudadanía actual está en la lista de exentos del artículo 23(b) del Código Civil (los países iberoamericanos y Filipinas se nombran allí, junto con Andorra, Guinea Ecuatorial y Francia), por lo que adquirir la nacionalidad española no requiere renunciar a ella según la legislación española."
        }
      },
      {
        id: "sri-lanka", name: "Sri Lanka", guide: "../sri-lanka.html", verdict: "restricted",
        source: "Guía de Sri Lanka, «Doble ciudadanía: reanudación y conservación conforme al artículo 19»",
        explanation: "Sri Lanka no permite la doble ciudadanía como un derecho: conforme a los artículos 20 y 21, un ciudadano que toma voluntariamente otra ciudadanía deja de ser ceilanés. La excepción es el programa de doble ciudadanía administrado por el Departamento de Inmigración y Emigración, en el que el Ministro puede dictar una declaración de reanudación conforme al artículo 19(2) o una declaración de conservación conforme al artículo 19(3) para solicitantes de las categorías A a G, desde mayores de 55 años y cualificaciones profesionales hasta categorías de propiedad y negocios."
      },
      {
        id: "st-kitts-and-nevis", name: "San Cristóbal y Nieves", guide: "../st-kitts-and-nevis.html", verdict: "allowed",
        source: "Guía de San Cristóbal y Nieves, preguntas frecuentes: «¿Protege San Cristóbal y Nieves la doble ciudadanía y permite a los padres como dependientes?»",
        explanation: "El artículo 93 de la Constitución de 1983 protege expresamente la doble ciudadanía, garantizando que los solicitantes no se vean obligados a renunciar a sus nacionalidades existentes ni compelidos a entregar pasaportes extranjeros."
      },
      {
        id: "sweden", name: "Suecia", guide: "../sweden.html", verdict: "allowed",
        source: "Guía de Suecia, preguntas frecuentes: «¿Restringieron la doble ciudadanía las reformas de ciudadanía suecas del 6 de junio de 2026?»",
        explanation: "Suecia permite la doble y múltiple ciudadanía sin renuncia desde el 1 de julio de 2001 conforme a la Lag (2001:82). La reforma legislativa del 6 de junio de 2026 endureció la naturalización por residencia ordinaria y añadió reglas estrictas de recuperación antes de los 22 años, dejando la doble ciudadanía completamente intacta."
      },
      {
        id: "switzerland", name: "Suiza", guide: "../switzerland.html", verdict: "allowed",
        source: "Guía de Suiza, «Descendencia: filiación del artículo 1, pérdida del artículo 7 y restablecimiento del artículo 27»",
        explanation: "Suiza permite la doble ciudadanía sin restricciones desde el 1 de enero de 1992, y la legislación federal permite la múltiple ciudadanía sin renuncia. Los dobles ciudadanos nacidos en el extranjero enfrentan la pérdida automática a los 25 años conforme al artículo 7, a menos que su nacimiento haya sido notificado a una autoridad suiza o que declararan por escrito antes de cumplir 25 años que desean conservar la nacionalidad suiza."
      },
      {
        id: "taiwan", name: "Taiwán", guide: "../taiwan.html", verdict: "restricted",
        source: "Guía de Taiwán, «Naturalización por matrimonio y su condición de renuncia»",
        explanation: "La naturalización conlleva una condición de renuncia: conforme al artículo 9 de la Ley de Nacionalidad, un extranjero aprobado para la naturalización debe aportar un certificado de pérdida de la nacionalidad de origen dentro del año siguiente al permiso, o al alcanzar la edad a la que la renuncia está permitida según la legislación de su país de origen. La advertencia de la guía sobre la doble nacionalidad recae sobre las rutas de naturalización, incluida la naturalización por matrimonio."
      },
      {
        id: "thailand", name: "Tailandia", guide: "../thailand.html", verdict: "restricted",
        source: "Guía de Tailandia, «La doble nacionalidad: lo que la ley realmente dice»",
        explanation: "La legislación tailandesa no reconoce la doble nacionalidad como un derecho general. La Ley de Nacionalidad B.E. 2508 prevé declaraciones de renuncia en los artículos 13 a 15, la pérdida de la nacionalidad tailandesa por naturalización extranjera conforme al artículo 22, y la revocación de la nacionalidad tailandesa naturalizada en casos definidos conforme a los artículos 16 y 19, incluido el uso continuado de una nacionalidad anterior. La orientación oficial trata los casos individualmente, así que busque asesoramiento sobre sus hechos concretos."
      },
      {
        id: "trinidad-and-tobago", name: "Trinidad y Tobago", guide: "../trinidad-and-tobago.html", verdict: "restricted",
        source: "Guía de Trinidad y Tobago, preguntas frecuentes: «¿Permite Trinidad y Tobago la doble ciudadanía para los solicitantes por descendencia?»",
        explanation: "La Ley n.º 8 de 1988 otorgó protección de doble ciudadanía específicamente a los ciudadanos por nacimiento o por descendencia. Los ciudadanos naturalizados y registrados no comparten esa salvaguarda automática de doble nacionalidad."
      },
      {
        id: "tunisia", name: "Túnez", guide: "../tunisia.html", verdict: "allowed",
        source: "Guía de Túnez, «Aclaración legal: el artículo 30 (Ley 75-79) frente al artículo 32»",
        explanation: "El artículo 30 del Código de Nacionalidad no impone ninguna regla de autorización previa ni pérdida automática de la nacionalidad cuando un tunecino se naturaliza en el extranjero; la pérdida solo puede producirse por decreto presidencial. Dentro de Túnez, los dobles nacionales son tratados exclusivamente como ciudadanos tunecinos y no están sujetos a los estatutos de residencia en el extranjero."
      },
      {
        id: "turkey", name: "Turquía", guide: "../turkey.html", verdict: "allowed",
        source: "Guía de Turquía, «Ciudadanía por descendencia por filiación (artículo 7 de la Ley 5901)»",
        explanation: "La doble ciudadanía está plenamente permitida conforme a los artículos 3 y 44 de la Ley 5901, siempre que los ciudadanos turcos declaren cualquier nueva nacionalidad con prueba documental ante la dirección del registro civil (NVI) o un consulado turco."
      },
      {
        id: "uae", name: "Emiratos Árabes Unidos", guide: "../uae.html", verdict: "special",
        source: "Guía de los Emiratos Árabes Unidos, preguntas frecuentes: «¿Vivir en los EAU con una Visa Dorada o una visa de trabajo conduce alguna vez a la ciudadanía de los EAU?»",
        explanation: "Los Emiratos Árabes Unidos no ofrecen una vía de ciudadanía para nacionales extranjeros a través de la residencia, la propiedad inmobiliaria o el empleo. Tanto la Visa Dorada de 10 años como los permisos de residencia ordinarios confieren solo derechos de residencia renovables, por lo que estas rutas no producen ciudadanía de los EAU que mantener junto a una existente."
      },
      {
        id: "ukraine", name: "Ucrania", guide: "ukraine.html", verdict: "restricted",
        source: "Guía de Ucrania, preguntas frecuentes: «¿Qué restricciones se aplican a los dobles ciudadanos dentro de Ucrania conforme a la Ley n.º 4502-IX?»",
        explanation: "La múltiple ciudadanía regulada opera estrictamente dentro de límites legales. La múltiple ciudadanía con un Estado agresor como la Federación de Rusia está prohibida y causa la pérdida de la ciudadanía ucraniana, y dentro del territorio ucraniano los dobles ciudadanos son tratados únicamente como ciudadanos ucranianos y siguen teniendo prohibido ocupar cargos de la función pública, de funcionario público o judiciales."
      },
      {
        id: "united-kingdom", name: "Reino Unido", guide: "united-kingdom.html", verdict: "allowed",
        source: "Guía del Reino Unido, preguntas frecuentes: «¿Permite el Reino Unido la doble ciudadanía con Estados Unidos?»",
        explanation: "Conforme a las normas oficiales de nacionalidad de GOV.UK, el Reino Unido permite la doble ciudadanía sin restricciones, por lo que reconocer la ciudadanía británica por descendencia o registrar a un menor elegible nunca requiere renunciar a la ciudadanía estadounidense ni a ninguna otra extranjera."
      },
      {
        id: "uruguay", name: "Uruguay", guide: "../uruguay.html", verdict: "restricted",
        source: "Guía de Uruguay, «Ciudadanía legal conforme al artículo 75 de la Constitución»",
        explanation: "El artículo 81 de la Constitución establece el límite entre las dos vías. La nacionalidad natural de los ciudadanos nacidos en Uruguay y de los hijos o nietos que califican es constitucionalmente irrevocable y nunca se pierde por naturalizarse en otro país. Los ciudadanos legales conforme al artículo 75 poseen ciudadanía legal en lugar de nacionalidad natural y corren el riesgo de perder la ciudadanía legal uruguaya si posteriormente se naturalizan en otro Estado extranjero."
      },
      {
        id: "venezuela", name: "Venezuela", guide: "../venezuela.html", verdict: "allowed",
        source: "Guía de Venezuela, «La doble nacionalidad (artículo 34)»",
        explanation: "Venezuela permite plenamente la doble nacionalidad conforme al artículo 34 de la Constitución, y la nacionalidad por nacimiento solo puede perderse por renuncia expresa, que el artículo 36 permite revertir tras dos años de residencia en Venezuela. Como adquirir otra nacionalidad nunca causa por sí mismo la pérdida, la recuperación solo es relevante para quienes completaron una renuncia formal."
      },
      {
        id: "vietnam", name: "Vietnam", guide: "../vietnam.html", verdict: "restricted",
        source: "Guía de Vietnam, preguntas frecuentes: «¿Es automático conservar la ciudadanía extranjera al restaurar la nacionalidad vietnamita?»",
        explanation: "Conservar un pasaporte extranjero nunca se concede automáticamente. Mantener la nacionalidad extranjera existente junto a la adquisición o restauración vietnamita requiere tres requisitos legales acumulativos: el otro Estado del solicitante debe permitir la doble nacionalidad, el solicitante no debe usar la nacionalidad extranjera para dañar la seguridad nacional, los intereses o los derechos legales de Vietnam, y el Presidente de Vietnam debe otorgar una aprobación discrecional expresa."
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
      body.appendChild(el('p', 'dual-prompt', 'Elija el país que está considerando y su ciudadanía actual para ver la posición que establece su guía.'));
      return;
    }
    var country = countryById(targetId);
    var origin = originName(originId || 'united-states');

    if (!country || !country.verdict) {
      var nc = el('div', null);
      nc.appendChild(el('p', 'dual-verdict dual-verdict-none', 'Aún no cubierto'));
      var ncp = el('p', null, 'La guía de ' + country.name + ' en este sitio no establece una posición sobre la doble nacionalidad, así que este verificador no responde por ' + country.name + ' en lugar de llenar el vacío con fuentes externas. La guía sigue cubriendo las rutas del país en su totalidad.');
      nc.appendChild(ncp);
      var ncl = el('p', null);
      ncl.appendChild(document.createTextNode('Lea la '));
      ncl.appendChild(link(country.guide, 'Guía de ' + country.name));
      ncl.appendChild(document.createTextNode(', o compruebe sus rutas en el '));
      ncl.appendChild(link('../eligibility-checker.html', 'verificador de elegibilidad'));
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
      'Ciudadanía de ' + origin + ' y de ' + country.name + ': ' + VERDICT_LABELS[verdict]);
    wrap.appendChild(heading);
    notes.forEach(function (note) {
      wrap.appendChild(el('p', 'dual-note', note));
    });
    wrap.appendChild(el('p', null, country.explanation));
    var src = el('span', 'dual-source', 'Fuente: ' + country.source + '.');
    var srcP = el('p', null);
    srcP.appendChild(src);
    wrap.appendChild(srcP);
    var links = el('p', null);
    links.appendChild(document.createTextNode('Lea la '));
    links.appendChild(link(country.guide, 'Guía de ' + country.name));
    links.appendChild(document.createTextNode(' para conocer las reglas completas, o compruebe si una ruta está abierta para usted en el '));
    links.appendChild(link('../eligibility-checker.html', 'verificador de elegibilidad'));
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

    fillSelect(originSelect, ORIGINS, 'Seleccione su ciudadanía actual');
    originSelect.value = 'united-states';
    fillSelect(targetSelect, DATA.countries, 'Seleccione un país');

    var covered = 0;
    DATA.countries.forEach(function (c) { if (c.verdict) covered++; });
    count.textContent = covered + ' de las ' + DATA.countries.length + ' guías de países de este sitio establecen una posición sobre la doble nacionalidad.' +
      (covered < DATA.countries.length ? ' El resto se muestra como aún no cubierto.' : '');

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
