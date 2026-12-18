/* Second Citizenship Help: verificador de elegibilidad (versión en español).
 *
 * Toda la lógica se ejecuta en el navegador del visitante a partir del
 * objeto de datos siguiente. El verificador no almacena nada, no rastrea
 * nada y no realiza ninguna llamada de red. Si el visitante sigue el
 * enlace de consulta de un resultado, el resultado y un breve resumen de
 * sus respuestas viajan en ese enlace (como parámetros de la URL) y se
 * rellenan previamente en el formulario de consulta de la guía del país,
 * donde el visitante puede revisarlos, cambiarlos o eliminarlos antes de
 * enviar nada. Nada sale de esta página salvo que el visitante decida
 * seguir ese enlace.
 *
 * Cada pregunta, criterio y nota explicativa procede de la guía del país
 * correspondiente en este sitio (la sección de la que procede cada flujo
 * se nombra en el campo `source` de ese flujo). El verificador ofrece
 * información general tomada de las guías; no es asesoramiento jurídico.
 *
 * Efectos de las preguntas:
 *   openIf: 'yes'|'no': esa respuesta cierra el flujo como ABIERTO.
 *   failIf: 'yes'|'no': esa respuesta cierra el flujo como CERRADO,
 *                           o como DEPENDE cuando failOutcome es 'depends'.
 *   dependsIf: 'yes'|'no': esa respuesta marca un dato que un despacho debe comprobar.
 *   anyOf: '<group>': al menos una pregunta del grupo debe responderse
 *                           'yes' para que la ruta siga abierta.
 *   showIf: { q, is }: preguntar solo cuando la pregunta q se respondió `is`.
 * Una respuesta 'unsure' a cualquier pregunta marca DEPENDE, salvo que ya
 * se haya alcanzado un resultado firme de ABIERTO o CERRADO.
 */
(function () {
  'use strict';

  var DATA = {
  "countries": [
    {
      "id": "albania",
      "name": "Albania",
      "guide": "albania.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por origen (Artículo 6)",
          "source": "Guía de Albania, «Ciudadanía por nacimiento y por origen albanés (Artículo 6)»",
          "summary": "Ciudadanía por origen conforme al Artículo 6 de la Ley n.º 113/2020, para ciudadanos extranjeros que acrediten parentesco directo en línea ascendente hasta el tercer grado (padre, abuelo o bisabuelo) con un antepasado de ciudadanía u origen albanés, sin el requisito de siete años de residencia y sin examen de idioma albanés.",
          "openWhy": "El Artículo 6 de la Ley n.º 113/2020 «Sobre la ciudadanía» concede la ciudadanía por origen a los ciudadanos extranjeros que documenten legalmente un parentesco directo en línea ascendente hasta el tercer grado, inclusive (padre, abuelo o bisabuelo), con un antepasado de ciudadanía u origen albanés. Los solicitantes por origen están exentos del requisito de siete años de residencia continua y de los exámenes de idioma albanés y de historia constitucional que se aplican a la naturalización del Artículo 8, y Albania permite la doble ciudadanía.",
          "questions": [
            {
              "id": "direct-line-within-third-degree",
              "text": "¿Su antepasado albanés está en su línea directa dentro del tercer grado: un padre, un abuelo o un bisabuelo?",
              "failIf": "no",
              "note": "El Artículo 6 limita estrictamente la ciudadanía por origen al tercer grado de parentesco directo en línea ascendente: padre (primer grado), abuelo (segundo grado) o bisabuelo (tercer grado). Los descendientes de cuarta generación (tatarabuelos) y los parientes colaterales, como tías, tíos o primos, no reúnen los requisitos conforme al Artículo 6."
            },
            {
              "id": "ancestor-status-proof",
              "text": "¿Pueden los registros oficiales acreditar la ciudadanía o el origen albanés de ese antepasado, como los registros del estado civil o los registros de archivo de Albania?",
              "dependsIf": "no",
              "note": "El Artículo 6 exige pruebas legalmente verificables del registro civil o históricas que establezcan la ciudadanía o el origen albanés del antepasado. Las tradiciones familiares, los apellidos o los registros extranjeros sin certificar no pueden sustituir la prueba documental oficial del vínculo ancestral."
            },
            {
              "id": "records",
              "text": "¿Puede documentar cada eslabón con certificados de nacimiento, matrimonio y defunción apostillados que tracen la línea desde el antepasado, con traducciones certificadas al albanés y certificados de antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "La prueba documental se basa en certificados de nacimiento, matrimonio y defunción apostillados que tracen cada eslabón desde el antepasado, registros oficiales del estado civil o de archivo de Albania que confirmen la ciudadanía o el origen albanés del antepasado, traducciones certificadas al albanés, certificados de antecedentes penales y documentos de identidad. Cada expediente también se somete a una verificación de carácter y de seguridad nacional que confirma que el solicitante no representa una amenaza para el orden público ni para la seguridad nacional."
            }
          ]
        }
      ]
    },
    {
      "id": "antigua-and-barbuda",
      "name": "Antigua y Barbuda",
      "guide": "../antigua-and-barbuda.html",
      "routes": [
        {
          "id": "investment",
          "name": "Programa de Ciudadanía por Inversión (CIP)",
          "source": "Guía de Antigua y Barbuda, «Cuatro vías estatutarias del CIP y la regla obligatoria de presencia física de 5 días»",
          "summary": "Ciudadanía por inversión conforme a la Ley de Ciudadanía por Inversión de 2013 y sus enmiendas de agosto de 2024, administrada por la Unidad de Ciudadanía por Inversión (CIU): contribución al NDF de US$230,000, Fondo UWI de US$260,000, bienes raíces aprobados de US$300,000 o inversión empresarial aprobada de US$1,500,000, con una presencia física obligatoria de cinco días en los primeros cinco años.",
          "openWhy": "Los solicitantes principales de 18 años o más, con antecedentes penales limpios y que superen la diligencia debida de la CIU, pueden presentar la solicitud, junto con los dependientes que reúnan los requisitos, conforme a las cuatro vías estatutarias de la Ley y el Reglamento de Ciudadanía por Inversión, y Antigua y Barbuda permite la doble y múltiple ciudadanía sin exigir la renuncia a la nacionalidad anterior. Toda solicitud debe presentarse por medio de un agente con licencia de la CIU: no se permite la presentación directa por el propio solicitante, y los montos mínimos anunciados nunca son totales con todo incluido: por encima de ellos se aplican las tasas obligatorias de tramitación gubernamental, diligencia debida, entrevista de verificación y agente con licencia. Los montos mínimos y las reglas de verificación de la ciudadanía por inversión caribeña siguen sujetos al escrutinio regulatorio continuo de Estados Unidos y la Unión Europea y pueden endurecerse aún más.",
          "questions": [
            {
              "id": "inv-ndf",
              "text": "¿Puede realizar la contribución al Fondo Nacional de Desarrollo (NDF) de al menos US$230,000 (que cubre a un solicitante individual o a una familia de hasta cuatro miembros)?",
              "anyOf": "investment",
              "note": "El NDF exige una contribución mínima no reembolsable de US$230,000 para un solicitante individual o una familia de hasta cuatro miembros, con vigencia desde el 1 de agosto de 2024 conforme al reglamento enmendado que siguió al MOA caribeño de marzo de 2024 (piso regional de US$200,000)."
            },
            {
              "id": "inv-uwi",
              "text": "¿Puede realizar la contribución al Fondo de la University of the West Indies (UWI) de al menos US$260,000 (para una familia de seis o más miembros)?",
              "anyOf": "investment",
              "note": "El Fondo UWI exige una contribución mínima de US$260,000 para familias más numerosas, de seis o más miembros, e incluye una beca de la UWI de un año, solo para matrícula, para un miembro de la familia."
            },
            {
              "id": "inv-real-estate",
              "text": "¿Puede comprar al menos US$300,000 en bienes raíces aprobados por el gobierno y conservarlos durante al menos cinco años?",
              "anyOf": "investment",
              "note": "La vía de bienes raíces aprobados exige comprar al menos US$300,000 en un proyecto aprobado por el gobierno y conservarlo durante al menos cinco años."
            },
            {
              "id": "inv-business",
              "text": "¿Puede comprometer al menos US$1,500,000 como inversor único en una inversión empresarial aprobada (o participar en una empresa conjunta empresarial aprobada sujeta a su umbral agregado más alto)?",
              "anyOf": "investment",
              "note": "La inversión empresarial aprobada exige al menos US$1,500,000 para un inversor único o la participación en una empresa conjunta empresarial aprobada sujeta a un umbral estatutario agregado más alto."
            },
            {
              "id": "agent-and-diligence",
              "text": "¿Tiene usted 18 años o más y antecedentes penales limpios, y puede presentar la solicitud por medio de un agente con licencia de la CIU, con registros del estado civil certificados, certificados de antecedentes penales, documentación verificada del origen de los fondos y del patrimonio neto, y el cumplimiento de la entrevista obligatoria según lo indique la CIU?",
              "dependsIf": "no",
              "note": "No se permite la presentación directa por el propio solicitante: toda solicitud debe presentarse por medio de un agente con licencia de la CIU, acompañada de registros del estado civil certificados, certificados de antecedentes penales de todas las jurisdicciones pertinentes, documentación verificada del origen de los fondos y del patrimonio neto, compromisos de depósito en garantía o de contribución, y el cumplimiento de la entrevista obligatoria. Presupuestar solo la contribución anunciada o el precio de la propiedad es una de las trampas señaladas en la guía."
            },
            {
              "id": "five-day-presence",
              "text": "¿Pasará usted al menos cinco días físicamente presente en Antigua y Barbuda durante los primeros cinco años calendario posteriores a la adquisición de la ciudadanía?",
              "dependsIf": "no",
              "note": "Aunque no se exige residencia antes de presentar la solicitud, los pasaportes iniciales del CIP tienen una validez de cinco años, y la renovación del pasaporte inicial de cinco años depende de cumplir la estancia de cinco días. El incumplimiento expone al ciudadano a la privación estatutaria (revocación) de la ciudadanía por parte del Ministro, sin reembolso alguno de las contribuciones ni de las inversiones en propiedades."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "El CIP exige al menos una de las cuatro opciones estatutarias: una contribución al NDF de US$230,000, una contribución al Fondo UWI de US$260,000, bienes raíces aprobados de US$300,000 conservados durante cinco años, o una inversión empresarial aprobada de US$1,500,000 como inversor único. Sin una de ellas, la guía no identifica ninguna vía de inversión."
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
          "name": "Ciudadanía por opción para hijos de argentinos nativos (Artículo 1(2))",
          "source": "Guía de Argentina, «Ciudadanía por opción para hijos de argentinos nativos»",
          "summary": "La opción (opción a la nacionalidad) conforme al Artículo 1, inciso 2, de la Ley de Ciudadanía n.º 346: los hijos nacidos en el extranjero de un progenitor argentino nativo pueden optar por la nacionalidad argentina por medio de un consulado en el extranjero o del RENAPER en Argentina, sin residencia mínima en Argentina.",
          "openWhy": "El Artículo 1, inciso 2, de la Ley de Ciudadanía n.º 346 concede a los hijos nacidos en el extranjero de progenitores argentinos nativos el derecho legal a optar por la nacionalidad argentina (opción a la nacionalidad argentina): un derecho civil fundado en la filiación y no una concesión discrecional de naturalización, que sitúa al solicitante aprobado en la misma posición legal que un ciudadano argentino nativo. Las solicitudes pueden iniciarse fuera de Argentina por medio del consulado argentino correspondiente al lugar de residencia del solicitante, o dentro de Argentina por medio del RENAPER, sin ninguna estancia mínima de residencia en Argentina, y la Ley 346 no exige que el solicitante renuncie a una nacionalidad anterior.",
          "questions": [
            {
              "id": "parent-native",
              "text": "¿Al menos uno de sus progenitores era ciudadano argentino nativo (argentino nativo)?",
              "failIf": "no",
              "note": "El fundamento estatutario es estrictamente parental y nativo: al menos un progenitor debe ser ciudadano argentino nativo (argentino nativo). Tener un abuelo argentino, por sí solo, no activa directamente el Artículo 1, inciso 2, si el progenitor intermedio nunca tuvo la condición de argentino nativo."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con prueba certificada del nacimiento y la identidad argentinos nativos de su progenitor (un certificado de nacimiento argentino y el DNI) y con su propio registro de nacimiento extranjero, apostillado o legalizado, que establezca la filiación, con traducciones juradas al español cuando los registros no estén en español?",
              "dependsIf": "no",
              "note": "Los expedientes de opción dependen de la prueba certificada del nacimiento y la identidad argentinos nativos del progenitor (un certificado de nacimiento argentino y el DNI), el registro de nacimiento extranjero del solicitante, apostillado o legalizado, que establezca la filiación, las traducciones juradas al español realizadas por un traductor público cuando los registros extranjeros no estén en español, y los documentos de identificación vigentes de las partes."
            }
          ]
        }
      ]
    },
    {
      "id": "armenia",
      "name": "Armenia",
      "guide": "armenia.html",
      "routes": [
        {
          "id": "ethnic-descent",
          "name": "Ciudadanía simplificada para personas de etnia armenia (Artículo 13(3))",
          "source": "Guía de Armenia, «Adquisición simplificada conforme al Artículo 13(3)»",
          "summary": "Adquisición simplificada de la ciudadanía armenia conforme al Artículo 13(3) de la Ley de Ciudadanía para personas de origen étnico armenio, con exención del período de residencia de tres años, del examen de idioma armenio y del examen de la Constitución: la elegibilidad depende estrictamente de la prueba documental de la etnia armenia.",
          "openWhy": "El Artículo 13(3) de la Ley de Ciudadanía de Armenia concede a las personas de origen étnico armenio un acceso simplificado a la nacionalidad: exención completa del mandato de tres años de residencia permanente, exención del examen de dominio del idioma armenio y exención del examen de la Constitución. La ciudadanía se confiere por decreto presidencial y se completa al prestar el juramento de ciudadanía, la tasa estatal es de 50,000 AMD, y Armenia permite plenamente la doble ciudadanía. Desde enero de 2026, la recepción se realiza a través del portal electrónico unificado (mcs-citizenship.am) antes de presentar los originales en una embajada o consulado armenio en el extranjero o en Armenia.",
          "questions": [
            {
              "id": "ethnicity-document",
              "text": "¿Puede acreditar la etnia armenia con un documento oficial: un registro del estado civil (el certificado de nacimiento o de matrimonio suyo, de un progenitor, de un abuelo o de un hermano) que indique expresamente la etnia o nacionalidad armenia, un documento oficial de un Estado extranjero que confirme la etnia armenia, o un certificado de bautismo de una iglesia armenia incluida en la lista gubernamental que indique explícitamente la etnia armenia de usted o de su progenitor?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "La legislación armenia sobre nacionalidad evalúa la ascendencia estrictamente a través de la autoridad documental. Llevar un apellido armenio tradicional, hablar armenio con fluidez o citar la historia oral familiar no tiene ningún peso legal independiente: es obligatorio un registro civil oficial o un documento de bautismo de una iglesia incluida en la lista que indique explícitamente la etnia armenia, debidamente apostillado o legalizado consularmente cuando se haya emitido en el extranjero y acompañado de una traducción armenia notariada. Qué documentos existen en el caso de su familia, y si contienen la mención de etnia requerida, es un hecho que una firma debe verificar."
            },
            {
              "id": "portal-filing",
              "text": "¿Puede iniciar la presentación por vía electrónica a través del portal del Servicio de Migración y Ciudadanía (mcs-citizenship.am) y luego presentar los registros originales apostillados y traducidos en persona en una embajada o consulado armenio, o en Armenia?",
              "dependsIf": "no",
              "note": "Con vigencia desde enero de 2026, conforme al Decreto Gubernamental n.º 97-N del 22 de enero de 2026, todo solicitante debe registrarse, cargar los archivos de respaldo requeridos y programar la presentación por vía digital a través de mcs-citizenship.am antes de comparecer con los registros originales apostillados y traducidos en una embajada o consulado armenio en el extranjero o dentro de Armenia. No se aceptan presentaciones en papel sin cita previa que omitan el paso del portal."
            }
          ]
        }
      ]
    },
    {
      "id": "austria",
      "name": "Austria",
      "guide": "austria.html",
      "routes": [
        {
          "id": "section-58c",
          "name": "Restitución por declaración (Sección 58c StbG)",
          "source": "Guía de Austria, «Descendencia: restitución conforme a la Sección 58c y transmisión ordinaria»",
          "summary": "Ciudadanía por declaración para descendientes directos de víctimas de la persecución nazi que salieron de Austria el 15 de mayo de 1955 o antes.",
          "openWhy": "La Sección 58c StbG permite que los descendientes directos de víctimas de la persecución nazi que salieron de Austria el 15 de mayo de 1955 o antes obtengan la ciudadanía austriaca por declaración (Anzeige): sin límite generacional, sin residencia en Austria, sin examen de idioma alemán, y pueden conservar la ciudadanía existente.",
          "questions": [
            {
              "id": "direct-descendant",
              "text": "¿Es usted descendiente en línea directa de la persona perseguida: su hijo, nieto, bisnieto u otro descendiente posterior en línea directa (incluida la adopción siendo menor de edad)?",
              "failIf": "no",
              "note": "La Sección 58c cubre solo a los descendientes en línea directa. Los hermanos, primos, sobrinas y sobrinos de una persona perseguida no satisfacen el criterio estatutario de descendiente directo."
            },
            {
              "id": "persecuted",
              "text": "¿Su antepasado fue perseguido por el régimen nacionalsocialista, o tenía un temor fundado de persecución, o fue perseguido por apoyar a la República democrática de Austria?",
              "failIf": "no",
              "note": "La Sección 58c es una vía de restitución por persecución. Un antepasado que emigró voluntariamente por motivos laborales o familiares no abre esta vía; esos casos se rigen por la descendencia ordinaria, en la que la naturalización voluntaria del antepasado en el extranjero solía extinguir la ciudadanía austriaca para las generaciones posteriores."
            },
            {
              "id": "residence-departure",
              "text": "¿Ese antepasado tenía su residencia principal en el territorio de la República de Austria y salió de Austria el 15 de mayo de 1955 o antes?",
              "failIf": "no",
              "note": "El estatuto exige la residencia principal del antepasado perseguido en el territorio de la República de Austria y la salida el 15 de mayo de 1955 o antes, fecha del Tratado de Estado austriaco."
            },
            {
              "id": "ancestor-status",
              "text": "¿El antepasado tenía la ciudadanía austriaca, la ciudadanía de un Estado sucesor de la antigua monarquía austrohúngara, o la condición de apátrida?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "La Sección 58c cubre a los antepasados que tenían la ciudadanía austriaca, la ciudadanía de un Estado sucesor austrohúngaro, o que eran apátridas. Es posible que se necesiten extractos históricos del registro de residencia (Meldezettel) y registros de archivo para establecer qué condición se aplicaba."
            }
          ]
        }
      ]
    },
    {
      "id": "australia",
      "name": "Australia",
      "guide": "../australia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (Sección 16)",
          "source": "Guía de Australia, «Ciudadanía por descendencia y el Formulario 118»",
          "summary": "Ciudadanía australiana por descendencia conforme a la Sección 16 de la Ley de Ciudadanía de 2007: una persona nacida fuera de Australia el 26 de enero de 1949 o después, cuyo progenitor era ciudadano australiano en el momento del nacimiento, puede solicitarla a cualquier edad mediante el Formulario 118, con una condición adicional de presencia de dos años cuando el progenitor era a su vez ciudadano por descendencia o conforme a las disposiciones sobre adopción.",
          "openWhy": "La Sección 16 de la Ley de Ciudadanía Australiana de 2007 permite que una persona nacida fuera de Australia el 26 de enero de 1949 o después, cuyo progenitor era ciudadano australiano en el momento del nacimiento, solicite la ciudadanía por descendencia a cualquier edad, mediante el Formulario 118 y por una tasa de AUD 380; la ciudadanía comienza cuando la solicitud es aprobada y registrada. Australia permite la doble y múltiple ciudadanía, por lo que no se exige renunciar a otra ciudadanía.",
          "questions": [
            {
              "id": "parent-citizen-at-birth",
              "text": "¿Al menos uno de sus progenitores era ciudadano australiano en el momento de su nacimiento?",
              "failIf": "no",
              "note": "La Sección 16(2) evalúa la condición del progenitor en el momento del nacimiento, no en la fecha de la solicitud: un progenitor que se convirtió en ciudadano australiano solo después del nacimiento no transmite la ciudadanía por descendencia a ese hijo. Un apartado separado de la Sección 16 cubre a las personas nacidas fuera de Australia o de Nueva Guinea antes del 26 de enero de 1949 cuyo progenitor era ciudadano australiano el 26 de enero de 1949."
            },
            {
              "id": "parent-by-descent",
              "text": "¿Ese progenitor era a su vez ciudadano australiano por descendencia, o ciudadano conforme a las disposiciones de la Ley sobre adopción, en el momento de su nacimiento?",
              "showIf": {
                "q": "parent-citizen-at-birth",
                "is": "yes"
              },
              "note": "La condición adicional de presencia de la Sección 16(2)(b) se aplica solo cuando el progenitor tenía la ciudadanía por descendencia o conforme a las disposiciones sobre adopción. Un progenitor que era ciudadano por otra vía, por ejemplo por nacimiento en Australia o por concesión, transmite la descendencia sin esa condición."
            },
            {
              "id": "parent-two-years",
              "text": "¿Ese progenitor ha estado presente en Australia, sin ser un no ciudadano en situación ilegal, durante un total de al menos dos años en cualquier momento antes de que se presente la solicitud?",
              "showIf": {
                "q": "parent-by-descent",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "La Sección 16(2)(b) condiciona una solicitud de segunda generación a que el progenitor haya pasado un total de al menos dos años presente en Australia (no es necesario que los años sean continuos), y presentar la solicitud sin pruebas de esa presencia invita a la denegación. La condición desaparece solo cuando el solicitante nunca ha sido nacional ni ciudadano de ningún país, por lo que si se aplica esa excepción de apatridia, o cómo puede acreditarse la presencia del progenitor, es un hecho que una firma debe verificar."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con su certificado de nacimiento completo, en el que figuren sus progenitores, y con pruebas de que un progenitor era ciudadano australiano cuando usted nació, como el certificado de ciudadanía o de naturalización del progenitor, o el certificado de nacimiento australiano completo del progenitor?",
              "dependsIf": "no",
              "note": "La guía de pruebas del Department of Home Affairs exige el certificado de nacimiento completo del solicitante y la prueba de la ciudadanía del progenitor en el momento del nacimiento. Cuando el progenitor nació en Australia el 20 de agosto de 1986 o después, el expediente también debe demostrar que el progenitor era ciudadano al nacer, mediante el certificado de ciudadanía o el certificado de nacimiento australiano del abuelo; cuando la propia condición de un progenitor es incierta, una solicitud de prueba de ciudadanía mediante el Formulario 119 (tasa de AUD 290) puede establecerla primero."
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
          "name": "Ciudadanía por descendencia y conservación a los 28 años (Artículos 8 y 22)",
          "source": "Guía de Bélgica, «Descendencia: filiación del Artículo 8 y conservación a los 28 años del Artículo 22»",
          "summary": "Ciudadanía belga por descendencia conforme al Código de la Nacionalidad Belga: transmisión automática de un progenitor belga conforme al Artículo 8 (con una declaración de atribución antes de los 5 años cuando el progenitor también nació en el extranjero), y pérdida automática a los 28 años para los dobles nacionales nacidos en el extranjero que no realicen ningún paso de conservación entre los 18 y los 28 años conforme al Artículo 22.",
          "openWhy": "Conforme al Artículo 8 del Código de la Nacionalidad Belga, un hijo nacido en Bélgica de un progenitor belga, o nacido en el extranjero de un progenitor belga que nació en Bélgica, es belga automáticamente al nacer; cuando el progenitor belga también nació en el extranjero, una declaración de atribución firmada antes del quinto cumpleaños del hijo logra el mismo resultado. Los dobles nacionales nacidos en el extranjero conservan esa ciudadanía después de los 28 años solo si realizan uno de los pasos de conservación del Artículo 22 entre los 18 y los 28 años. Bélgica permite la plena doble nacionalidad desde el 28 de abril de 2008.",
          "questions": [
            {
              "id": "parent-belgian",
              "text": "¿Al menos uno de sus progenitores era ciudadano belga cuando usted nació?",
              "note": "La ciudadanía belga por descendencia se ancla en la generación de los progenitores conforme al Artículo 8. Un abuelo belga no confiere nada directamente; lo que importa es la condición del propio progenitor y, cuando el progenitor nació en el extranjero, si la posición del progenitor estaba asegurada."
            },
            {
              "id": "parent-born-in-belgium",
              "text": "¿Su progenitor belga nació en Bélgica, o usted nació en Bélgica?",
              "showIf": {
                "q": "parent-belgian",
                "is": "yes"
              },
              "note": "Un hijo nacido en Bélgica de un progenitor belga, o nacido en el extranjero de un progenitor belga que nació personalmente en Bélgica, es belga automáticamente al nacer conforme al Artículo 8: no se necesita ninguna declaración. La declaración de atribución importa solo cuando el progenitor belga también nació fuera de Bélgica."
            },
            {
              "id": "attribution-declaration",
              "text": "¿Su progenitor belga firmó una declaración formal de atribución en un consulado belga o en un municipio belga antes de su quinto cumpleaños?",
              "showIf": {
                "q": "parent-born-in-belgium",
                "is": "no"
              },
              "failIf": "no",
              "note": "Cuando el progenitor belga también nació fuera de Bélgica (después del 1 de enero de 1985) y el hijo nace en el extranjero, la transmisión automática se detiene: el progenitor debe firmar una declaración de atribución estrictamente antes del quinto cumpleaños del hijo. Una vez que el hijo cumple 5 años sin esa declaración, la vía administrativa de atribución desaparece."
            },
            {
              "id": "retention-28-parent",
              "text": "¿Nació usted fuera de Bélgica después del 1 de enero de 1967 y tiene también otra ciudadanía? En ese caso, ¿conservó la nacionalidad belga después de los 28 años: entre su 18.º y su 28.º cumpleaños, vivió principalmente en Bélgica, trabajó en el extranjero para el gobierno belga o para una sociedad o asociación de derecho belga, firmó una declaración de conservación en un consulado belga, u obtuvo un pasaporte belga o una eID (el paso del pasaporte o la eID cuenta solo si usted aún no había cumplido 28 años el 12 de julio de 2018)? Responda Sí si nació en Bélgica, si tiene solo la ciudadanía belga o si aún tiene menos de 28 años.",
              "showIf": {
                "q": "parent-born-in-belgium",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "note": "Conforme al Artículo 22, párrafo 1(5), los dobles nacionales nacidos en el extranjero después del 1 de enero de 1967 pierden automáticamente la nacionalidad belga al cumplir 28 años, a menos que hayan realizado uno de los pasos de conservación entre los 18 y los 28 años. La Ley del 18 de junio de 2018 convirtió el pasaporte belga o la eID obtenidos en ese período en un paso de conservación válido, pero solo para las personas que aún no habían cumplido 28 años el 12 de julio de 2018; toda persona que cumplió 28 años antes de esa fecha sin residencia en Bélgica, sin un empleo calificado en una entidad belga ni una declaración de conservación perdió la nacionalidad automáticamente, aunque tuviera un pasaporte belga."
            },
            {
              "id": "retention-28-attribution",
              "text": "¿Nació usted fuera de Bélgica después del 1 de enero de 1967 y tiene también otra ciudadanía? En ese caso, ¿conservó la nacionalidad belga después de los 28 años: entre su 18.º y su 28.º cumpleaños, vivió principalmente en Bélgica, trabajó en el extranjero para el gobierno belga o para una sociedad o asociación de derecho belga, firmó una declaración de conservación en un consulado belga, u obtuvo un pasaporte belga o una eID (el paso del pasaporte o la eID cuenta solo si usted aún no había cumplido 28 años el 12 de julio de 2018)? Responda Sí si nació en Bélgica, si tiene solo la ciudadanía belga o si aún tiene menos de 28 años.",
              "showIf": {
                "q": "attribution-declaration",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "note": "Conforme al Artículo 22, párrafo 1(5), los dobles nacionales nacidos en el extranjero después del 1 de enero de 1967 pierden automáticamente la nacionalidad belga al cumplir 28 años, a menos que hayan realizado uno de los pasos de conservación entre los 18 y los 28 años. La Ley del 18 de junio de 2018 convirtió el pasaporte belga o la eID obtenidos en ese período en un paso de conservación válido, pero solo para las personas que aún no habían cumplido 28 años el 12 de julio de 2018; toda persona que cumplió 28 años antes de esa fecha sin residencia en Bélgica, sin un empleo calificado en una entidad belga ni una declaración de conservación perdió la nacionalidad automáticamente, aunque tuviera un pasaporte belga."
            },
            {
              "id": "grandparent-belgian",
              "text": "¿Al menos uno de sus abuelos era ciudadano belga?",
              "showIf": {
                "q": "parent-belgian",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sin un progenitor belga ni un abuelo belga, la guía de Bélgica no identifica ninguna vía por descendencia. Bélgica no tiene una vía propia para abuelos ni para descendientes de emigrantes; un abuelo importa solo a través de la condición del progenitor."
            },
            {
              "id": "parent-held-at-birth",
              "text": "¿Su progenitor, el hijo de ese abuelo belga, tenía la ciudadanía belga cuando usted nació (incluida la ciudadanía que tenía porque se hizo una declaración de atribución para él cuando era niño, o porque realizó sus propios pasos de conservación del Artículo 22)?",
              "showIf": {
                "q": "grandparent-belgian",
                "is": "yes"
              },
              "failIf": "no",
              "note": "El Artículo 8 transmite la ciudadanía de un progenitor que la tenía en el momento del nacimiento del hijo. Un abuelo belga cuyo propio hijo nunca tuvo la ciudadanía belga, o que la perdió a los 28 años conforme al Artículo 22 antes de que usted naciera, no le transmite nada a usted, y la guía no identifica ninguna vía directa por abuelo."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con extractos del registro civil belga que acrediten la nacionalidad y el lugar de nacimiento del progenitor, y con su propio certificado de nacimiento legalizado o apostillado y traducido al francés, el neerlandés o el alemán?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los expedientes del Artículo 8 se basan en extractos del registro civil belga que acreditan la nacionalidad y el lugar de nacimiento del progenitor, el certificado de nacimiento extranjero completo del hijo, legalizado o apostillado y traducido al francés, el neerlandés o el alemán, y, en los casos de conservación, un pasaporte o una eID emitidos entre los 18 y los 28 años, una declaración consular de conservación, o pruebas municipales y laborales."
            }
          ]
        }
      ]
    },
    {
      "id": "bolivia",
      "name": "Bolivia",
      "guide": "../bolivia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad por nacimiento a través de un progenitor boliviano (Artículo 141)",
          "source": "Guía de Bolivia, «Ciudadanía por descendencia (Nacionalidad por Nacimiento)»",
          "summary": "Nacionalidad boliviana por nacimiento conforme al Artículo 141 de la Constitución de 2009 para toda persona nacida en el extranjero de madre o padre boliviano: sin límite generacional y sin plazo de edad en el texto constitucional, pero la transmisión corre secuencialmente a través de cada progenitor, y los solicitantes mayores de 12 años se registran mediante la verificación administrativa del SERECI y no por inscripción consular directa.",
          "openWhy": "El Artículo 141(I) de la Constitución boliviana de 2009 convierte en boliviano por nacimiento (nacionalidad por nacimiento) a toda persona nacida fuera del territorio boliviano de al menos una madre boliviana o un padre boliviano, sin límite generacional y sin plazo de edad, y el Artículo 143(I) protege la doble y múltiple ciudadanía. Como la nacionalidad fluye de un progenitor, las solicitudes de varias generaciones siguen una cadena secuencial: el nacimiento y la nacionalidad bolivianos del progenitor intermedio deben inscribirse formalmente en el SERECI antes de que ese progenitor transmita la condición documentada a la siguiente generación.",
          "questions": [
            {
              "id": "parent-bolivian",
              "text": "¿Al menos uno de sus progenitores era ciudadano boliviano?",
              "failIf": "no",
              "note": "El Artículo 141 vincula la nacionalidad por nacimiento a una madre o un padre boliviano, no directamente a un abuelo. Sin un progenitor boliviano, la guía no identifica ninguna vía por descendencia; los ciudadanos extranjeros sin filiación boliviana se rigen, en cambio, por las reglas de naturalización por residencia del Artículo 142."
            },
            {
              "id": "chain-registered",
              "text": "Si su vínculo boliviano pasa por un abuelo o un antepasado anterior, ¿el nacimiento y la nacionalidad bolivianos del progenitor intermedio se han inscrito formalmente en el SERECI?",
              "showIf": {
                "q": "parent-bolivian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los nietos nacidos en el extranjero no pueden saltar directamente desde los registros de un abuelo boliviano; el nacimiento y la nacionalidad bolivianos del progenitor intermedio deben inscribirse formalmente primero en el SERECI, antes de que ese progenitor transmita la condición documentada a la siguiente generación. Las familias que intentan registrar a un nieto usando solo los certificados de un abuelo se quedan bloqueadas hasta que se completa ese paso."
            },
            {
              "id": "age-track",
              "text": "¿Tiene usted (o el niño que se está registrando) 12 años o menos, de modo que se aplique la inscripción consular directa del nacimiento?",
              "showIf": {
                "q": "parent-bolivian",
                "is": "yes"
              },
              "note": "Aunque el Artículo 141 no contiene ningún límite de edad, la práctica consular restringe la inscripción consular directa del nacimiento a los niños de hasta 12 años, con la presencia del niño, del progenitor o los progenitores bolivianos y de dos testigos adultos que no sean familiares. Los solicitantes de 12 a 18 años y los adultos de 18 años o más completan, en cambio, una verificación administrativa más estricta del SERECI que confirma la filiación y verifica que no exista ya una partida de nacimiento boliviana previa: una solicitud de un adulto sigue siendo posible, pero por la vía de verificación, no por el registro consular en el mismo día."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con un certificado de nacimiento original o legalizado del registro civil extranjero, apostillado o legalizado con una traducción oficial al español cuando se haya emitido en otro idioma, más la prueba de la nacionalidad de su progenitor boliviano (una cédula de identidad boliviana, un pasaporte boliviano válido o un certificado de nacimiento del SERECI)?",
              "dependsIf": "no",
              "note": "La prueba central se compone del certificado de nacimiento del solicitante del registro civil extranjero, apostillado o legalizado y acompañado de una traducción oficial al español siempre que se haya emitido en otro idioma, la prueba de la nacionalidad del progenitor boliviano, como una cédula de identidad, un pasaporte boliviano válido o un certificado de nacimiento del SERECI, junto con el certificado de nacido vivo del hospital (certificado de nacido vivo) y el certificado de matrimonio de los progenitores cuando corresponda. Los registros en formato breve, sin traducir o sin apostillar detienen la recepción consular."
            }
          ]
        }
      ]
    },
    {
      "id": "bosnia",
      "name": "Bosnia y Herzegovina",
      "guide": "bosnia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por origen (Artículo 6)",
          "source": "Guía de Bosnia y Herzegovina, «Ciudadanía por origen y registro de la diáspora»",
          "summary": "Ciudadanía por origen conforme al Artículo 6 de la Ley de Ciudadanía de Bosnia y Herzegovina para hijos de ciudadanos de Bosnia y Herzegovina nacidos en el extranjero: automática cuando ambos progenitores eran ciudadanos de Bosnia y Herzegovina, pero un hijo nacido en el extranjero de un solo progenitor ciudadano de Bosnia y Herzegovina debe registrarse antes de cumplir 23 años.",
          "openWhy": "Conforme al Artículo 6 de la Ley de Ciudadanía de Bosnia y Herzegovina, un hijo nacido de dos progenitores ciudadanos de Bosnia y Herzegovina adquiere la ciudadanía de Bosnia y Herzegovina por descendencia sin importar el lugar de nacimiento, sin ningún límite de edad para la inscripción posterior en el registro de ciudadanos; un hijo nacido en Bosnia y Herzegovina con al menos un progenitor ciudadano de Bosnia y Herzegovina, o nacido en el extranjero de un progenitor ciudadano de Bosnia y Herzegovina que de otro modo sería apátrida, adquiere igualmente la ciudadanía por origen. Un hijo nacido en el extranjero de un solo progenitor ciudadano de Bosnia y Herzegovina que tenga otra nacionalidad la adquiere solo si el registro se presenta antes de los 23 años.",
          "questions": [
            {
              "id": "parent-bih",
              "text": "¿Al menos uno de sus progenitores era ciudadano de Bosnia y Herzegovina cuando usted nació?",
              "failIf": "no",
              "note": "El origen del Artículo 6 depende de la ciudadanía de Bosnia y Herzegovina de un progenitor en el momento del nacimiento. Más allá del origen parental de primera generación, Bosnia y Herzegovina no mantiene un régimen ilimitado de ciudadanía para la diáspora de varias generaciones sin el registro parental intermedio; sin un progenitor de Bosnia y Herzegovina, la guía no identifica ninguna vía por descendencia."
            },
            {
              "id": "both-parents-or-born-in-bih",
              "text": "¿Ambos progenitores eran ciudadanos de Bosnia y Herzegovina cuando usted nació, o usted nació en Bosnia y Herzegovina?",
              "showIf": {
                "q": "parent-bih",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "Un hijo nacido de dos progenitores ciudadanos de Bosnia y Herzegovina adquiere la ciudadanía de Bosnia y Herzegovina por descendencia sin importar si el nacimiento ocurrió dentro de Bosnia y Herzegovina o en el extranjero, y la inscripción posterior en el registro de ciudadanos no está bloqueada por el límite de los 23 años. Un hijo nacido dentro de Bosnia y Herzegovina con al menos un progenitor ciudadano de Bosnia y Herzegovina adquiere igualmente la ciudadanía por origen."
            },
            {
              "id": "age-23-registration",
              "text": "Usted nació en el extranjero de un solo progenitor ciudadano de Bosnia y Herzegovina: ¿se ha presentado una solicitud para registrar su ciudadanía ante la autoridad nacional competente o una misión diplomático-consular antes de su 23.º cumpleaños, o aún tiene menos de 23 años y puede presentarla antes de esa fecha?",
              "showIf": {
                "q": "both-parents-or-born-in-bih",
                "is": "no"
              },
              "failIf": "no",
              "note": "Conforme al Artículo 6(1)(d), un hijo nacido en el extranjero de un solo progenitor ciudadano de Bosnia y Herzegovina que tenga otra nacionalidad al nacer adquiere la ciudadanía de Bosnia y Herzegovina por descendencia solo si se presenta una solicitud de registro de la ciudadanía antes de que el solicitante cumpla 23 años. No solicitarla antes de cumplir 23 años cierra esa vía estatutaria de descendencia por un solo progenitor de forma permanente. (Un hijo que de otro modo sería apátrida recibe un trato diferente conforme al Artículo 6.)"
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con extractos civiles municipales que confirmen la ciudadanía registrada y el registro de entidad de su progenitor de Bosnia y Herzegovina (Federación de Bosnia y Herzegovina, Republika Srpska o Distrito de Brčko), un certificado de nacimiento extranjero apostillado y traducciones certificadas a un idioma oficial de Bosnia y Herzegovina?",
              "dependsIf": "no",
              "note": "Como la ciudadanía estatal de Bosnia y Herzegovina opera junto a la ciudadanía de entidad, los expedientes de descendencia dependen de extractos civiles municipales que confirmen la ciudadanía registrada y el registro de entidad del progenitor de Bosnia y Herzegovina, certificados de nacimiento extranjeros apostillados del hijo, registros de matrimonio cuando sean pertinentes, traducciones certificadas a un idioma oficial de Bosnia y Herzegovina y registros de identidad válidos. Los matrimonios parentales no registrados, las discrepancias de nombres o las lagunas de la época del conflicto en los libros municipales detienen las solicitudes hasta que los registros civiles nacionales subyacentes se verifican o se restablecen."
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
          "name": "Naturalización por matrimonio o unión estable",
          "source": "Guía de Brasil, «Naturalización por matrimonio o unión estable»",
          "summary": "Naturalización ordinaria reducida de cuatro años a un año de residencia por plazo indefinido en Brasil para cónyuges y parejas en unión estable de ciudadanos brasileños.",
          "openWhy": "Conforme a la Ley n.º 13.445/2017, un solicitante legalmente casado con un ciudadano brasileño, o que viva en una unión estable reconocida (união estável) con él, sin que la pareja esté separada judicialmente ni de hecho en el momento en que se concede la nacionalidad, necesita solo un año de residencia por plazo indefinido en Brasil en lugar de los cuatro ordinarios, contado desde la fecha en que los registros de la Policía Federal reflejen la condición de residencia por plazo indefinido (residência por prazo indeterminado), documentada a través de la Tarjeta Nacional de Registro Migratorio (CRNM). El solicitante también debe tener plena capacidad civil, antecedentes penales limpios y la capacidad de comunicarse en portugués; los ciudadanos de naciones de habla portuguesa están exentos del examen de idioma y también reúnen los requisitos para la reducción a un año.",
          "questions": [
            {
              "id": "indefinite-residence",
              "text": "¿Ha tenido residencia por plazo indefinido en Brasil durante al menos un año, según consta en los registros de la Policía Federal y en su Tarjeta Nacional de Registro Migratorio (CRNM)?",
              "failIf": "no",
              "note": "El cómputo conyugal de un año corre estrictamente desde la fecha en que los registros de la Policía Federal reflejan la condición de residencia por plazo indefinido (residência por prazo indeterminado), documentada a través de la CRNM. El tiempo en Brasil con una condición temporal no lo inicia, y el matrimonio por sí solo, sin ese año de residencia, no abre nada."
            },
            {
              "id": "union-standing",
              "text": "¿Está usted legalmente casado con un ciudadano brasileño, o vive en una unión estable reconocida (união estável) con él, y no está separado ni judicialmente ni de hecho?",
              "failIf": "no",
              "note": "La reducción se aplica cuando el solicitante extranjero está legalmente casado con un ciudadano brasileño o vive en una unión estable reconocida (uniao estavel) con él, y la pareja no está separada ni judicialmente ni de hecho en el momento en que se concede la nacionalidad."
            },
            {
              "id": "portuguese",
              "text": "¿Puede comunicarse en portugués, acreditado mediante una credencial aceptada, como el examen Celpe-Bras o un certificado de un curso de educación superior brasileño acreditado, o es usted ciudadano de una nación de habla portuguesa?",
              "dependsIf": "no",
              "note": "Más allá del año de residencia, el solicitante debe acreditar la capacidad de comunicarse en portugués mediante una credencial aceptada, como el examen Celpe-Bras o un certificado de un curso de educación superior brasileño acreditado. Los ciudadanos de naciones de habla portuguesa están exentos del examen de idioma."
            },
            {
              "id": "criminal-record",
              "text": "¿Puede presentar certificados de antecedentes penales limpios de Brasil y de su país de origen?",
              "dependsIf": "no",
              "note": "Los registros de la naturalización conyugal se centran en la tarjeta CRNM que verifica la residencia indefinida, un certificado de matrimonio brasileño actualizado o una escritura pública de unión estable, certificados de antecedentes penales brasileños y extranjeros debidamente legalizados o apostillados y traducidos juradamente al portugués, la prueba del dominio del portugués y los registros locales de residencia."
            }
          ]
        }
      ]
    },
    {
      "id": "bulgaria",
      "name": "Bulgaria",
      "guide": "bulgaria.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia y origen búlgaro (Artículo 15)",
          "source": "Guía de Bulgaria, «Ciudadanía por descendencia y origen búlgaro»",
          "summary": "Naturalización facilitada conforme al Artículo 15 de la Ley de Ciudadanía Búlgara para personas de origen étnico búlgaro, personas cuyo progenitor es o fue ciudadano búlgaro, y personas adoptadas plenamente por un ciudadano búlgaro, con el parentesco directo en línea ascendente limitado al tercer grado y el origen verificado por el Ministerio de Justicia desde la reforma de 2021.",
          "openWhy": "El Artículo 15 de la Ley de Ciudadanía Búlgara establece una vía de naturalización facilitada para personas de origen étnico búlgaro, personas cuyo progenitor es ciudadano búlgaro o falleció siendo ciudadano búlgaro, y personas adoptadas por un ciudadano búlgaro en adopción plena. Los solicitantes del Artículo 15 no necesitan cinco años de residencia permanente en Bulgaria, ni prueba de ingresos o empleo en Bulgaria, ni un certificado formal de examen de idioma, y están expresamente exentos de renunciar a su nacionalidad extranjera existente. Desde las enmiendas de marzo de 2021 (Gaceta Estatal n.º 21/2021), el origen lo verifica directamente el Ministerio de Justicia en un procedimiento de una sola etapa: se abolió la etapa anterior del Certificado de Origen Búlgaro de la SABA.",
          "questions": [
            {
              "id": "qualifying-link",
              "text": "¿Pertenece usted a uno de los grupos del Artículo 15: una persona de origen étnico búlgaro, una persona cuyo progenitor es o fue ciudadano búlgaro, o una persona adoptada plenamente por un ciudadano búlgaro?",
              "failIf": "no",
              "note": "El Artículo 15 cubre tres grupos definidos: personas de origen étnico búlgaro, personas cuyo progenitor es ciudadano búlgaro o falleció siendo ciudadano búlgaro, y personas adoptadas por un ciudadano búlgaro en adopción plena. Un hijo de un ciudadano búlgaro también adquiere la ciudadanía búlgara directamente por origen al nacer. Fuera de estos grupos, la guía identifica solo la vía de naturalización por residencia del Artículo 12."
            },
            {
              "id": "within-third-degree",
              "text": "Para una solicitud por origen étnico, ¿el antepasado búlgaro está en su línea directa ascendente dentro del tercer grado: un progenitor, un abuelo o un bisabuelo?",
              "showIf": {
                "q": "qualifying-link",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Conforme al Artículo 15(2) enmendado, los solicitantes por origen étnico deben acreditar un parentesco directo en línea ascendente hasta el tercer grado, inclusive (un progenitor, un abuelo o un bisabuelo), con al menos un antepasado de origen búlgaro. Los parientes colaterales, como tías, tíos o primos, no reúnen los requisitos, ni tampoco los descendientes de cuarta generación."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con certificados oficiales de nacimiento, matrimonio y defunción del registro civil que conecten cada generación hasta el tercer grado, más documentos oficiales municipales, civiles, de archivo o históricos que verifiquen la ciudadanía búlgara o el origen étnico búlgaro del antepasado?",
              "dependsIf": "no",
              "note": "Conforme al Artículo 15(2) enmendado, las tradiciones familiares o las declaraciones de ascendencia búlgara sin respaldo no tienen ningún peso: el Ministerio de Justicia exige registros oficiales públicos, municipales, eclesiásticos o históricos que establezcan que un ascendiente directo tenía la ciudadanía búlgara o un origen búlgaro registrado. Los expedientes también incluyen certificados de antecedentes penales limpios, certificación médica, datos autobiográficos y traducciones certificadas al búlgaro, y los procedimientos del Ministerio de Justicia y consulares implican una entrevista administrativa realizada en búlgaro."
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
          "name": "Ciudadanía por descendencia (Bill C-3)",
          "source": "Guía de Canadá, «Ciudadanía por descendencia y Formulario CIT 0001»",
          "summary": "Prueba de ciudadanía canadiense para descendientes nacidos o adoptados en el extranjero, en virtud de la Citizenship Act en su versión modificada por el Bill C-3 el 15 de diciembre de 2025.",
          "openWhy": "Desde que el Bill C-3 entró en vigor el 15 de diciembre de 2025, los descendientes nacidos o adoptados en el extranjero antes de esa fecha tienen la ciudadanía canadiense automáticamente, sin límite generacional, sin prueba de presencia física y sin plazo de presentación. Solicitan la prueba con el Formulario CIT 0001 con una tasa gubernamental de CA$75 por persona, y Canadá no impone ninguna restricción a la nacionalidad dual o múltiple.",
          "questions": [
            {
              "id": "canadian-ancestor",
              "text": "¿Tiene usted un padre, una madre, un abuelo o un antepasado directo más lejano que era ciudadano canadiense (nacido o naturalizado en Canadá)?",
              "failIf": "no",
              "note": "Las reclamaciones por descendencia se remontan a un antepasado nacido o naturalizado en Canadá en la línea directa; sin uno, no hay línea que el Bill C-3 pueda reconocer."
            },
            {
              "id": "born-before-cutoff",
              "text": "¿Nació usted o fue adoptado fuera de Canadá antes del 15 de diciembre de 2025?",
              "openIf": "yes",
              "note": "Toda persona nacida o adoptada fuera de Canadá antes del 15 de diciembre de 2025 que habría tenido la ciudadanía de no ser por el antiguo límite de primera generación se convirtió en ciudadana canadiense automáticamente cuando el Bill C-3 entró en vigor: sin límite generacional, sin prueba de presencia y sin plazo de presentación."
            },
            {
              "id": "parent-born-in-canada",
              "text": "¿Su padre o su madre canadiense nació en Canadá, en lugar de haber nacido o sido adoptado también en el extranjero?",
              "showIf": {
                "q": "born-before-cutoff",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Un niño nacido en el extranjero de un padre o una madre nacido en Canadá es ciudadano de primera generación al nacer. La prueba de vínculo sustancial se aplica solo a partir de la segunda generación nacida en el extranjero, y solo a los nacimientos o adopciones ocurridos el 15 de diciembre de 2025 o después."
            },
            {
              "id": "presence-test",
              "text": "¿Puede su padre o su madre documentar al menos 1,095 días acumulados de presencia física en Canadá antes de su nacimiento o adopción, o estaba prestando servicio en el extranjero en el servicio de la Corona del gobierno o de las Fuerzas Armadas de Canadá en ese momento?",
              "showIf": {
                "q": "parent-born-in-canada",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para los nacimientos o adopciones de segunda generación o posteriores ocurridos el 15 de diciembre de 2025 o después, el padre o la madre transmisor que también nació o fue adoptado fuera de Canadá debe documentar al menos 1,095 días acumulados de presencia física en Canadá antes del nacimiento o la adopción del niño. Los padres canadienses que prestan servicio en el extranjero en el servicio de la Corona del gobierno o de las Fuerzas Armadas están exentos."
            },
            {
              "id": "records",
              "text": "¿Puede usted obtener registros civiles de formato largo emitidos directamente por las oficinas originales del registro civil o los archivos gubernamentales, en lugar de impresiones de sitios web de genealogía?",
              "dependsIf": "no",
              "note": "IRCC exige registros civiles de nacimiento, matrimonio y cambio de nombre en formato largo, emitidos directamente por la autoridad emisora original. Las impresiones de genealogía comercial carecen de procedencia oficial, y los linajes más allá de los abuelos requieren presentación en papel con anexos de linaje estructurados porque el Formulario CIT 0001 solo cubre hasta los abuelos."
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
          "name": "Nacionalidad por descendencia (Artículo 10 N.º 2)",
          "source": "Guía de Chile, «Ciudadanía por descendencia para hijos y nietos»",
          "summary": "Nacionalidad chilena en virtud del Artículo 10 N.º 2 de la Constitución para personas nacidas en el extranjero cuyo padre, madre o abuelo adquirió la nacionalidad chilena por nacimiento en Chile, por Carta de Nacionalización o por gracia especial: documentada mediante inscripción consular de nacimiento, con registro secuencial cuando el vínculo es un abuelo.",
          "openWhy": "En virtud del Artículo 10 N.º 2 de la Constitución de Chile, las personas nacidas fuera de Chile de madre o padre chileno tienen la nacionalidad chilena siempre que al menos un ascendiente directo en primer o segundo grado (un padre, una madre o un abuelo) haya adquirido la nacionalidad chilena por nacimiento dentro del territorio chileno, por Carta de Nacionalización o por gracia especial. La norma cubre a hijos y nietos de chilenos nacidos o naturalizados en Chile, documentados mediante la inscripción consular de nacimiento (Inscripción Consular de Nacimiento) en un consulado chileno en el extranjero o directamente ante el Registro Civil dentro de Chile, sin fecha límite de los 18 años para la inscripción en sí.",
          "questions": [
            {
              "id": "qualifying-ascendant",
              "text": "¿Tiene usted un padre, una madre o un abuelo que adquirió la nacionalidad chilena por nacimiento en Chile, por Carta de Nacionalización o por gracia legislativa especial?",
              "failIf": "no",
              "note": "El Artículo 10 N.º 2 vincula expresamente la descendencia a un ascendiente directo en primer o segundo grado (padre, madre o abuelo) que se hizo chileno por nacimiento en territorio chileno, carta de naturalización o gracia especial. Los bisnietos cuyos padres y abuelos nacieron todos en el extranjero quedan fuera de la cláusula constitucional de descendencia y deben utilizar en su lugar las vías de residencia."
            },
            {
              "id": "chain-registered",
              "text": "Si su vínculo calificador es un abuelo, ¿el nacimiento del padre o la madre intermedio ha sido inscrito en los registros civiles chilenos? (Responda Sí si su vínculo calificador es un padre o una madre.)",
              "showIf": {
                "q": "qualifying-ascendant",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Cuando el vínculo territorial calificador de un solicitante es un abuelo y no un padre o una madre, la cadena no puede saltarse una generación: el padre o la madre intermedio debe inscribir primero su propio nacimiento en los registros civiles chilenos antes de que se tramite la inscripción del nieto. Una reclamación de un nieto presentada mientras el padre o la madre intermedio sigue sin registrarse se detiene hasta que primero se establezca la inscripción del padre o la madre."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con registros chilenos certificados de nacimiento o naturalización del padre, la madre o el abuelo calificador, certificados de nacimiento extranjeros apostillados de cada generación hasta usted, y traducciones certificadas al español cuando corresponda?",
              "dependsIf": "no",
              "note": "Las inscripciones consulares y del registro civil dependen de registros chilenos certificados de nacimiento o naturalización del padre, la madre o el abuelo calificador, certificados de nacimiento extranjeros apostillados de cada generación hasta el solicitante, traducciones certificadas al español cuando corresponda, y documentos de identificación válidos de los declarantes y solicitantes."
            }
          ]
        }
      ]
    },
    {
      "id": "colombia",
      "name": "Colombia",
      "guide": "../colombia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad por nacimiento en el extranjero (Artículo 96)",
          "source": "Guía de Colombia, «Nacionalidad colombiana por nacimiento en el extranjero (Artículo 96)»",
          "summary": "Nacionalidad colombiana por nacimiento en virtud del Artículo 96 de la Constitución para hijos nacidos en el extranjero de madre o padre colombiano, documentada mediante el registro del nacimiento en un consulado colombiano o el establecimiento de domicilio en Colombia.",
          "openWhy": "El Artículo 96 de la Constitución Política de Colombia establece que los hijos nacidos fuera de Colombia de padre o madre colombiano adquieren la nacionalidad colombiana por nacimiento cuando posteriormente establecen domicilio dentro del territorio colombiano o registran su nacimiento en una oficina consular colombiana. El registro civil de nacimiento consular (Registro Civil de Nacimiento) formaliza la ciudadanía directamente sin tasa consular, tanto para menores como para adultos que se presentan en persona, y el Artículo 96 protege la doble nacionalidad: adquirir otra nacionalidad nunca causa la pérdida de la condición de colombiano.",
          "questions": [
            {
              "id": "parent-colombian",
              "text": "¿Al menos uno de sus padres era ciudadano colombiano?",
              "failIf": "no",
              "note": "El Artículo 96 vincula la condición por nacimiento en el extranjero directamente a un padre o una madre colombiano. Tener solo un abuelo nacido en Colombia no abre la vía de registro a menos que el padre o la madre intermedio tenga primero la ciudadanía colombiana documentada, y sin un padre o una madre colombiano la guía no identifica ninguna vía de descendencia."
            },
            {
              "id": "chain-documented",
              "text": "Si su conexión colombiana pasa por un abuelo, ¿el padre o la madre intermedio ya tiene la ciudadanía colombiana documentada (acreditada por una cédula de ciudadanía colombiana original)? (Responda Sí si su padre o su madre es directamente el ciudadano colombiano.)",
              "showIf": {
                "q": "parent-colombian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Cuando un abuelo nació en Colombia y el padre o la madre intermedio nacido en el extranjero nunca documentó la ciudadanía colombiana, ese padre o madre debe primero registrarse y obtener la documentación colombiana antes de transmitir la condición a la siguiente generación: un nieto no puede saltarse a un padre o una madre indocumentado."
            },
            {
              "id": "records",
              "text": "¿Puede usted completar el paso de registro (registrar su nacimiento en un consulado colombiano o establecer domicilio en Colombia) con su certificado civil de nacimiento extranjero apostillado o legalizado (con traducción oficial al español si fue emitido en otro idioma) y la cédula de ciudadanía original de su padre o madre colombiano?",
              "dependsIf": "no",
              "note": "Sin uno de los dos actos jurídicos (el registro consular o el domicilio en Colombia), el nacimiento en el extranjero de padre o madre colombiano no produce la nacionalidad colombiana documentada: omitir el registro deja al solicitante sin registro civil colombiano, cédula ni pasaporte. Los expedientes de registro dependen del certificado civil de nacimiento extranjero del solicitante, apostillado o legalizado, con traducción oficial al español si fue emitido en otro idioma, la cédula de ciudadanía original del padre o la madre colombiano (y un pasaporte extranjero válido para cualquier padre o madre no colombiano), documentos de identidad válidos para los registrantes adultos, y el grupo sanguíneo y factor Rh verificados del registrante."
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
          "name": "Registro por nacimiento antes de los 25 años (Artículo 13(2))",
          "source": "Guía de Costa Rica, «Ciudadanía por descendencia y la fecha límite constitucional de los 25 años»",
          "summary": "Ciudadanía costarricense por nacimiento en virtud del Artículo 13(2) de la Constitución para hijos nacidos en el extranjero de un padre o una madre costarricense por nacimiento: se conserva solo si el nacimiento se registra ante el TSE o un consulado costarricense antes de que el hijo cumpla 25 años.",
          "openWhy": "En virtud del Artículo 13(2) de la Constitución Política de Costa Rica, un hijo nacido fuera de Costa Rica de padre o madre costarricense por nacimiento tiene la ciudadanía costarricense por nacimiento únicamente si se registra oficialmente antes de los 25 años: por el padre o la madre costarricense mientras el hijo es menor, o personalmente por el hijo adulto mediante la Opción de Nacionalidad a través del Registro Civil y la Sección de Opciones y Naturalizaciones del TSE o un consulado costarricense antes de cumplir los 25 años. Costa Rica permite la ciudadanía dual y múltiple en su totalidad; en virtud de los Artículos 16 y 17, la nacionalidad costarricense es irrenunciable y sobrevive a la naturalización extranjera.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "¿Al menos uno de sus padres era costarricense por nacimiento?",
              "failIf": "no",
              "note": "El registro por nacimiento del Artículo 13(2) pasa por un padre o una madre costarricense por nacimiento. Sin uno, la guía no identifica ninguna vía de descendencia; la vía restante es la naturalización por residencia en virtud del Artículo 14."
            },
            {
              "id": "registered-before-25",
              "text": "¿Su nacimiento fue registrado a través del Tribunal Supremo de Elecciones (TSE) o un consulado costarricense antes de que usted cumpliera 25 años, o todavía tiene menos de 25 años y puede completar el registro antes de cumplirlos?",
              "failIf": "no",
              "note": "El límite de los 25 años es absoluto: cumplir 25 años sin completar el registro cierra permanentemente la vía por nacimiento. Las personas no registradas de 25 años o más no tienen ninguna opción retroactiva de descendencia y deben en su lugar trasladarse y buscar la naturalización por residencia en virtud del Artículo 14, que requiere cinco años de residencia oficial para centroamericanos, iberoamericanos y españoles por nacimiento, o siete años para ciudadanos estadounidenses y de otras nacionalidades."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con prueba oficial de la nacionalidad costarricense por nacimiento de su padre o madre y su propio certificado de nacimiento extranjero apostillado y traducido oficialmente?",
              "dependsIf": "no",
              "note": "Las presentaciones oportunas antes de los 25 años se basan en la prueba oficial de la nacionalidad costarricense por nacimiento del padre o la madre, el certificado de nacimiento extranjero apostillado y traducido oficialmente del solicitante, identificación vigente, y los documentos formales de registro presentados ante el TSE o una oficina consular."
            }
          ]
        }
      ]
    },
    {
      "id": "croatia",
      "name": "Croacia",
      "guide": "croatia.html",
      "routes": [
        {
          "id": "article-11",
          "name": "Descendientes de emigrantes (Artículo 11)",
          "source": "Guía de Croacia, «Descendencia: emigrantes del Artículo 11 y croatas étnicos del Artículo 16»",
          "summary": "Naturalización para emigrantes que abandonaron el territorio croata permanentemente antes del 8 de octubre de 1991, y sus descendientes directos en línea recta.",
          "openWhy": "El Artículo 11 permite que un emigrante que abandonó permanentemente el territorio de la actual República de Croacia antes del 8 de octubre de 1991, y los descendientes directos en línea recta de ese emigrante, se naturalicen sin límite generacional fijo desde el 1 de enero de 2020, sin residencia en Croacia, sin examen de idioma o cultura croata, y sin renuncia a la ciudadanía existente.",
          "questions": [
            {
              "id": "emigrant",
              "text": "¿Su antepasado abandonó permanentemente el territorio de la actual República de Croacia antes del 8 de octubre de 1991, con la intención de establecerse permanentemente en el extranjero?",
              "failIf": "no",
              "note": "El Artículo 11 depende de la definición legal de emigrante: salida permanente del territorio de la actual República de Croacia antes del 8 de octubre de 1991. Un antepasado que se fue después, que partió desde fuera de las fronteras de la Croacia moderna, o que se trasladó solo a otra república dentro de la antigua Yugoslavia no la cumple. Los croatas étnicos sin un antepasado emigrante de ese tipo se evalúan en virtud del Artículo 16, que depende de la etnia croata declarada en los registros históricos."
            },
            {
              "id": "lineal-descendant",
              "text": "¿Es usted descendiente directo en línea recta de ese emigrante: hijo, nieto, bisnieto o más allá en línea directa?",
              "failIf": "no",
              "note": "El Artículo 11 cubre al emigrante y a sus descendientes directos en línea recta. Los cónyuges de los solicitantes que califican bajo el Artículo 11 tienen su propia elegibilidad derivada en virtud del Artículo 11, que la guía explica."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar cada generación con certificados apostillados de nacimiento, matrimonio y defunción, además de registros que confirmen la emigración permanente antes del 8 de octubre de 1991?",
              "dependsIf": "no",
              "note": "La prueba del Artículo 11 depende de certificados civiles apostillados que conecten cada generación, registros de archivo o de pasajeros que confirmen la emigración permanente desde territorio croata antes del 8 de octubre de 1991, certificados de antecedentes penales limpios, y una narración biográfica."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Ciudadanía por matrimonio (Artículo 10)",
          "source": "Guía de Croacia, «Ciudadanía por matrimonio»",
          "summary": "Naturalización conyugal en virtud del Artículo 10 para un cónyuge extranjero que tiene residencia permanente aprobada en Croacia y vive en el país.",
          "openWhy": "En virtud del Artículo 10 de la Ley de Ciudadanía Croata, un cónyuge extranjero que ha obtenido la residencia permanente aprobada en la República de Croacia y vive físicamente en el país califica para la naturalización con un alivio significativo respecto de la naturalización ordinaria: exención del requisito de ocho años de residencia continua, exención de renunciar a la nacionalidad extranjera, y exención del examen de idioma y cultura croata, aunque sigue sujeto a los controles de situación legal limpia y de orden constitucional.",
          "questions": [
            {
              "id": "permanent-residence",
              "text": "¿Ha obtenido usted la residencia permanente aprobada en Croacia, y vive físicamente en Croacia?",
              "failIf": "no",
              "note": "El matrimonio con un ciudadano croata no concede la ciudadanía automáticamente y no permite la naturalización desde fuera de Croacia. Un cónyuge extranjero califica en virtud del Artículo 10 solo después de obtener la residencia permanente aprobada en la República de Croacia y vivir físicamente en el país."
            },
            {
              "id": "marriage-registered",
              "text": "¿Su matrimonio está registrado oficialmente en Croacia, y puede usted documentar la ciudadanía croata de su cónyuge?",
              "dependsIf": "no",
              "note": "Los registros clave para una presentación bajo el Artículo 10 incluyen el certificado oficial de matrimonio registrado en Croacia, prueba de la ciudadanía croata del cónyuge, aprobación de la residencia permanente y registro de domicilio local dentro de Croacia, certificados de antecedentes penales, y documentos de identidad."
            },
            {
              "id": "legal-standing",
              "text": "¿Puede usted superar los controles de situación legal limpia y de orden constitucional que el Artículo 10 sigue aplicando?",
              "dependsIf": "no",
              "note": "El Artículo 10 exime al cónyuge del requisito de ocho años de residencia, de renunciar a la nacionalidad extranjera, y del examen de idioma y cultura croata, aunque sigue sujeto a los controles de situación legal limpia y de orden constitucional."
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
          "name": "Ciudadanía por descendencia y registro",
          "source": "Guía de Chipre, «Ciudadanía por descendencia y registro consular»",
          "summary": "Registro como ciudadano de la República de Chipre en virtud de la Ley de Registro Civil para personas nacidas de un padre o una madre ciudadano chipriota y adultos de origen chipriota descendientes de antepasados chipriotas calificadores: sin inversión y sin años de residencia en la isla.",
          "openWhy": "En virtud de la Ley de Registro Civil administrada por el Departamento de Registro Civil del Ministerio del Interior, las personas nacidas de un padre o una madre ciudadano chipriota y los adultos de origen chipriota descendientes de antepasados chipriotas calificadores pueden registrarse como ciudadanos de la República de Chipre sin invertir capital ni completar años de residencia en la isla, y Chipre permite la doble ciudadanía. Las categorías de registro difieren según la edad, el lugar de nacimiento y la fecha histórica de nacimiento del solicitante, y según cómo el padre o la madre chipriota tenía o adquirió la ciudadanía, por lo que cada categoría aplica su propia prueba legal. Chipre no tiene ningún programa de ciudadanía por inversión: el Cyprus Investment Programme cerró permanentemente el 1 de noviembre de 2020, y la vía de inversión del Regulation 6(2) confiere solo residencia permanente.",
          "questions": [
            {
              "id": "cypriot-parent-or-ancestor",
              "text": "¿Nació usted de un padre o una madre ciudadano chipriota, o desciende usted de un antepasado chipriota calificador?",
              "failIf": "no",
              "note": "El registro por descendencia en virtud de la Ley de Registro Civil es para personas nacidas de un padre o una madre ciudadano chipriota y adultos de origen chipriota descendientes de antepasados chipriotas calificadores. Sin un padre, una madre o un antepasado de ese tipo, la guía no identifica ninguna vía de descendencia, y no existe ninguna vía de inversión a la ciudadanía, ya que el Cyprus Investment Programme fue abolido permanentemente el 1 de noviembre de 2020."
            },
            {
              "id": "ancestor-registry-entry",
              "text": "¿Puede confirmarse la inscripción exacta en el registro civil chipriota de su padre, su madre o su antepasado, incluida la forma en que tenía o adquirió la ciudadanía chipriota (por ejemplo, nacido en Chipre, por descendencia, o mediante la condición histórica de súbdito británico vinculada a Chipre)?",
              "dependsIf": "no",
              "note": "Como cada categoría de registro aplica su propia prueba legal, confirmar la inscripción exacta en el registro civil chipriota del padre, la madre o el antepasado es el primer paso. Identificar mal la categoría de registro es un error común: el registro depende de la edad y el lugar de nacimiento del solicitante, y de si el padre o la madre chipriota tenía la ciudadanía al nacer el solicitante o mediante una condición histórica anterior, y los extractos incompletos del registro civil chipriota o los matrimonios extranjeros no registrados impiden que el Departamento de Registro Civil valide el linaje."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con registros oficiales chipriotas de nacimiento y ciudadanía del padre, la madre o el antepasado calificador, certificados civiles extranjeros apostillados de nacimiento y matrimonio que tracen la filiación ininterrumpida, y traducciones certificadas cuando los registros no estén en inglés o griego?",
              "dependsIf": "no",
              "note": "Los expedientes de descendencia dependen de los registros oficiales chipriotas de nacimiento y ciudadanía del padre, la madre o el antepasado calificador, certificados civiles extranjeros apostillados de nacimiento y matrimonio que tracen la filiación ininterrumpida, copias de identidad de los padres, traducciones certificadas cuando aparecen registros que no están en inglés ni en griego, y documentos de identidad válidos."
            }
          ]
        }
      ]
    },
    {
      "id": "czechia",
      "name": "Chequia",
      "guide": "czechia.html",
      "routes": [
        {
          "id": "section-31",
          "name": "Ciudadanía por declaración (Sección 31(3))",
          "source": "Guía de Chequia, «Ciudadanía por declaración y descendencia ordinaria»",
          "summary": "Adquisición de la ciudadanía checa por declaración en virtud de la Sección 31(3) de la Ley N.º 186/2013 Coll. para hijos y nietos de antiguos ciudadanos checos o checoslovacos que perdieron la nacionalidad antes del 1 de enero de 2014: sin residencia en Chequia, sin examen de idioma checo y sin renuncia.",
          "openWhy": "Desde la modificación de septiembre de 2019 (Ley N.º 207/2019 Coll.), la Sección 31(3) de la Ley de Ciudadanía Checa permite que una persona declare la ciudadanía checa si al menos un padre, una madre o un abuelo tuvo la ciudadanía checa o checoslovaca y la perdió antes del 1 de enero de 2014. Las declaraciones en virtud de la Sección 31 no imponen ningún período previo de residencia en Chequia, ningún examen de idioma checo, y ninguna obligación de renunciar a la ciudadanía extranjera existente. Por separado, los niños nacidos de al menos un ciudadano checo adquieren la ciudadanía checa directamente al nacer en virtud de la Ley N.º 186/2013 Coll.",
          "questions": [
            {
              "id": "former-citizen-ancestor",
              "text": "¿Al menos uno de sus padres o abuelos tuvo la ciudadanía checa o checoslovaca y la perdió antes del 1 de enero de 2014?",
              "failIf": "no",
              "note": "La Sección 31(3) vincula la elegibilidad al antiguo ciudadano original anterior a 2014: el padre, la madre o el abuelo debe haber tenido la ciudadanía checa o checoslovaca y haberla perdido antes del 1 de enero de 2014. Los bisnietos siguen excluidos en virtud de la ley vigente y no pueden eludir el límite de dos generaciones haciendo que un padre o una madre vivo declare primero, porque la elegibilidad no se transmite en cascada entre generaciones adultas."
            },
            {
              "id": "disqualifiers",
              "text": "¿Se aplica alguna causa de exclusión de la Sección 31: el antepasado perdió la ciudadanía checoslovaca en virtud de los Decretos Beneš de 1945 o del tratado checoslovaco-soviético de 1946 relativo a la Ucrania Transcarpática; el antepasado se convirtió, o se habría convertido, en ciudadano de la República Socialista Eslovaca el 1 de enero de 1969; o usted tiene la ciudadanía eslovaca?",
              "failIf": "yes",
              "note": "La Sección 31 prohíbe expresamente las declaraciones cuando el antepasado perdió la ciudadanía checoslovaca en virtud de los Decretos Beneš de 1945 (que afectaban a personas de nacionalidad alemana o húngara) o del tratado de 1946, cuando el vínculo jurídico del antepasado pasó a la República Socialista Eslovaca el 1 de enero de 1969, o cuando el declarante tiene la ciudadanía eslovaca. Las familias con antepasados nacidos en la actual Eslovaquia deben examinar en su lugar la Ley de Ciudadanía separada de Eslovaquia."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con registros vitales checos o checoslovacos históricos y confirmaciones de archivo de ciudadanía y pérdida que establezcan cómo y cuándo el padre, la madre o el abuelo dejó de ser ciudadano antes del 1 de enero de 2014, además de certificados extranjeros apostillados de nacimiento y matrimonio que vinculen cada generación?",
              "dependsIf": "no",
              "note": "Probar el nacimiento en territorio checo no satisface por sí solo la Sección 31: las autoridades exigen prueba documental que establezca tanto que el padre, la madre o el abuelo tuvo la ciudadanía checa o checoslovaca como la fecha exacta y la base legal en la que esa ciudadanía se perdió antes del 1 de enero de 2014. Los expedientes de declaración dependen de registros vitales checos o checoslovacos históricos, confirmaciones de archivo de ciudadanía y pérdida, certificados extranjeros apostillados de nacimiento y matrimonio que vinculen cada generación, traducciones certificadas al checo, y registros de identidad válidos."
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
          "name": "Ciudadanía por descendencia y conservación a los 22 años (Secciones 1 y 8)",
          "source": "Guía de Dinamarca, «Descendencia: transmisión parental de la Sección 1 y criterios de conservación de la Sección 8»",
          "summary": "Ciudadanía danesa por descendencia en virtud de la Sección 1 de la Ley de Nacionalidad Danesa (Indfødsretsloven), que pasa automáticamente de un padre o una madre danés al nacer, sujeta a las normas anteriores al 1 de julio de 2014 para padres daneses solteros en el extranjero y a la pérdida automática a los 22 años en virtud de la Sección 8 para los dobles nacionales nacidos en el extranjero sin vínculos legales con Dinamarca u otro país nórdico.",
          "openWhy": "En virtud de la Sección 1 de Indfødsretsloven, todo niño nacido el 1 de julio de 2014 o después recibe la ciudadanía danesa al nacer si su padre, su madre o su comadre tiene la ciudadanía danesa, independientemente de si los padres están casados o de dónde tenga lugar el nacimiento, y Dinamarca permite la doble ciudadanía plena desde el 1 de septiembre de 2015. Los dobles nacionales nacidos en el extranjero conservan esa ciudadanía después de los 22 años solo si cumplen un criterio de la Sección 8 u obtienen la conservación del Ministerio de Inmigración e Integración antes de cumplir los 22 años.",
          "questions": [
            {
              "id": "parent-danish",
              "text": "¿Al menos uno de sus padres tenía la ciudadanía danesa cuando usted nació?",
              "failIf": "no",
              "note": "La Sección 1 transmite la ciudadanía danesa de un padre o una madre al nacer; no hay vía directa por abuelos. Los antiguos nacionales daneses que adquirieron voluntariamente otra ciudadanía antes del 1 de septiembre de 2015 generalmente perdieron la nacionalidad danesa en el momento de esa naturalización extranjera, por lo que un padre o una madre que perdió la condición danesa antes de su nacimiento no pudo transmitírsela."
            },
            {
              "id": "pre-2014-father-bar",
              "text": "¿Nació usted fuera de Dinamarca antes del 1 de julio de 2014 de un padre danés soltero y una madre extranjera?",
              "showIf": {
                "q": "parent-danish",
                "is": "yes"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "La transmisión automática sin distinción de género desde un padre danés soltero en el extranjero comenzó el 1 de julio de 2014. Un niño nacido fuera de Dinamarca antes de esa fecha de un padre danés soltero y una madre extranjera no adquirió la nacionalidad danesa automáticamente al nacer en virtud de las normas matrimoniales históricas: si alguna otra base se aplica a un caso así es un hecho que un despacho debe verificar frente a las normas vigentes en el momento del nacimiento."
            },
            {
              "id": "retention-22",
              "text": "¿Nació usted fuera de Dinamarca, y tiene también otra ciudadanía? En ese caso, ¿conservó usted la ciudadanía danesa después de los 22 años: antes de cumplir los 22 años, completó al menos tres meses de residencia continua en Dinamarca registrada en el CPR, acumuló al menos doce meses de visitas a Dinamarca, vivió al menos siete años en otro país nórdico (Noruega, Suecia, Finlandia o Islandia), u obtuvo una decisión de conservación del Ministerio de Inmigración e Integración (se recomienda presentar la solicitud entre los 20 y los 21 años)? Responda Sí si nació en Dinamarca, tiene solo la ciudadanía danesa, o todavía tiene menos de 22 años.",
              "showIf": {
                "q": "parent-danish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "En virtud de la Sección 8, a menos que perder la ciudadanía danesa dejara a la persona apátrida, la nacionalidad caduca automáticamente al cumplir los 22 años sin uno de los criterios legales: tres meses de residencia en Dinamarca registrada en el CPR, doce meses de visitas acumuladas, o siete años de residencia en otro país nórdico en virtud de la Sección 8 stk. 3: la residencia en un Estado de la UE no nórdico no cuenta como equivalencia legal. Sin embargo, la sentencia del Tribunal de Justicia de la Unión Europea del 5 de septiembre de 2023 en el asunto C-689/21 exige una evaluación individualizada de proporcionalidad conforme al derecho de la UE en los casos de los 22 años que califican, lo que permite que las denegaciones anteriores elegibles soliciten la reapertura: por lo tanto, si su caso puede reabrirse o evaluarse proporcionalmente es un hecho que un despacho debe verificar."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con extractos del CPR, un certificado de ciudadanía, o historial de pasaportes que pruebe la nacionalidad danesa de su padre o su madre en la fecha de su nacimiento, junto con su certificado de nacimiento completo (y, para las líneas paternas anteriores al 1 de julio de 2014, el certificado de matrimonio de sus padres)?",
              "dependsIf": "no",
              "note": "La confirmación por nacimiento requiere extractos del CPR, certificados de ciudadanía, o historial de pasaportes que pruebe la nacionalidad danesa del padre o la madre en la fecha de nacimiento del solicitante, junto con un certificado de nacimiento completo y (para linajes paternos anteriores al 1 de julio de 2014) el certificado de matrimonio de los padres. Las presentaciones de conservación se basan en el historial de registro en el CPR, registros de viajes y estancias, registros de domicilio nórdico, documentación del idioma danés, y prueba de vínculos familiares o profesionales en la UE cuando se invoca la proporcionalidad del asunto C-689/21."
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
          "name": "Ciudadanía por inversión",
          "source": "Guía de Dominica, «Vías de ciudadanía por inversión de Dominica»",
          "summary": "Ciudadanía directa por inversión en virtud de la Sección 101 de la Constitución de 1978, la Sección 20 de la Citizenship Act y las Citizenship by Investment Regulations 2024 (S.R.O. No. 8 of 2024): una aportación al Economic Diversification Fund desde US$200,000 o bienes raíces aprobados desde US$200,000 más tasas gubernamentales, con una conclusión del programa negociada con la UE programada para el 1 de enero de 2030.",
          "openWhy": "El programa de Dominica concede la nacionalidad directa mediante una aportación al Economic Diversification Fund o bienes raíces aprobados, sin estancia física obligatoria antes ni después de la aprobación, y la nacionalidad dual y múltiple está permitida en virtud del Capítulo VII de la Constitución y la Citizenship Act, por lo que los inversores aprobados conservan las ciudadanías anteriores sin renuncia. El 29 de noviembre de 2026, Dominica anunció formalmente una conclusión estructurada negociada con la UE que entra en vigor el 1 de enero de 2030; los mínimos legales existentes, las entrevistas obligatorias y los controles de antecedentes reforzados siguen siendo plenamente aplicables durante todo el período de transición.",
          "questions": [
            {
              "id": "inv-edf",
              "text": "¿Puede usted hacer la aportación no reembolsable al Economic Diversification Fund (EDF): US$200,000 para un solicitante solo, o US$250,000 para un solicitante principal con hasta tres dependientes calificadores (con US$25,000 por cada dependiente adicional menor de 18 años o US$40,000 por cada dependiente adicional de 18 años o más)?",
              "anyOf": "investment",
              "note": "Las aportaciones mínimas al EDF en virtud de S.R.O. No. 8 of 2024 son de US$200,000 para un solicitante solo y US$250,000 para un solicitante principal que presenta junto con hasta tres dependientes calificadores; cada dependiente calificador adicional añade US$25,000 si es menor de 18 años o US$40,000 si tiene 18 años o más. Los folletos que citaban precios anteriores a 2024 fueron sustituidos el 28 de junio de 2024."
            },
            {
              "id": "inv-real-estate",
              "text": "¿Puede usted comprar una unidad aprobada o una participación en un desarrollo inmobiliario designado por la CBIU por al menos US$200,000, más las tasas obligatorias de administración gubernamental al aprobarse (US$75,000 para un solicitante solo, o US$100,000 para un solicitante principal más hasta tres dependientes, más cargos por dependientes adicionales), y mantener la propiedad durante al menos tres años (cinco años si la revende a un solicitante CBI posterior)?",
              "anyOf": "investment",
              "note": "La cifra inmobiliaria de US$200,000 es solo el precio mínimo de compra calificador; S.R.O. No. 8 of 2024 impone tasas obligatorias separadas de administración gubernamental al aprobarse, y la propiedad aprobada debe mantenerse durante al menos tres años desde la concesión de la ciudadanía, plazo que se extiende a cinco años si el propietario planea revender la participación a un solicitante CBI posterior."
            },
            {
              "id": "agent-and-interview",
              "text": "¿Puede usted presentar el expediente a través de un Authorised Agent con licencia de la CBIU (con la tasa de tramitación de US$1,000 por solicitud), y puede cada solicitante de 16 años o más del expediente completar la entrevista obligatoria?",
              "dependsIf": "no",
              "note": "La presentación directa por cuenta propia ante la CBIU está prohibida; todo expediente debe presentarse a través de un Authorised Agent con licencia de la CBIU junto con una tasa de tramitación de US$1,000 por solicitud y los registros de diligencia debida de respaldo, y todo solicitante de 16 años o más debe completar una entrevista obligatoria. Los nacionales extranjeros que ya residen en Dominica no reciben ninguna reducción en los mínimos de capital CBI ni en los mandatos de Authorised Agent."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "El programa de Dominica requiere uno de dos canales de capital calificadores: una aportación al Economic Diversification Fund (desde US$200,000) o una compra de bienes raíces aprobados (desde US$200,000 más tasas de administración gubernamental). Sin uno de ellos, la guía no identifica ninguna vía de inversión."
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
          "name": "Nacionalidad por origen y transcripción de nacimiento (Artículo 18(4))",
          "source": "Guía de República Dominicana, «Nacionalidad por origen y transcripción de nacimiento (descendencia)»",
          "summary": "Nacionalidad dominicana por origen en virtud del Artículo 18(4) de la Constitución para hijos nacidos en el extranjero de padre o madre dominicano, convertida en registros civiles dominicanos, una cédula y un pasaporte mediante una declaración consular de nacimiento de MIREX o una transcripción de la JCE del registro de nacimiento extranjero.",
          "openWhy": "En virtud del Artículo 18, numerales 1 y 4 de la Constitución, los hijos e hijas de padre o madre dominicano son nacionales dominicanos por origen independientemente de si nacieron en territorio dominicano o en el extranjero, e independientemente de adquirir otra nacionalidad de su país de nacimiento; el Artículo 20 permite expresamente la doble nacionalidad. Los hijos nacidos en el extranjero de padres dominicanos no solicitan residencia: registran su nacimiento mediante una Declaración Consular de Nacimiento en un consulado dominicano bajo MIREX, o mediante la Transcripción de Acta de Nacimiento Extranjera presentada ante la Junta Central Electoral (JCE), tras lo cual la JCE emite el extracto de nacimiento dominicano transcrito que se utiliza para obtener una cédula de identidad y electoral y un pasaporte dominicano.",
          "questions": [
            {
              "id": "parent-dominican",
              "text": "¿Al menos uno de sus padres era nacional dominicano?",
              "failIf": "no",
              "note": "El vínculo constitucional pasa por un padre o una madre dominicano: el Artículo 18(4) vincula la nacionalidad por origen de los nacidos en el extranjero a tener un padre o una madre dominicano. Tener un abuelo nacido en República Dominicana no abre el Artículo 18(4) directamente cuando el padre o la madre intermedio nunca tuvo la nacionalidad dominicana documentada."
            },
            {
              "id": "chain-documented",
              "text": "Si su conexión dominicana pasa por un abuelo, ¿la nacionalidad dominicana del padre o la madre intermedio ha sido transcrita y documentada en los registros de la JCE? (Responda Sí si su padre o su madre es directamente el nacional dominicano.)",
              "showIf": {
                "q": "parent-dominican",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Un padre o una madre intermedio nacido en el extranjero generalmente necesita transcribir y documentar su propia nacionalidad dominicana ante la JCE antes de que el nacimiento de su hijo pueda registrarse como hijo de un ciudadano dominicano."
            },
            {
              "id": "records",
              "text": "¿Puede usted completar el paso de documentación (una declaración consular de nacimiento o una transcripción de la JCE) con un certificado de nacimiento extranjero original y actualizado con apostilla (o legalización consular y de MIREX para jurisdicciones no pertenecientes a La Haya), una traducción oficial al español cuando el registro no esté en español, y la cédula válida o el pasaporte dominicano de su padre o madre dominicano?",
              "dependsIf": "no",
              "note": "La condición constitucional y la documentación oficial de identidad son cosas distintas: la condición del Artículo 18(4) por sí sola no emite documentos de viaje ni de identidad. Sin completar primero una declaración consular de nacimiento de MIREX o una transcripción de la JCE del registro de nacimiento extranjero apostillado, un solicitante no puede obtener una cédula ni un pasaporte dominicano. Los expedientes también dependen del extracto de nacimiento dominicano del padre o la madre dominicano cuando se necesita, prueba de identidad extranjera para registrantes mayores de 15 años, y un testigo con cédula dominicana cuando se declara a través de un consulado."
            }
          ]
        }
      ]
    },
    {
      "id": "ecuador",
      "name": "Ecuador",
      "guide": "../ecuador.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Naturalización por matrimonio o unión de hecho",
          "source": "Guía de Ecuador, «Naturalización por matrimonio o unión de hecho»",
          "summary": "Nacionalidad ecuatoriana por matrimonio o unión de hecho registrada en virtud de la Ley Orgánica de Movilidad Humana: dos años desde la inscripción del matrimonio o la unión, domicilio principal en Ecuador, y una condición de residencia regular válida.",
          "openWhy": "En virtud de la Ley Orgánica de Movilidad Humana (LOMH), administrada por la Cancilleria, un nacional extranjero casado con un ciudadano ecuatoriano, o unido en una unión de hecho legalmente registrada (union de hecho), puede solicitar la nacionalidad ecuatoriana una vez que han transcurrido al menos dos años desde la ceremonia de matrimonio o la inscripción en el registro civil de la unión, siempre que el domicilio principal de la pareja esté dentro de Ecuador y el cónyuge extranjero tenga una condición migratoria regular válida al momento de la presentación. El proceso incluye una verificación formal de documentos y una entrevista personal con la Cancilleria, y la nacionalidad ecuatoriana nunca se pierde por adquirir otra nacionalidad.",
          "questions": [
            {
              "id": "two-years",
              "text": "¿Han transcurrido al menos dos años desde su matrimonio con un ciudadano ecuatoriano, o desde la inscripción en el registro civil de su unión de hecho registrada (union de hecho) con un ciudadano ecuatoriano?",
              "failIf": "no",
              "note": "El plazo de dos años de la LOMH corre desde la ceremonia de matrimonio o la inscripción en el registro civil de la union de hecho. El matrimonio con un ciudadano ecuatoriano por sí solo, antes de que transcurra ese plazo, no confiere nada, y la naturalización no puede reclamarse desde el extranjero."
            },
            {
              "id": "domicile-ecuador",
              "text": "¿Su domicilio principal (el suyo y el de su cónyuge) está dentro de Ecuador?",
              "failIf": "no",
              "note": "El matrimonio con un ciudadano ecuatoriano no confiere la naturalización desde el extranjero. La pareja debe mantener su domicilio principal dentro de Ecuador."
            },
            {
              "id": "regular-status",
              "text": "¿Tiene usted una condición migratoria regular válida en virtud de la LOMH, no una estancia de visitante temporal, y no una categoría de solicitante de asilo o de protección internacional?",
              "failIf": "no",
              "note": "El solicitante extranjero debe tener una categoría de residencia regular válida en virtud de la LOMH al momento de la presentación. Las estancias de visitante temporal y las categorías de solicitante de asilo o de protección internacional están expresamente excluidas de la elegibilidad."
            },
            {
              "id": "interview-records",
              "text": "¿Puede usted completar la verificación formal de documentos y la entrevista personal de la Cancilleria, con un expediente de un certificado de matrimonio ecuatoriano actualizado o el registro de la unión registrada, prueba de su condición de residencia y domicilio, certificados de nacimiento extranjeros apostillados y traducidos, certificados de antecedentes penales limpios, y documentos de identidad de ambos cónyuges?",
              "dependsIf": "no",
              "note": "Los solicitantes completan una verificación formal de documentos y una entrevista personal realizada por la Cancilleria; una vez que se emite el acto administrativo de naturalización, el registro para una cedula ecuatoriana ante el Registro Civil es obligatorio. Los expedientes dependen del registro actualizado de matrimonio o unión que muestre los dos años transcurridos, la prueba de residencia y domicilio, certificados de nacimiento apostillados y traducidos, certificados de antecedentes penales limpios, y documentos de identidad de ambos cónyuges."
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
          "name": "Naturalización por aportación Freedom Visa (Artículo 156)",
          "source": "Guía de El Salvador, «Adoptar las condiciones de la Freedom Visa de El Salvador»",
          "summary": "Naturalización acelerada por aportación financiera a través de la Adopting El Salvador Freedom Visa, fundamentada en el Artículo 156 de la Ley Especial de Migración y Extranjería en su versión modificada por el Decreto Legislativo N.º 918: una aportación no reembolsable de US$1,000,000 en Bitcoin (BTC) o Tether (USDT), con un límite de 1,000 concesiones por año, sin reglamento de aplicación publicado, por lo que los detalles operativos se confirman caso por caso.",
          "openWhy": "La Freedom Visa es un mecanismo de naturalización basado en aportación administrado a través de adoptingelsalvador.gob.sv en virtud del Artículo 156 reformado: una aportación no reembolsable de US$1,000,000 en BTC o USDT que cubre al solicitante principal, un cónyuge, y los hijos dependientes menores de 18 años, sujeta a un límite anual estricto de 1,000 participantes por año. La ley salvadoreña no exige que los candidatos a la naturalización por la Freedom Visa renuncien a las ciudadanías existentes. Dos advertencias de la guía enmarcan toda la vía: El Salvador no ha publicado ningún reglamento de aplicación integral (reglamento), por lo que la mecánica de procedimiento, las listas de documentos y las expectativas de verificación se aclaran estrictamente caso por caso; y los ciudadanos naturalizados están sujetos a las normas de pérdida irrevocable del Artículo 94 de la Constitución.",
          "questions": [
            {
              "id": "contribution",
              "text": "¿Puede usted hacer la aportación no reembolsable de US$1,000,000 en Bitcoin (BTC) o Tether (USDT)?",
              "failIf": "no",
              "note": "La ley y el portal establecen una aportación no reembolsable de US$1,000,000 que cubre al solicitante principal, un cónyuge, y los hijos dependientes menores de 18 años, sujeta a un límite anual estricto de 1,000 participantes por año. Tanto el depósito como la aportación principal están denominados en el portal estrictamente en BTC o USDT, a pesar de la reforma de la Ley Bitcoin del 29 de enero de 2025 (Decreto Legislativo N.º 199)."
            },
            {
              "id": "deposit-and-thin-rules",
              "text": "¿Puede usted comenzar con el depósito inicial no reembolsable de US$999 de solicitud y tramitación en BTC o USDT (acreditado a los US$1,000,000 si se aprueba), aceptando que no existe ningún reglamento público codificado, plazos de tramitación vinculantes, ni tablas de tasas exhaustivas, y que los requisitos de verificación se confirman caso por caso durante la admisión?",
              "dependsIf": "no",
              "note": "La presentación comienza con una solicitud en línea y un depósito no reembolsable de US$999 pagadero en BTC o USDT. Más allá de la modificación legal del Decreto N.º 918 y el breve resumen en adoptingelsalvador.gob.sv, las autoridades salvadoreñas no han publicado subnormas de elegibilidad codificadas, plazos de tramitación vinculantes, ni tablas exhaustivas de tasas secundarias; cualquier afirmación de terceros sobre semanas fijas de tramitación o exenciones no publicadas carece de respaldo regulatorio oficial."
            },
            {
              "id": "article-94-loss",
              "text": "¿Puede usted evitar los supuestos de pérdida del Artículo 94 de la Constitución para ciudadanos naturalizados: residir durante más de dos años consecutivos en su país de origen, o permanecer fuera de El Salvador durante más de cinco años consecutivos sin permiso legal?",
              "dependsIf": "no",
              "note": "Los salvadoreños naturalizados no comparten la protección permanente que el Artículo 91 concede a los salvadoreños por nacimiento: en virtud del Artículo 94, la ciudadanía naturalizada se pierde permanente e irrecuperablemente si el titular reside más de dos años consecutivos en su país de origen o permanece ausente de El Salvador durante más de cinco años consecutivos sin permiso legal, sin derecho a recuperarla."
            }
          ]
        }
      ]
    },
    {
      "id": "estonia",
      "name": "Estonia",
      "guide": "estonia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por nacimiento y continuidad jurídica anterior a 1940",
          "source": "Guía de Estonia, «Ciudadanía por nacimiento y continuidad jurídica anterior a 1940»",
          "summary": "Confirmación de la ciudadanía estonia por nacimiento mediante la continuidad jurídica ininterrumpida desde los ciudadanos de la República de Estonia anteriores a la ocupación soviética del 16 de junio de 1940: sin límite generacional fijo, establecida ante la Junta de Policía y Guardia de Fronteras (PPA) y no por naturalización.",
          "openWhy": "El derecho de nacionalidad estonio se basa en la doctrina de la continuidad del Estado, que vincula a la República de Estonia moderna directamente con la república independiente que existía antes del 16 de junio de 1940: un niño adquiere la ciudadanía estonia al nacer siempre que al menos uno de los progenitores tuviera la ciudadanía estonia en el momento del nacimiento del niño, de modo que los ciudadanos anteriores a 1940 y sus descendientes forman una cadena ininterrumpida de ciudadanos por nacimiento sin límite numérico fijo de generaciones. Los descendientes elegibles no solicitan la naturalización; acreditan su condición preexistente de derecho por nacimiento ante la Junta de Policía y Guardia de Fronteras (PPA) para obtener un pasaporte o documento de identidad estonio.",
          "questions": [
            {
              "id": "pre-1940-chain",
              "text": "¿Desciende usted en línea ininterrumpida de un ciudadano de la República de Estonia anterior al 16 de junio de 1940, es decir, el progenitor de cada generación tenía la ciudadanía estonia en el momento del nacimiento del hijo siguiente?",
              "failIf": "no",
              "note": "La vía de la continuidad jurídica se aplica estrictamente a las personas que eran ciudadanas de la República de Estonia antes del 16 de junio de 1940 y a sus descendientes ininterrumpidos. Los antepasados que se trasladaron a Estonia durante la ocupación soviética sin tener la ciudadanía estonia anterior a 1940 no abren la vía de descendencia por derecho de nacimiento, y una ruptura en la cadena (una generación cuyo progenitor no tenía la ciudadanía estonia en el momento del nacimiento de esa generación) interrumpe la transmisión por derecho de nacimiento."
            },
            {
              "id": "dual-status",
              "text": "¿Tiene usted también otra nacionalidad?",
              "note": "La doble ciudadanía exige una precisión jurídica cuidadosa en Estonia. La Ley de Ciudadanía establece que un ciudadano estonio no puede tener la ciudadanía de otro país, pero la Constitución dispone que la ciudadanía adquirida por nacimiento no puede ser retirada: por ello, una persona que tiene la ciudadanía estonia por nacimiento junto con otra nacionalidad adquirida al nacer no puede ser privada forzosamente de la ciudadanía estonia. Sin embargo, Estonia no respalda la adquisición voluntaria de nacionalidades adicionales fuera de esa salvaguarda por nacimiento, y la naturalización en Estonia exige estrictamente renunciar a la nacionalidad anterior. Nunca dé por sentado que la doble condición se aplica de forma idéntica a todas las historias personales."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la cadena con registros de los Archivos Nacionales de Estonia que acrediten la ciudadanía estonia de su antepasado anterior al 16 de junio de 1940 (como listas de población, pasaportes de preguerra o registros parroquiales) y con certificados civiles de nacimiento y matrimonio ininterrumpidos que conecten cada generación?",
              "dependsIf": "no",
              "note": "La prueba documental se centra en los registros de los Archivos Nacionales de Estonia que acreditan la ciudadanía estonia del antepasado anterior al 16 de junio de 1940 (como listas de población, pasaportes de preguerra o registros parroquiales), los certificados civiles de nacimiento y matrimonio ininterrumpidos que conectan cada generación, las traducciones certificadas y los documentos de identidad. Tenga en cuenta que el programa de e-Residency de Estonia proporciona únicamente autenticación digital para empresas y no confiere derechos de residencia física ni vía alguna hacia la ciudadanía."
            }
          ]
        }
      ]
    },
    {
      "id": "finland",
      "name": "Finlandia",
      "guide": "finland.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendencia, conservación a los 22 años y declaración de exciudadano (Secciones 9, 34 y 29)",
          "source": "Guía de Finlandia, «Descendencia: filiación según la Sección 9, conservación a los 22 años según la Sección 34 y alcance de la Sección 29»",
          "summary": "Ciudadanía finlandesa por descendencia conforme a la Kansalaisuuslaki 359/2003: transmisión limitada a la generación de los progenitores según la Sección 9, pérdida automática a los 22 años para los ciudadanos con doble nacionalidad nacidos en el extranjero sin una conexión suficiente según la Sección 34, y readquisición por declaración según la Sección 29 únicamente para exciudadanos finlandeses. Los nietos adultos no tienen una vía directa a la ciudadanía; en su lugar existe un permiso de residencia Migri separado para descendientes.",
          "openWhy": "La Ley de Nacionalidad de Finlandia (Kansalaisuuslaki 359/2003) limita la ciudadanía por descendencia a la generación de los progenitores según la Sección 9, conserva la ciudadanía más allá de los 22 años a los ciudadanos con doble nacionalidad nacidos en el extranjero solo cuando se mantiene la conexión suficiente de la Sección 34, y permite a los exciudadanos finlandeses readquirir la ciudadanía mediante la declaración de la Sección 29 (formulario KAN_7, sin necesidad de residir en Finlandia). Finlandia acepta la doble ciudadanía desde el 1 de junio de 2003. Para los descendientes más allá de la generación de los progenitores, la vía que identifica la guía es el permiso de residencia para descendientes de Migri, que otorga derechos laborales sin restricciones en Finlandia y conduce a la naturalización (ocho años, o cinco con conocimientos de finés o sueco).",
          "questions": [
            {
              "id": "parent-finnish",
              "text": "¿Era al menos uno de sus progenitores ciudadano finlandés cuando usted nació?",
              "note": "La Sección 9 transmite la ciudadanía finlandesa únicamente desde un progenitor. La transmisión es automática cuando la madre es finlandesa, o cuando el padre finlandés estaba casado con la madre en el momento del nacimiento; un niño nacido en el extranjero fuera del matrimonio, de padre finlandés y madre extranjera, el 1 de junio de 2003 o después de esa fecha, no es ciudadano automáticamente: la paternidad debe confirmarse legalmente y debe presentarse una declaración de ciudadanía ante Migri (una solicitud completa para los nacimientos anteriores al 1 de junio de 2003). No existe una vía directa de descendencia desde un abuelo."
            },
            {
              "id": "retention-kept",
              "text": "¿Nació usted fuera de Finlandia y tiene también otra ciudadanía? En caso afirmativo, ¿conservó su ciudadanía finlandesa más allá de los 22 años: siete años viviendo en Finlandia u otro país nórdico antes de cumplir los 22, o alguna de las gestiones realizadas entre los 18 y los 21 años (obtener un pasaporte o documento de identidad finlandés, cumplir el servicio militar o no militar finlandés, o presentar un aviso escrito de conservación ante DVV o una misión finlandesa)? Responda Sí si nació en Finlandia, si tiene únicamente la ciudadanía finlandesa o si aún no ha cumplido los 22 años.",
              "showIf": {
                "q": "parent-finnish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Según la Sección 34, un ciudadano con doble nacionalidad nacido en el extranjero pierde la ciudadanía finlandesa automáticamente a los 22 años si no existe una conexión suficiente: siete años de residencia en Finlandia u otro país nórdico antes de los 22, o una gestión afirmativa entre los 18 y los 21 años (un pasaporte o documento de identidad finlandés, el servicio militar o no militar finlandés, o un aviso escrito de conservación ante DVV o una misión diplomática finlandesa). Perder la ciudadanía a los 22 años le convierte en exciudadano finlandés, y los exciudadanos pueden readquirirla mediante la declaración de la Sección 29: un despacho debe confirmar su condición y qué presentación le corresponde."
            },
            {
              "id": "former-citizen",
              "text": "¿Tuvo usted personalmente la ciudadanía finlandesa en algún momento del pasado, por ejemplo, nació finlandés y la perdió después?",
              "showIf": {
                "q": "parent-finnish",
                "is": "no"
              },
              "openIf": "yes",
              "note": "La readquisición según la Sección 29 está reservada estrictamente a las personas que tuvieron personalmente la ciudadanía finlandesa antes, incluidas las que la perdieron a los 22 años conforme a la Sección 34. Presentan el formulario de declaración KAN_7 a través de Enter Finland o de una misión finlandesa, con verificación de identidad en persona y sin necesidad de residir en Finlandia; desde el 17 de diciembre de 2025, las declaraciones se someten a una evaluación de seguridad nacional por parte de Supo y NBI. Los hijos menores de 18 años bajo la custodia del exciudadano pueden unirse como cosolicitantes, pero la Sección 29 nunca alcanza a los hijos adultos ni a los nietos."
            },
            {
              "id": "grandparent-finnish",
              "text": "¿Era al menos uno de sus abuelos ciudadano finlandés por nacimiento?",
              "showIf": {
                "q": "former-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sin un progenitor finlandés y sin haber tenido usted mismo la ciudadanía finlandesa, un abuelo finlandés es la única conexión restante que aborda la guía, y sustenta un permiso de residencia, no la ciudadanía. Sin un abuelo finlandés tampoco, la guía no identifica ninguna vía."
            },
            {
              "id": "residence-permit",
              "text": "¿Consideraría trasladarse a Finlandia con el permiso de residencia para descendientes de Migri, un permiso que se presenta en papel para descendientes de un ciudadano finlandés por nacimiento, con derechos laborales sin restricciones en Finlandia y una vía hacia la naturalización posterior (ocho años, o cinco con conocimientos de finés o sueco)?",
              "showIf": {
                "q": "grandparent-finnish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Se trata de un permiso de residencia, no de la ciudadanía. Finlandia no concede la ciudadanía directa por descendencia a los nietos adultos, y las declaraciones de la Sección 29 están reservadas a los propios exciudadanos finlandeses. El permiso de residencia separado para descendientes de Migri, destinado a un descendiente de un ciudadano finlandés por nacimiento (progenitor o abuelo) o de un exciudadano finlandés, es la única vía para descendientes que identifica la guía; otorga derechos laborales sin restricciones y conduce a la naturalización conforme a las normas de residencia vigentes desde el 1 de octubre de 2024."
            }
          ]
        }
      ]
    },
    {
      "id": "france",
      "name": "Francia",
      "guide": "france.html",
      "routes": [
        {
          "id": "descent-cnf",
          "name": "Nacionalidad por filiación (prueba mediante un CNF)",
          "source": "Guía de Francia, «Nacionalidad por filiación y prueba mediante un CNF»",
          "summary": "Nacionalidad francesa transmitida por filiación desde un progenitor francés, acreditada para los adultos nacidos en el extranjero mediante un certificat de nationalité française (CNF), sujeta a la barrera de no uso de cincuenta años del Artículo 30-3.",
          "openWhy": "Conforme al Artículo 18 del Código Civil francés, un niño es francés al nacer siempre que al menos uno de los progenitores tuviera la nacionalidad francesa en la fecha del nacimiento, y el derecho francés no fija un límite generacional fijo para la filiación en sí, siempre que cada eslabón de la cadena siguiera siendo legalmente francés cuando nació el hijo siguiente. Los adultos nacidos en el extranjero acreditan esa condición mediante un certificat de nationalité française (CNF) emitido por el secretario del tribunal judicial competente. Francia permite las nacionalidades múltiples.",
          "questions": [
            {
              "id": "parent-french",
              "text": "¿Tenía al menos uno de sus progenitores la nacionalidad francesa en la fecha de su nacimiento, con su filiación legal establecida durante su minoría de edad?",
              "openIf": "yes",
              "note": "Conforme al Artículo 18 del Código Civil, un niño es francés al nacer siempre que al menos uno de los progenitores tenga la nacionalidad francesa en la fecha del nacimiento, siempre que la filiación legal se haya establecido válidamente durante la minoría de edad del niño. Un adulto nacido en el extranjero acredita esa condición con un certificat de nationalité française (CNF); los consulados rara vez emiten un primer pasaporte francés basándose únicamente en el extracto de nacimiento civil de un antepasado."
            },
            {
              "id": "direct-line",
              "text": "¿Tiene usted un antepasado francés en su línea directa, un abuelo o un antepasado anterior, del que la nacionalidad francesa podría haberse transmitido, generación tras generación, hasta usted?",
              "showIf": {
                "q": "parent-french",
                "is": "no"
              },
              "failIf": "no",
              "note": "La filiación en sí no tiene un límite numérico fijo de generaciones, pero la nacionalidad debe haberse transmitido a través de cada generación: cada eslabón de la cadena debe haber seguido siendo legalmente francés cuando nació el hijo siguiente. Sin un antepasado francés en la línea directa, no existe condición alguna que un CNF pueda certificar."
            },
            {
              "id": "fifty-years",
              "text": "¿Ha vivido su familia de forma continua fuera de Francia durante más de cincuenta años?",
              "showIf": {
                "q": "direct-line",
                "is": "yes"
              },
              "note": "El Artículo 30-3 del Código Civil se activa cuando los ascendientes franceses han residido de forma continua fuera de Francia durante más de cincuenta años. Dentro de ese período, la barrera de los cincuenta años no se aplica, aunque la cadena aún debe acreditarse eslabón por eslabón antes de que pueda emitirse un CNF."
            },
            {
              "id": "possession-detat",
              "text": "Durante ese tiempo, ¿demostró usted, o el progenitor que le transmitiría la nacionalidad, la possession d’état de Français, por ejemplo, tener un pasaporte francés o un documento nacional de identidad, o estar inscrito activamente en un consulado francés?",
              "showIf": {
                "q": "fifty-years",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Cuando los ascendientes franceses han residido de forma continua fuera de Francia durante más de cincuenta años, un descendiente no puede acreditar la nacionalidad francesa por filiación a menos que el solicitante o el progenitor capaz de transmitir la nacionalidad haya demostrado la possession d’état de Français durante ese medio siglo, como tener un pasaporte francés, un documento nacional de identidad o una inscripción consular activa. Sin ello, el Artículo 30-3 impide por completo la prueba de la filiación, y los tribunales pueden registrar la pérdida por desuso conforme al Artículo 23-6."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la cadena con extractos completos del estado civil francés, la prueba de la nacionalidad francesa del progenitor transmisor y los registros extranjeros de nacimiento y matrimonio legalizados de cada generación?",
              "dependsIf": "no",
              "note": "Los expedientes del CNF se basan en extractos completos del estado civil francés, la prueba de la nacionalidad francesa del progenitor transmisor, registros consulares o de identidad históricos que establezcan la possession d’état cuando sea pertinente, y registros vitales extranjeros legalizados. El CNF no crea la ciudadanía; certifica formalmente que su titular ya posee la nacionalidad francesa."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Adquisición de la nacionalidad por matrimonio (Artículo 21-2)",
          "source": "Guía de Francia, «Adquisición de la nacionalidad francesa por matrimonio»",
          "summary": "Adquisición de la nacionalidad francesa por declaración para el cónyuge extranjero de un ciudadano francés, tras cuatro o cinco años de matrimonio, presentable desde Francia o desde el extranjero.",
          "openWhy": "El Artículo 21-2 del Código Civil permite al cónyuge extranjero de un ciudadano francés adquirir la nacionalidad por declaración y no por naturalización discrecional, y Francia permite a los cónyuges elegibles presentar la solicitud desde dentro de Francia o desde el extranjero. El período de espera estándar es de cuatro años desde la fecha del matrimonio, ampliado a cinco años cuando no se cumplen las condiciones de residencia o de inscripción consular, suponiendo una comunidad de vida afectiva y material ininterrumpida (communauté de vie) y que el cónyuge francés haya conservado la nacionalidad francesa en todo momento. Los matrimonios extranjeros deben transcribirse en los registros del estado civil francés antes de la declaración, y desde el 1 de enero de 2026 los cónyuges deben acreditar un nivel B2 de francés tanto en expresión oral como escrita.",
          "questions": [
            {
              "id": "married-four-years",
              "text": "¿Lleva usted casado con su cónyuge ciudadano francés al menos cuatro años?",
              "failIf": "no",
              "note": "El período de espera estándar conforme al Artículo 21-2 es de cuatro años desde la fecha del matrimonio, suponiendo una comunidad de vida afectiva y material ininterrumpida (communauté de vie) y confirmando que el cónyuge francés conservó la nacionalidad francesa en todo momento."
            },
            {
              "id": "married-five-years",
              "text": "¿Lleva usted casado al menos cinco años?",
              "note": "El período exigido se amplía a cinco años de matrimonio si el cónyuge extranjero no ha vivido legal y continuamente en Francia durante al menos tres años desde la boda, a menos que la pareja residiera en el extranjero y el cónyuge francés permaneciera inscrito de forma continua en el registro consular de ciudadanos franceses en el extranjero durante ese período. Cinco años completos de matrimonio satisfacen la prueba de duración en cualquier caso."
            },
            {
              "id": "residence-or-consular",
              "text": "Desde la boda, ¿ha vivido usted legal y continuamente en Francia durante al menos tres años, o, si vivió en el extranjero, permaneció su cónyuge francés inscrito de forma continua en el registro consular de ciudadanos franceses en el extranjero durante ese período?",
              "showIf": {
                "q": "married-five-years",
                "is": "no"
              },
              "failIf": "no",
              "note": "Cuando el matrimonio tiene menos de cinco años, la vía de los cuatro años depende de al menos tres años de residencia legal y continua en Francia desde la boda, o de la inscripción continua del cónyuge francés en el registro consular de ciudadanos franceses en el extranjero mientras la pareja residía en el extranjero. Sin alguna de esas condiciones, se aplica en su lugar el período de cinco años."
            },
            {
              "id": "community-of-life",
              "text": "¿Ha sido ininterrumpida su comunidad de vida con su cónyuge, afectiva y material, desde el matrimonio, y ha conservado su cónyuge la nacionalidad francesa en todo momento?",
              "failIf": "no",
              "note": "El Artículo 21-2 presupone una comunidad de vida afectiva y material ininterrumpida (communauté de vie) y la confirmación de que el cónyuge francés conservó la nacionalidad francesa durante todo el matrimonio."
            },
            {
              "id": "transcription-b2",
              "text": "¿Se ha transcrito su matrimonio en los registros del estado civil francés y puede usted acreditar un nivel B2 de francés tanto en expresión oral como escrita?",
              "dependsIf": "no",
              "note": "Los matrimonios extranjeros deben transcribirse en los registros del estado civil francés antes de la declaración. Desde el 1 de enero de 2026, los cónyuges también deben acreditar un nivel B2 de francés tanto en expresión oral como escrita. Los registros exigidos incluyen el extracto de matrimonio transcrito en Francia, la prueba de la nacionalidad francesa del cónyuge, pruebas conjuntas residenciales y financieras de la vida en común, la confirmación de la inscripción consular cuando se vive en el extranjero, la certificación de idioma B2 y los certificados de antecedentes penales."
            }
          ]
        }
      ]
    },
    {
      "id": "germany",
      "name": "Alemania",
      "guide": "germany.html",
      "routes": [
        {
          "id": "restoration",
          "name": "Restitución por la persecución nazi (Artículo 116(2) / Sección 15 StAG)",
          "source": "Guía de Alemania, «Ciudadanía por descendencia, declaración y restitución»",
          "summary": "Restitución de la ciudadanía alemana para las personas perseguidas por el régimen nazi entre 1933 y 1945, y sus descendientes.",
          "openWhy": "El Artículo 116(2) de la Ley Fundamental y la Sección 15 StAG restituyen la ciudadanía a las personas perseguidas por el régimen nazi y a sus descendientes, sin fecha de vencimiento, sin examen de idioma y sin requisito de residencia en Alemania. Alemania permite la doble ciudadanía conforme a su Ley de Nacionalidad vigente.",
          "questions": [
            {
              "id": "persecuted",
              "text": "¿Era su antepasado un ciudadano alemán que fue perseguido por el régimen nazi por motivos políticos, raciales o religiosos entre el 30 de enero de 1933 y el 8 de mayo de 1945?",
              "failIf": "no",
              "note": "La restitución conforme al Artículo 116(2) y la Sección 15 StAG se limita a los antepasados perseguidos por motivos políticos, raciales o religiosos durante el período nazi. Otros casos de ascendencia alemana se rigen por la descendencia ordinaria conforme a la Sección 4 StAG o, en su lugar, por la declaración de la Sección 5."
            },
            {
              "id": "loss",
              "text": "¿Perdió su antepasado la ciudadanía alemana, o le fue denegada, en relación con esa persecución, por ejemplo, fue privado formalmente de ella, o la perdió por la huida, la naturalización en el extranjero o el matrimonio?",
              "dependsIf": "no",
              "note": "El Artículo 116(2) se aplica cuando el antepasado fue despojado formalmente de la ciudadanía alemana; la Sección 15 StAG abarca a los antepasados perseguidos y a los descendientes que perdieron la ciudadanía o quedaron excluidos de ella fuera de las listas formales de privación, como los refugiados que se naturalizaron en el extranjero o las mujeres que perdieron su condición por matrimonio antes del 26 de febrero de 1955. Si su antepasado conservó la ciudadanía alemana y la transmitió, la descendencia ordinaria puede ser la vía determinante: un despacho debe identificar el estatuto correcto, porque presentar la solicitud conforme al estatuto equivocado retrasa la evaluación."
            },
            {
              "id": "descendant",
              "text": "¿Es usted descendiente de ese antepasado perseguido?",
              "failIf": "no",
              "note": "Tanto el Artículo 116(2) de la Ley Fundamental como la Sección 15 StAG extienden el derecho de restitución a los descendientes de la víctima."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la línea con registros como los registros alemanes de población (Melderegister), registros históricos de identidad alemanes y certificados de nacimiento y matrimonio de cada generación?",
              "dependsIf": "no",
              "note": "Los expedientes de restitución se basan en los registros alemanes de población (Melderegister), los registros históricos de identidad alemanes, los certificados de nacimiento y matrimonio de varias generaciones, los registros de emigración o naturalización y los certificados de antecedentes penales."
            }
          ]
        },
        {
          "id": "section-5",
          "name": "Declaración para casos de discriminación por género (Sección 5 StAG)",
          "source": "Guía de Alemania, «Ciudadanía por descendencia, declaración y restitución»",
          "summary": "Adquisición por declaración para las personas excluidas por las normas de ciudadanía discriminatorias por género del pasado, y sus descendientes. El plazo de declaración se cierra el 19 de agosto de 2031.",
          "openWhy": "La Sección 5 StAG concede la adquisición por declaración a las personas nacidas después del 23 de mayo de 1949 que se vieron afectadas por la discriminación histórica por género, y a sus descendientes, siempre que la declaración llegue a la autoridad a más tardar el 19 de agosto de 2031. Alemania permite la doble ciudadanía conforme a su Ley de Nacionalidad vigente.",
          "questions": [
            {
              "id": "born-after-1949",
              "text": "¿Pasa su reclamación por una persona nacida después del 23 de mayo de 1949: usted, o el antepasado cuya exclusión de la ciudadanía alemana hereda usted?",
              "failIf": "no",
              "note": "La Sección 5 StAG abarca a las personas nacidas después del 23 de mayo de 1949 que se vieron afectadas por las normas históricas de discriminación por género, y a sus descendientes."
            },
            {
              "id": "category",
              "text": "¿Encaja su familia en alguna de las situaciones de la Sección 5: un hijo nacido dentro del matrimonio antes del 1 de enero de 1975 de madre alemana y padre extranjero; un hijo nacido fuera del matrimonio antes del 1 de julio de 1993 de padre alemán y madre extranjera; o una madre alemana que perdió su ciudadanía al casarse con un extranjero antes de que naciera el hijo?",
              "failIf": "no",
              "note": "La Sección 5 se limita a las categorías legales de discriminación por género. Las familias fuera de ellas deben acudir a la descendencia ordinaria conforme a la Sección 4 StAG o, en los casos de persecución, al Artículo 116(2) o la Sección 15 StAG."
            },
            {
              "id": "deadline",
              "text": "¿Puede usted presentar su declaración de modo que llegue a la autoridad alemana a más tardar el 19 de agosto de 2031?",
              "dependsIf": "no",
              "note": "A diferencia de la restitución de la era nazi, las declaraciones de la Sección 5 vencen por ley el 19 de agosto de 2031. La obtención de documentos en archivos de registros alemanes y extranjeros puede llevar un tiempo considerable, por lo que esperar hasta el final de la década conlleva el riesgo de incumplir el plazo legal de recepción."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalización facilitada para cónyuges (Sección 9 StAG)",
          "source": "Guía de Alemania, «Naturalización facilitada para cónyuges»",
          "summary": "Naturalización abreviada para el cónyuge extranjero o la pareja civil registrada de un ciudadano alemán: tres años de residencia legal en Alemania y dos años de matrimonio.",
          "openWhy": "Conforme a la Sección 9 StAG, el cónyuge extranjero o la pareja civil registrada de un ciudadano alemán puede acceder a la naturalización abreviada tras tres años de residencia habitual legal en Alemania y dos años de matrimonio o unión registrada. Los solicitantes también deben cumplir los requisitos de la Sección 10(1) StAG: nivel B1 de alemán, aprobar el examen cívico de naturalización, afirmar la Ley Fundamental, no tener antecedentes penales y mantener el hogar de forma independiente sin prestaciones sociales.",
          "questions": [
            {
              "id": "residence-three-years",
              "text": "¿Ha vivido usted legal y habitualmente en Alemania durante al menos tres años?",
              "failIf": "no",
              "note": "El matrimonio con un ciudadano alemán no confiere la ciudadanía automáticamente y exige vivir en Alemania. La Sección 9 StAG abrevia la naturalización para un cónyuge solo tras tres años de residencia habitual legal en Alemania."
            },
            {
              "id": "married-two-years",
              "text": "¿Lleva usted casado con su cónyuge alemán, o en una unión civil registrada con él, al menos dos años?",
              "failIf": "no",
              "note": "La Sección 9 StAG exige dos años de matrimonio o unión registrada junto con los tres años de residencia habitual legal en Alemania."
            },
            {
              "id": "b1-civic",
              "text": "¿Puede usted cumplir los requisitos de idioma y educación cívica, nivel B1 de alemán y aprobar el examen cívico de naturalización, y afirmar la Ley Fundamental?",
              "dependsIf": "no",
              "note": "Los solicitantes deben cumplir los requisitos de la Sección 10(1) StAG: nivel B1 de alemán, aprobar el examen cívico de naturalización y afirmar la Ley Fundamental. La documentación exigida abarca el registro de residencia, los registros civiles de matrimonio, los certificados de idioma y educación cívica y la prueba de los ingresos del hogar."
            },
            {
              "id": "self-support",
              "text": "¿Puede usted mantener su hogar de forma independiente, sin prestaciones sociales, y demostrar que no tiene antecedentes penales?",
              "dependsIf": "no",
              "note": "Los requisitos de la Sección 10(1) StAG trasladados a la Sección 9 incluyen no tener antecedentes penales y mantener el hogar de forma independiente sin prestaciones sociales."
            }
          ]
        }
      ]
    },
    {
      "id": "greece",
      "name": "Grecia",
      "guide": "greece.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia",
          "source": "Guía de Grecia, «Ciudadanía por descendencia y registros municipales»",
          "summary": "Reconocimiento de la ciudadanía griega para los descendientes de nacionales griegos conforme al Código de Nacionalidad Griego (Ley 3284/2004), basado en la inscripción municipal.",
          "openWhy": "El Código de Nacionalidad Griego (Ley 3284/2004) no establece ningún límite legal de generaciones para la ciudadanía por descendencia: los nietos, bisnietos y descendientes posteriores pueden reivindicar la ciudadanía siempre que cada generación del linaje sea reconocida en secuencia y el antepasado esté inscrito en un registro municipal griego.",
          "questions": [
            {
              "id": "descendant",
              "text": "¿Es usted descendiente directo, hijo, nieto, bisnieto o posterior, de un ciudadano griego?",
              "failIf": "no",
              "note": "La ciudadanía griega por descendencia se transmite desde una madre o un padre griego por la línea directa, sin límite generacional fijo conforme al Código de Nacionalidad."
            },
            {
              "id": "municipal-roll",
              "text": "¿Aparece su antepasado griego en el Registro Municipal (Dimotologio) de un municipio griego o, en las líneas masculinas históricas, en el Registro Municipal de Varones (Mitroo Arrenon)?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "El reconocimiento depende de la inscripción municipal y no de los certificados vitales extranjeros por sí solos. Sin una inscripción verificada en el Dimotologio o el Mitroo Arrenon, la ciudadanía por descendencia no puede registrarse hasta que se localice o se reconstruya el registro municipal subyacente: la guía identifica esto como el obstáculo decisivo en los casos griegos."
            },
            {
              "id": "chain-recorded",
              "text": "¿Se ha registrado cada matrimonio y nacimiento intermedio de su línea en los registros civiles griegos (a través de un consulado y el Registro Civil Especial, el Eidiko Lixiarcheio), o pueden aún realizarse esos registros?",
              "dependsIf": "no",
              "note": "Cuando un antepasado emigró hace generaciones, cada matrimonio y nacimiento posterior hasta el solicitante debe registrarse a través de los canales consulares griegos y el Registro Civil Especial (Eidiko Lixiarcheio) para que el municipio pueda registrar el estado familiar de forma continua."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalización por matrimonio",
          "source": "Guía de Grecia, «Naturalización por matrimonio»",
          "summary": "Naturalización basada en la residencia para los cónyuges de ciudadanos griegos que viven en Grecia: un período de residencia abreviado de tres años con un hijo en común; en caso contrario, los siete años estándar.",
          "openWhy": "Conforme al Código de Nacionalidad Griego, el matrimonio interactúa con las normas griegas de naturalización por residencia: un cónyuge extranjero que reside permanente y legalmente en Grecia puede acceder a un período de residencia abreviado de tres años solo cuando la pareja tiene un hijo en común; cuando no hay un hijo en común, se aplica el período estándar de siete años de residencia legal continua. En ambos casos, el matrimonio debe transcribirse en el Registro Civil Especial griego, y el solicitante debe tener un permiso de residencia elegible, aprobar los exámenes nacionales de idioma griego (nivel B1) y de historia e instituciones cívicas griegas, demostrar integración económica y fiscal, y superar las comprobaciones de antecedentes penales.",
          "questions": [
            {
              "id": "resident-greece",
              "text": "¿Vive usted permanente y legalmente en Grecia, con un permiso de residencia elegible?",
              "failIf": "no",
              "note": "El matrimonio con un ciudadano griego nunca concede la ciudadanía automáticamente, y el derecho griego no permite a los cónyuges extranjeros que residen en el extranjero naturalizarse por matrimonio. La vía conyugal es la naturalización por residencia dentro de Grecia conforme al Código de Nacionalidad Griego."
            },
            {
              "id": "common-child",
              "text": "¿Tienen usted y su cónyuge griego un hijo en común?",
              "note": "Un cónyuge extranjero que reside permanente y legalmente en Grecia puede acceder a un período de residencia abreviado de tres años solo cuando la pareja tiene un hijo en común. Cuando una pareja casada no tiene un hijo en común, el cónyuge extranjero sigue sujeto al período estándar de siete años de residencia legal continua."
            },
            {
              "id": "residence-three-years",
              "text": "¿Ha completado usted tres años de residencia legal en Grecia?",
              "showIf": {
                "q": "common-child",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Con un hijo en común, el período abreviado de calificación es de tres años de residencia permanente y legal en Grecia."
            },
            {
              "id": "residence-seven-years",
              "text": "¿Ha completado usted siete años de residencia legal continua en Grecia?",
              "showIf": {
                "q": "common-child",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sin un hijo en común, el cónyuge extranjero sigue sujeto al período estándar de siete años de residencia legal continua."
            },
            {
              "id": "exams-transcription",
              "text": "¿Se ha transcrito su matrimonio en el Registro Civil Especial griego y puede usted aprobar los exámenes nacionales de idioma griego (B1) y de historia e instituciones cívicas griegas, con la integración económica y fiscal demostrada?",
              "dependsIf": "no",
              "note": "En ambos casos, el matrimonio debe transcribirse en el Registro Civil Especial griego, y el solicitante debe tener un permiso de residencia elegible, aprobar los exámenes nacionales de idioma griego (nivel B1) y de historia e instituciones cívicas griegas, demostrar integración económica y fiscal, y superar las comprobaciones de antecedentes penales."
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
          "name": "Ciudadanía por inversión",
          "source": "Guía de Granada, «Categorías de ciudadanía por inversión de Granada»",
          "summary": "Ciudadanía directa por inversión conforme a la Ley de Ciudadanía por Inversión de 2013 y la Sección 99 de la Constitución de 1973, administrada por la Investment Migration Agency (IMA Grenada): una contribución al Fondo Nacional de Transformación de US$235,000, o bienes inmuebles aprobados por la IMA desde US$270,000 (compartidos) o US$350,000 (propiedad exclusiva), más una contribución gubernamental de US$50,000 y una retención de cinco años.",
          "openWhy": "Granada concede la ciudadanía directamente tras la aprobación y no una tarjeta de residencia provisional, y la Sección 99 de la Orden Constitucional de Granada de 1973, junto con la Ley de Ciudadanía, permite expresamente la doble y múltiple nacionalidad, por lo que los candidatos aprobados conservan sus ciudadanías existentes sin renunciar a ellas y no se enfrentan a ningún requisito previo de residencia. Un límite que la guía expone con claridad: conforme a la Sección 5902 de la Ley AMIGOS de EE. UU. (Pub. L. 117-263), una persona que adquirió la nacionalidad granadina mediante inversión financiera y que nunca tuvo antes la condición E de EE. UU. debe establecer un domicilio continuo en Granada durante al menos tres años antes de poder optar a un visado de tratado E-1 o E-2 de EE. UU. La Circular N.º 4 de 2026 de IMA Grenada (1 de diciembre de 2026) también informa del calendario de transición propuesto por la Comisión Europea (recepción hasta el 31 de enero de 2029, finalización de expedientes hasta el 31 de diciembre de 2029, cierre propuesto el 1 de enero de 2030), mientras las conversaciones bilaterales continúan sin un acuerdo de cierre definitivo.",
          "questions": [
            {
              "id": "inv-ntf",
              "text": "¿Puede usted realizar la contribución única y no reembolsable al Fondo Nacional de Transformación (NTF) de US$235,000 (que cubre a un solicitante individual o a un hogar de hasta cuatro personas, con cargos suplementarios por dependientes adicionales)?",
              "anyOf": "investment",
              "note": "La vía del NTF conlleva una transferencia única y no reembolsable de US$235,000 que cubre a un solicitante individual o a un hogar de hasta cuatro personas (el solicitante principal más hasta tres dependientes), con cargos suplementarios por dependientes adicionales, conforme a los reglamentos de enmienda del 1 de julio de 2024 (S.R.O. N.º 12 y N.º 15 de 2024)."
            },
            {
              "id": "inv-real-estate",
              "text": "¿Puede usted invertir en un proyecto de alojamiento turístico o inmobiliario aprobado por la IMA: una unidad de coinversión compartida o fraccionada desde US$270,000, o una unidad de propiedad exclusiva desde US$350,000, más la contribución gubernamental obligatoria separada de US$50,000 (para el inversor principal y hasta tres dependientes), y mantener el activo durante cinco años?",
              "anyOf": "investment",
              "note": "Los US$270,000 se aplican estrictamente a las unidades de coinversión compartida o fraccionada aprobadas, mientras que la propiedad exclusiva parte de US$350,000; ambas opciones exigen una contribución gubernamental adicional de US$50,000 para hasta cuatro solicitantes y un período de retención vinculante de cinco años. Confundir el nivel compartido, la propiedad exclusiva y la tasa estatal de US$50,000 es uno de los errores señalados en la guía."
            },
            {
              "id": "agent-and-interview",
              "text": "¿Puede usted presentar la solicitud exclusivamente a través de un Agente Local Autorizado registrado ante la IMA, y pueden el solicitante principal, el cónyuge, los patrocinadores financieros y los dependientes de 17 años o más completar las entrevistas en línea obligatorias?",
              "dependsIf": "no",
              "note": "IMA Grenada no acepta presentaciones directas de particulares; cada solicitud pasa por Agentes Locales Autorizados registrados ante la IMA. Conforme a la Circular N.º 9 de 2023 de IMA Grenada, las entrevistas en línea obligatorias se aplican a los solicitantes principales, los cónyuges, los patrocinadores financieros y los dependientes de 17 años o más. Los registros exigidos abarcan documentos de identidad y estado civil, pruebas de dependencia, certificados de antecedentes penales, pruebas del origen de los fondos y contratos de depósito en garantía o de compraventa de desarrollos aprobados."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "El programa de Granada exige una de dos vías legales: una contribución al Fondo Nacional de Transformación de US$235,000, o una inversión inmobiliaria aprobada por la IMA (desde US$270,000 en propiedad compartida o US$350,000 en propiedad exclusiva, más una contribución gubernamental de US$50,000 y una retención de cinco años). Sin alguna de ellas, la guía no identifica ninguna vía de inversión."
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
          "name": "Registro de guatemalteco de origen (Artículo 144)",
          "source": "Guía de Guatemala, «Registro de guatemalteco de origen a través de MINEX y RENAP»",
          "summary": "Registro de la nacionalidad guatemalteca de origen conforme al Artículo 144 de la Constitución para los hijos nacidos en el extranjero de padre o madre guatemaltecos, inscrito en RENAP en Guatemala o mediante transmisión diplomática a través de los consulados de MINEX: sin límite de edad, aunque las presentaciones posteriores a 60 días hábiles se convierten en registro extemporáneo.",
          "openWhy": "El Artículo 144 de la Constitución de Guatemala designa a los hijos nacidos en el extranjero de padre guatemalteco o madre guatemalteca como guatemaltecos de origen, que no pueden ser privados de esa nacionalidad, y ningún límite de edad constitucional extingue esa condición. Los nacimientos se inscriben en el Registro Nacional de las Personas (RENAP), bien en Guatemala o mediante transmisión diplomática a través de los consulados del Ministerio de Relaciones Exteriores (MINEX), que asignan un Código Único de Identificación (CUI). La doble ciudadanía está salvaguardada para los guatemaltecos de origen conforme al Artículo 144 y los Artículos 3 y 5 de la Ley de Nacionalidad (Decreto 1613, en su versión modificada por el Decreto 86-96).",
          "questions": [
            {
              "id": "parent-guatemalan",
              "text": "¿Era al menos uno de sus progenitores ciudadano guatemalteco?",
              "failIf": "no",
              "note": "La concesión constitucional opera estrictamente de progenitor a hijo conforme al Artículo 144. Un nieto no puede registrarse directamente a partir de la inscripción civil de un abuelo guatemalteco; sin un progenitor guatemalteco, la guía no identifica ninguna vía de descendencia."
            },
            {
              "id": "chain-inscribed",
              "text": "Si su conexión guatemalteca pasa por un abuelo, ¿se ha inscrito ya el progenitor intermedio en RENAP como ciudadano guatemalteco? (Responda Sí si su progenitor es directamente el ciudadano guatemalteco.)",
              "showIf": {
                "q": "parent-guatemalan",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los nietos nacidos en el extranjero deben construir una cadena registral secuencial ininterrumpida: el progenitor intermedio debe inscribirse primero en RENAP como ciudadano guatemalteco para que un progenitor guatemalteco registrado conste en los registros oficiales. Presentar el certificado de nacimiento extranjero de un nieto junto con el registro de RENAP de un abuelo no prospera a menos que el progenitor intermedio ya haya completado su registro en RENAP."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con un certificado de nacimiento extranjero completo en formato extendido, apostillado o legalizado con una traducción jurada oficial al español cuando se exija, más una certificación reciente de nacimiento de RENAP y un DPI o pasaporte guatemalteco válido de su progenitor guatemalteco?",
              "dependsIf": "no",
              "note": "RENAP y MINEX exigen una certificación reciente de nacimiento de RENAP y un DPI o pasaporte guatemalteco válido del progenitor guatemalteco, además de un pasaporte extranjero válido (y el certificado de nacimiento cuando se solicite) del progenitor no guatemalteco. El plazo rige el procedimiento aunque nunca revoca la nacionalidad: los nacimientos presentados dentro de los 60 días hábiles siguen la inscripción ordinaria, mientras que las presentaciones posteriores son extemporáneas (inscripción extemporánea), con una tasa base de registro tardío de RENAP de Q25.00 y la exigencia frecuente de protocolización notarial (testimonio de protocolización) por un notario guatemalteco para los solicitantes adultos antes de que RENAP inscriba el nacimiento. Los extractos abreviados que carecen de los datos completos de los progenitores, las apostillas ausentes o las discrepancias ortográficas detienen habitualmente la inscripción hasta que se corrigen."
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
          "name": "Descendencia por derecho de nacimiento (Artículo 23(2))",
          "source": "Guía de Honduras, «Descendencia por derecho de nacimiento (Por Nacimiento) y el límite de los 21 años ante el RNP»",
          "summary": "Nacionalidad hondureña por nacimiento conforme al Artículo 23(2) de la Constitución de 1982 para los hijos nacidos en el extranjero de un padre o una madre que es hondureño por nacimiento: los consulados registran a los solicitantes menores de 21 años, mientras que los adultos de 21 años o más presentan la solicitud directamente ante la Secretaría General del RNP en Honduras.",
          "openWhy": "El Artículo 23(2) de la Constitución de 1982 concede la nacionalidad por derecho de nacimiento (hondureño por nacimiento) a los hijos nacidos en el extranjero cuando al menos uno de los progenitores es hondureño por nacimiento, y el Decreto Interpretativo N.º 13-2001 confirma que un progenitor que nació a su vez en el extranjero puede transmitir esa condición en adelante una vez que acredita legalmente su propia condición de jus sanguinis como hondureño por nacimiento. Conforme al Artículo 28, ningún hondureño por nacimiento puede ser privado de su nacionalidad, y los ciudadanos por derecho de nacimiento conservan la ciudadanía hondureña incluso después de adquirir una nacionalidad extranjera.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "¿Era al menos uno de sus progenitores hondureño por nacimiento (por nacimiento), incluido un progenitor nacido en el extranjero que ha acreditado legalmente su propia condición de hondureño por nacimiento conforme al Decreto N.º 13-2001?",
              "failIf": "no",
              "note": "El Artículo 23(2) restringe la transmisión del derecho de nacimiento en el extranjero estrictamente a los hijos de un padre o una madre hondureños por nacimiento. Los hijos nacidos en el extranjero de un progenitor que obtuvo la nacionalidad hondureña únicamente por naturalización conforme al Artículo 24 tienen vedada la descendencia por derecho de nacimiento y no pueden optar al registro por nacimiento."
            },
            {
              "id": "filing-jurisdiction",
              "text": "¿Tiene usted menos de 21 años?",
              "note": "La edad determina dónde debe presentarse una solicitud, no si existe el derecho de nacimiento. Los consulados hondureños en el extranjero tramitan el registro ordinario de nacimiento para los solicitantes menores de 21 años y remiten esas inscripciones al Registro Nacional de las Personas (RNP) central. Una vez que un solicitante cumple 21 años, la admisión consular ordinaria se cierra: los reclamantes de 21 años o más deben solicitarlo ante la Secretaría General del RNP dentro de Honduras, compareciendo personalmente o actuando a través de un abogado hondureño colegiado autorizado mediante poder (carta poder)."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la reclamación con un certificado de nacimiento extranjero apostillado o legalizado (con una traducción oficial al español autenticada por la SRECI cuando se presente en Honduras) y un certificado de nacimiento hondureño certificado (certificación de acta de nacimiento) que acredite la condición por nacimiento de su progenitor?",
              "dependsIf": "no",
              "note": "Los expedientes de apoyo exigen un certificado de nacimiento extranjero apostillado o legalizado, una traducción oficial al español autenticada por la Secretaría de Relaciones Exteriores y Cooperación Internacional (SRECI) siempre que se presente en Honduras, un certificado de nacimiento hondureño certificado que acredite la condición por nacimiento del progenitor, copias válidas del DNI o pasaporte hondureño del progenitor hondureño, una copia del pasaporte del progenitor extranjero y una petición formal dirigida a los Comisionados del RNP (con carta poder si está representado a los 21 años o más)."
            }
          ]
        }
      ]
    },
    {
      "id": "hungary",
      "name": "Hungría",
      "guide": "hungary.html",
      "routes": [
        {
          "id": "simplified-naturalisation",
          "name": "Naturalización simplificada por descendencia",
          "source": "Guía de Hungría, «Ciudadanía por descendencia: naturalización simplificada y verificación»",
          "summary": "Naturalización simplificada para descendientes de ciudadanos húngaros: sin residencia en Hungría y sin límite generacional, pero con una entrevista en húngaro hablado no negociable y una biografía manuscrita en húngaro. Una vía separada de verificación confirma la ciudadanía ya ostentada por nacimiento, sin entrevista de idioma.",
          "openWhy": "La naturalización simplificada conforme a la Ley LV de 1993 (modificada en 2010) permite que una persona no ciudadana que documente su descendencia de un antepasado que tuvo la ciudadanía húngara se naturalice sin residir en Hungría y sin un límite generacional fijo, siempre que el solicitante pueda conversar en húngaro en la entrevista y presentar una biografía manuscrita en húngaro. Cuando la ciudadanía ya se transmitió por nacimiento a través de una cadena ininterrumpida, la verificación de la ciudadanía húngara (állampolgárság megállapítása) la confirma en su lugar, y no se aplica ninguna entrevista de idioma. Hungría permite la ciudadanía dual y múltiple.",
          "questions": [
            {
              "id": "hungarian-ancestor",
              "text": "¿Tiene usted un antepasado que tuvo la ciudadanía húngara, incluido un antepasado nacido en un territorio que pertenecía al Reino de Hungría antes de los cambios fronterizos posteriores a la Primera Guerra Mundial?",
              "failIf": "no",
              "note": "La naturalización simplificada se aplica a las personas no ciudadanas que pueden documentar su descendencia de un antepasado que tuvo la ciudadanía húngara, incluidos los antepasados nacidos en territorios que pertenecían al Reino de Hungría antes de los cambios fronterizos posteriores a la Primera Guerra Mundial, o que acrediten de manera creíble su origen húngaro. Sin un antepasado de ese tipo, las vías por ascendencia no se abren; la naturalización ordinaria es una vía separada que requiere ocho años de residencia registrada continua en Hungría."
            },
            {
              "id": "unbroken-chain",
              "text": "¿Podría usted ser ya ciudadano húngaro por nacimiento, a través de un padre o abuelo húngaro cuya ciudadanía se transmitió a cada generación sin caducar conforme a las normas históricas de pérdida?",
              "note": "La verificación de la ciudadanía húngara confirma la nacionalidad ya ostentada desde el nacimiento a través de una cadena legal ininterrumpida desde un padre o abuelo húngaro, y como confirma una nacionalidad preexistente en lugar de conceder una naturalización, no se aplica ninguna entrevista de idioma húngaro a los casos de verificación. Que una línea familiar haya permanecido ininterrumpida depende de las normas históricas de nacionalidad vigentes en las fechas de emigración, matrimonio y nacimiento de cada generación: las salidas históricas y las leyes matrimoniales anteriores a 1957 suelen romper la cadena."
            },
            {
              "id": "spoken-hungarian",
              "text": "¿Puede usted mantener una conversación genuina, no guionizada y bidireccional en húngaro con un funcionario consular sobre su vida y su historia familiar, y escribir a mano una breve declaración autobiográfica (önéletrajz) en húngaro?",
              "showIf": {
                "q": "unbroken-chain",
                "is": "no"
              },
              "failIf": "no",
              "note": "El control de idioma en la naturalización simplificada no es negociable: los funcionarios consulares mantienen una conversación bidireccional en húngaro sobre la vida y la historia familiar del solicitante y exigen una declaración autobiográfica manuscrita redactada en húngaro. No se exigen certificados académicos formales de idioma, pero un solicitante que no pueda mantener un intercambio no guionizado en húngaro no superará la admisión, y cuando la cadena de ciudadanía se rompió, la naturalización simplificada es la única vía por ascendencia, de modo que este requisito decide el caso."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar cada generación con registros civiles o eclesiásticos de nacimiento, matrimonio y defunción, extractos de archivo que muestren el estatus húngaro del antepasado y traducciones oficiales al húngaro?",
              "dependsIf": "no",
              "note": "Ambas vías se basan en registros eclesiásticos o civiles históricos de nacimiento, matrimonio y defunción de cada generación, extractos de los registros de archivo que muestren el estatus húngaro del antepasado, traducciones oficiales al húngaro y un expediente de antecedentes penales limpio. Los registros de antepasados de los territorios del Reino de Hungría anteriores a 1920 suelen conservarse en archivos de la actual Eslovaquia, Rumanía, Serbia, Ucrania o Croacia, y los registros vitales incompletos o las grafías no coincidentes detienen la verificación del vínculo ancestral."
            }
          ]
        }
      ]
    },
    {
      "id": "india",
      "name": "India",
      "guide": "../india.html",
      "routes": [
        {
          "id": "oci",
          "name": "Registro como Ciudadano de Ultramar de la India (OCI): un estatus, no una ciudadanía",
          "source": "Guía de India, «Estatus de Ciudadano de Ultramar de la India (OCI) según la Sección 7A»",
          "summary": "Registro como titular de la tarjeta de Ciudadano de Ultramar de la India (OCI) conforme a la Sección 7A de la Ley de Ciudadanía de 1955: un estatus de visa vitalicia de entradas múltiples, no la ciudadanía india. La India prohíbe estrictamente la doble ciudadanía, y en la guía no aparece ninguna vía de ciudadanía por descendencia, matrimonio, residencia o inversión.",
          "openWhy": "A pesar de su nombre, el OCI es un estatus de visa vitalicia de entradas múltiples y no la ciudadanía india: conforme a la Sección 7B, el titular de una tarjeta OCI sigue siendo ciudadano extranjero y no nacional indio, con una amplia paridad con los Indios No Residentes (NRI) en los ámbitos económico, financiero y educativo, pero sin derecho a voto, sin elegibilidad para cargos constitucionales o gubernamentales indios, y con una prohibición expresa de comprar tierras agrícolas, propiedades de plantación o casas de campo en la India. La India prohíbe estrictamente la doble ciudadanía conforme al Artículo 9 de la Constitución y la Sección 9 de la Ley de Ciudadanía, de modo que adquirir una nacionalidad extranjera pone fin a la ciudadanía india. El registro OCI lo administra el Ministerio del Interior (MHA) a través de las misiones diplomáticas indias y el portal oficial OCI Services.",
          "questions": [
            {
              "id": "cat-former-citizen",
              "text": "¿Fue usted ciudadano de la India el 26 de enero de 1950 o después de esa fecha, reunía los requisitos para convertirse en ciudadano de la India el 26 de enero de 1950, o perteneció a un territorio que pasó a formar parte de la India después del 15 de agosto de 1947?",
              "anyOf": "category",
              "note": "La primera categoría de la Sección 7A abarca a los antiguos ciudadanos indios y a la clase de origen con fecha de referencia de 1950. Los antiguos ciudadanos indios que se naturalizaron en el extranjero sin entregar formalmente su antiguo pasaporte indio también enfrentan retrasos de cumplimiento antes de la aprobación del OCI."
            },
            {
              "id": "cat-descendant",
              "text": "¿Es usted hijo, nieto o bisnieto de una persona de esa clase con fecha de referencia de 1950, o un hijo menor cuyos padres son ciudadanos indios (o en el que uno de los padres es ciudadano indio)?",
              "anyOf": "category",
              "note": "La Sección 7A abarca a los descendientes en línea directa hasta los bisnietos, además de los hijos menores que reúnen los requisitos. El estatus OCI nunca se transfiere automáticamente por nacimiento: cada hijo, nieto o bisnieto elegible debe presentar una solicitud individual conforme a la Sección 7A con la prueba generacional completa."
            },
            {
              "id": "cat-spouse",
              "text": "¿Es usted el cónyuge de origen extranjero de un ciudadano indio o de un titular de una tarjeta OCI, cuyo matrimonio ha sido registrado legalmente y ha subsistido de forma continua durante al menos dos años inmediatamente antes de la solicitud?",
              "anyOf": "category",
              "note": "La Sección 7A(1)(d) exige que el matrimonio de un cónyuge extranjero esté registrado legalmente y haya subsistido de forma continua durante al menos dos años completos antes de la presentación; los matrimonios recientes no reúnen los requisitos, y la disolución genera un riesgo de cancelación conforme a la Sección 7D."
            },
            {
              "id": "pakistan-bangladesh-exclusion",
              "text": "¿Es usted, o ha sido alguna vez, ciudadano de Pakistán o Bangladés?",
              "failIf": "yes",
              "note": "La Sección 7A contiene una exclusión legal estricta: ninguna persona que sea o haya sido alguna vez ciudadana de Pakistán o Bangladés (ni las categorías excluidas por ley a través de esos países) es elegible para el registro OCI."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con un pasaporte extranjero vigente y la prueba de la categoría: un pasaporte indio anterior con un certificado de entrega o renuncia (para antiguos ciudadanos), registros civiles de nacimiento que vinculen limpiamente cada generación con el antepasado indio que reúne los requisitos (para descendientes), o un certificado de matrimonio registrado legalmente que pruebe al menos dos años continuos de matrimonio subsistente (para cónyuges)?",
              "dependsIf": "no",
              "note": "Las solicitudes OCI se basan en pasaportes extranjeros vigentes, prueba documental de la antigua ciudadanía india, registros civiles de nacimiento que vinculen cada generación en el caso de las solicitudes de descendientes, certificados de matrimonio registrados en el caso de las solicitudes de cónyuges, y los antiguos folletos PIO cuando se convierte una tarjeta PIO antigua: los antiguos folletos PIO emitidos antes de la fusión de enero de 2015 ya no son válidos para viajes internacionales y deben sustituirse por una tarjeta OCI."
            }
          ],
          "anyGroups": {
            "category": {
              "note": "El registro conforme a la Sección 7A requiere encajar en al menos una categoría: un antiguo ciudadano indio u origen con fecha de referencia de 1950; un hijo, nieto o bisnieto de una persona de ese tipo (o un hijo menor de ciudadanos indios que reúna los requisitos); o un cónyuge de origen extranjero de un ciudadano indio o titular de una tarjeta OCI con un matrimonio registrado que subsista de forma continua durante al menos dos años. Sin una de esas categorías, la guía no identifica ninguna vía OCI, y ninguna vía de ciudadanía india en absoluto."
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
          "name": "Ciudadanía por descendencia y el Registro de Nacimientos en el Extranjero",
          "source": "Guía de Irlanda, «Ciudadanía por descendencia y el Registro de Nacimientos en el Extranjero»",
          "summary": "Ciudadanía irlandesa a través de un padre o abuelo nacido en la isla de Irlanda, incluido el registro en el Registro de Nacimientos en el Extranjero.",
          "openWhy": "Conforme a la Ley de Nacionalidad y Ciudadanía Irlandesa de 1956, un padre nacido en la isla de Irlanda le convierte a usted en ciudadano por nacimiento, y un abuelo nacido en la isla de Irlanda abre la inscripción en el Registro de Nacimientos en el Extranjero. Irlanda permite la doble ciudadanía, por lo que el registro no exige renunciar a una nacionalidad existente conforme a la ley irlandesa.",
          "questions": [
            {
              "id": "parent-born",
              "text": "¿Nació su padre o su madre en la isla de Irlanda (la República de Irlanda o Irlanda del Norte)?",
              "openIf": "yes",
              "note": "Una persona nacida fuera de Irlanda cuyo padre o madre nació en la isla de Irlanda es automáticamente ciudadana irlandesa por nacimiento. En ese caso no se necesita ningún registro de ciudadanía; los registros civiles que le vinculan con el padre o la madre nacido en Irlanda establecen el derecho directamente."
            },
            {
              "id": "grandparent-born",
              "text": "¿Nació al menos uno de sus abuelos en la isla de Irlanda?",
              "openIf": "yes",
              "note": "Cuando tanto usted como su padre o madre vinculante nacieron fuera de Irlanda pero un abuelo nació en la isla de Irlanda, usted puede obtener la inscripción en el Registro de Nacimientos en el Extranjero que mantiene el Departamento de Asuntos Exteriores. La ciudadanía corre desde la fecha de registro en adelante, no desde el nacimiento."
            },
            {
              "id": "great-grandparent-born",
              "text": "¿Nació al menos uno de sus bisabuelos en la isla de Irlanda?",
              "showIf": {
                "q": "grandparent-born",
                "is": "no"
              },
              "failIf": "no",
              "note": "Más allá de la generación de los abuelos, la vía del Registro de Nacimientos en el Extranjero solo funciona cuando el padre o la madre intermedio ya estaba inscrito en el Registro antes de que naciera la siguiente generación."
            },
            {
              "id": "parent-registered-first",
              "text": "¿Estaba su padre o su madre inscrito en el Registro de Nacimientos en el Extranjero antes de que usted naciera?",
              "showIf": {
                "q": "great-grandparent-born",
                "is": "yes"
              },
              "failIf": "no",
              "note": "El Registro de Nacimientos en el Extranjero confiere la ciudadanía solo desde la fecha en que se anota la inscripción, no de forma retroactiva. Un hijo nacido antes de la fecha de inscripción del padre o la madre queda fuera de la cadena de descendencia: la guía señala esta como la forma más común en que fracasan las solicitudes irlandesas."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar cada vínculo de la cadena con registros civiles completos en formato extenso: certificados de nacimiento, certificados de matrimonio cuando cambiaron los apellidos y certificados de defunción cuando un antepasado ha fallecido?",
              "dependsIf": "no",
              "note": "Los expedientes de descendencia dependen de los registros civiles completos en formato extenso de cada vínculo de la cadena que conecta al antepasado nacido en Irlanda, a través de cada padre o madre intermedio, con usted, respaldados por documentos de identidad vigentes y prueba de la dirección de residencia."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalización por matrimonio o unión civil",
          "source": "Guía de Irlanda, «Naturalización por matrimonio o unión civil»",
          "summary": "Una vía de naturalización abreviada para cónyuges y parejas civiles de ciudadanos irlandeses que residen en la isla de Irlanda: tres años de matrimonio y tres años de residencia computable.",
          "openWhy": "La Ley de Nacionalidad y Ciudadanía Irlandesa de 1956 establece una vía de naturalización abreviada para cónyuges y parejas civiles de ciudadanos irlandeses que residen en la isla de Irlanda: al menos tres años de matrimonio o unión civil, convivencia como pareja, y tres años de residencia computable en la isla de Irlanda (que incluye de manera singular la residencia en Irlanda del Norte además de la República de Irlanda) dentro de los cinco años anteriores a la solicitud, con los últimos doce meses inmediatamente anteriores a la solicitud pasados en residencia continua en la isla. Los solicitantes también deben tener la intención de seguir residiendo en la isla y cumplir los requisitos de buena conducta.",
          "questions": [
            {
              "id": "residence-island",
              "text": "¿Ha acumulado usted tres años de residencia computable en la isla de Irlanda (la República o Irlanda del Norte) dentro de los cinco años anteriores a la solicitud, incluidos los últimos doce meses de forma continua?",
              "failIf": "no",
              "note": "Estar casado con un ciudadano irlandés no confiere la ciudadanía automáticamente y no abre una vía consular de naturalización desde el extranjero. El requisito legal exige tres años de residencia computable en la isla de Irlanda dentro de los cinco años anteriores a la solicitud, y dentro de ese total los últimos doce meses inmediatamente anteriores a la solicitud deben ser de residencia continua en la isla de Irlanda."
            },
            {
              "id": "married-three-years",
              "text": "¿Ha estado usted casado con su cónyuge ciudadano irlandés, o en una unión civil reconocida con él, durante al menos tres años, viviendo juntos como pareja?",
              "failIf": "no",
              "note": "El requisito legal exige al menos tres años de matrimonio o unión civil y convivencia como pareja, junto con el requisito de residencia."
            },
            {
              "id": "intention-character",
              "text": "¿Tiene usted la intención de seguir residiendo en la isla de Irlanda y puede cumplir los requisitos de buena conducta?",
              "dependsIf": "no",
              "note": "Los solicitantes deben tener la intención de seguir residiendo en la isla y cumplir los requisitos de buena conducta. Los registros de respaldo consisten en el certificado civil de matrimonio o de unión civil, la prueba de la ciudadanía irlandesa del cónyuge, la prueba documental de la convivencia, los permisos de residencia y la prueba del cómputo de días a lo largo de los años que reúnen los requisitos, y los registros de cumplimiento policial y fiscal."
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
          "name": "Estatus para cónyuges de ciudadanos israelíes (Proceso Gradual)",
          "source": "Guía de Israel, «Estatus para cónyuges de ciudadanos israelíes (Proceso Gradual)»",
          "summary": "El Proceso Gradual (Halich Medorag) de varios años de PIBA para el cónyuge extranjero de un ciudadano israelí que no reúne por sí mismo los requisitos de la Ley del Retorno: autorización de entrada anticipada, una etapa preliminar B/1 y después cuatro años con un permiso de residencia temporal A/5 con el centro de vida de la pareja en Israel.",
          "openWhy": "Cuando un ciudadano extranjero se casa con un ciudadano israelí y no reúne por sí mismo los requisitos de la Ley del Retorno, la vía es el Proceso Gradual (Halich Medorag) de la Autoridad de Población e Inmigración, que se solicita dentro de Israel con una autorización de entrada anticipada obtenida antes de que el cónyuge extranjero viaje. Para las parejas legalmente casadas, por lo general dura unos cuatro años y medio una vez aprobado: una etapa preliminar de unos seis meses con una visa de trabajo B/1 (que no cuenta para el cómputo principal), y después cuatro años con una visa de residencia temporal A/5 que lleva un número de identidad israelí, autorización de trabajo y cobertura sanitaria nacional. Al cumplir las normas de presencia (residir en Israel durante al menos tres de los cuatro años A/5, con los dos últimos años continuos), el cónyuge extranjero puede optar por la ciudadanía israelí o la residencia permanente.",
          "questions": [
            {
              "id": "law-of-return",
              "text": "¿Reúne usted por sí mismo los requisitos de la Ley del Retorno, por ejemplo, como judío, hijo o nieto de un judío, o cónyuge de uno de ellos?",
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "El Proceso Gradual es la vía para el cónyuge extranjero de un ciudadano israelí que no reúne por sí mismo los requisitos de la Ley del Retorno. La Sección 4A extiende los derechos de oleh a un hijo de un judío, un nieto de un judío, el cónyuge de un judío y los cónyuges de los hijos y nietos de un judío, excluyendo a toda persona que fue judía y cambió voluntariamente de religión. Si esto le describe a usted, la Ley del Retorno es la vía principal y la elegibilidad la evalúa la Agencia Judía o Nativ y la finalizan las autoridades israelíes: un despacho debe identificar qué vía se aplica."
            },
            {
              "id": "legally-married",
              "text": "¿Está usted legalmente casado con un ciudadano israelí?",
              "failIf": "no",
              "note": "El Proceso Gradual descrito en la guía es para parejas legalmente casadas. El matrimonio con un ciudadano israelí nunca concede la ciudadanía inmediata o automática, y el proceso no puede completarse desde el extranjero como una presentación consular rápida."
            },
            {
              "id": "entry-center-of-life",
              "text": "¿Puede usted obtener la autorización de entrada anticipada y llevar a cabo el proceso dentro de Israel, manteniendo su centro de vida (merkaz hayim) en Israel durante todo el proceso: una etapa preliminar inicial de unos seis meses con una visa de trabajo B/1, seguida de cuatro años con un permiso de residencia temporal A/5?",
              "failIf": "no",
              "note": "Se requiere la autorización de entrada anticipada antes de que un cónyuge extranjero viaje a Israel para iniciar la vía, y la pareja presenta la solicitud dentro de Israel a través de PIBA. La etapa preliminar B/1 no cuenta para el cómputo principal de residencia A/5 de cuatro años, y durante esos años PIBA verifica que la pareja mantiene su centro de vida dentro de Israel."
            },
            {
              "id": "presence",
              "text": "¿Puede usted cumplir las normas de presencia física: residir en Israel durante al menos tres de los cuatro años A/5, con los dos últimos años continuos?",
              "dependsIf": "no",
              "note": "La ciudadanía o la residencia permanente al final del Proceso Gradual depende de cumplir esas normas de presencia a lo largo de los cuatro años A/5."
            },
            {
              "id": "genuine-marriage-records",
              "text": "¿Puede usted documentar una vida compartida genuina y continua en Israel (registros apostillados de nacimiento, matrimonio y de soltería anterior o divorcio traducidos al hebreo, certificados de antecedentes policiales, contratos de alquiler, extractos de servicios públicos, registros bancarios conjuntos, correspondencia y declaraciones juradas personales) y pasar las entrevistas conjuntas y separadas de PIBA y sus auditorías periódicas?",
              "dependsIf": "no",
              "note": "Durante los años A/5, PIBA realiza entrevistas conjuntas y separadas y auditorías periódicas para verificar que el matrimonio es genuino y que el centro de vida de la pareja sigue en Israel; las categorías de registros de respaldo de la pregunta son la lista de pruebas de la guía para esa verificación."
            }
          ]
        }
      ]
    },
    {
      "id": "italy",
      "name": "Italia",
      "guide": "italy.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (iure sanguinis)",
          "source": "Guía de Italia, «Ciudadanía por descendencia (iure sanguinis)»",
          "summary": "Reconocimiento de la ciudadanía italiana por descendencia conforme a la Ley 91/1992, modificada por la Ley 74/2025, que insertó el Artículo 3-bis y restringió las solicitudes de los ciudadanos duales nacidos en el extranjero.",
          "openWhy": "Conforme a la Ley 91/1992 modificada, una persona nacida en el extranjero que posee otra ciudadanía es reconocida por descendencia solo a través de las pruebas del Artículo 3-bis: un padre o abuelo que tuvo exclusivamente la ciudadanía italiana, un padre italiano que residió legalmente en Italia durante al menos dos años consecutivos antes del nacimiento, o una solicitud, una cita consular confirmada o una demanda judicial iniciada a más tardar el 27 de marzo de 2025, y la línea no debe haber sido cortada por la naturalización de un antepasado antes del nacimiento de la siguiente generación.",
          "questions": [
            {
              "id": "pre-cutoff-filing",
              "text": "¿Inició usted una solicitud, obtuvo una cita consular confirmada o presentó una demanda ante un tribunal italiano para el reconocimiento a más tardar el 27 de marzo de 2025?",
              "anyOf": "article-3bis",
              "note": "Una solicitud, una cita consular confirmada o una demanda ante un tribunal italiano iniciada a más tardar el 27 de marzo de 2025 mantiene una solicitud bajo las normas anteriores a la reforma."
            },
            {
              "id": "exclusive-parent-grandparent",
              "text": "¿Tuvo su padre o su abuelo exclusivamente la ciudadanía italiana, es decir, ninguna otra nacionalidad al mismo tiempo?",
              "anyOf": "article-3bis",
              "note": "Un padre o abuelo que tuvo (o tuvo al fallecer) exclusivamente la ciudadanía italiana cumple una de las pruebas del Artículo 3-bis."
            },
            {
              "id": "parent-residence",
              "text": "¿Vivió su padre italiano legal y continuamente en Italia durante al menos dos años consecutivos antes de que usted naciera?",
              "anyOf": "article-3bis",
              "note": "Un padre italiano que residió legal y continuamente en Italia durante al menos dos años consecutivos después de adquirir la ciudadanía y antes del nacimiento del hijo cumple una de las pruebas del Artículo 3-bis."
            },
            {
              "id": "naturalization-break",
              "text": "¿Se naturalizó voluntariamente algún antepasado de su línea en otro país antes de que naciera la siguiente generación de su línea?",
              "failIf": "yes",
              "note": "La naturalización extranjera voluntaria de un antepasado antes del nacimiento de la siguiente generación cortó la transmisión de la ciudadanía italiana. Esto se aplica incluso a las presentaciones anteriores al 27 de marzo de 2025 y a los linajes que por lo demás reúnen los requisitos, y las búsquedas incompletas en los archivos de naturalización descarrilan con frecuencia los expedientes."
            }
          ],
          "anyGroups": {
            "article-3bis": {
              "note": "Para un ciudadano dual nacido en el extranjero, el Artículo 3-bis de la Ley 91/1992 (insertado por la Ley 74/2025 y confirmado por la Sentencia 63/2026 del Tribunal Constitucional) permite el reconocimiento solo si al menos una de estas condiciones es verdadera: una solicitud, cita o presentación judicial previa al 27 de marzo de 2025; un padre o abuelo que tuvo exclusivamente la ciudadanía italiana; o un padre italiano que vivió legalmente en Italia durante al menos dos años consecutivos antes de su nacimiento. Ninguna de las tres recibió una respuesta afirmativa."
            }
          }
        },
        {
          "id": "marriage",
          "name": "Ciudadanía por matrimonio (iure matrimonii)",
          "source": "Guía de Italia, «Ciudadanía por matrimonio (iure matrimonii)»",
          "summary": "Ciudadanía por matrimonio conforme al Artículo 5 de la Ley 91/1992: tres años de matrimonio en el extranjero o dos años de residencia legal en Italia, reducidos a la mitad cuando la pareja tiene hijos menores.",
          "openWhy": "El Artículo 5 de la Ley 91/1992 permite que el cónyuge extranjero de un ciudadano italiano presente la solicitud después de tres años de matrimonio cuando vive en el extranjero, o dos años de residencia legal en Italia después de casarse; ambos períodos se reducen a la mitad (a dieciocho meses en el extranjero o un año en Italia) si la pareja tiene hijos menores en común. El matrimonio debe permanecer legalmente intacto y sin separación hasta que se emita el decreto, y las condiciones legales incluyen un dominio certificado del italiano de nivel B1, antecedentes penales limpios, la transcripción del matrimonio extranjero en el registro civil de un municipio italiano y, para las parejas que residen en el extranjero, un registro AIRE vigente del cónyuge italiano.",
          "questions": [
            {
              "id": "duration",
              "text": "¿Ha estado usted casado con su cónyuge ciudadano italiano durante al menos tres años viviendo en el extranjero, o ha vivido legalmente en Italia durante al menos dos años después del matrimonio, o la mitad de esos períodos (dieciocho meses en el extranjero, un año en Italia) si tienen hijos menores en común?",
              "failIf": "no",
              "note": "El Artículo 5 permite que el cónyuge extranjero presente la solicitud después de tres años de matrimonio cuando vive en el extranjero, o dos años de residencia legal en Italia después de casarse. Ambos períodos se reducen a la mitad (a dieciocho meses en el extranjero o un año en Italia) si la pareja tiene hijos menores en común."
            },
            {
              "id": "marriage-intact",
              "text": "¿Sigue su matrimonio legalmente intacto, sin separación, y se espera que siga así hasta que se emita el decreto de ciudadanía?",
              "failIf": "no",
              "note": "El matrimonio debe permanecer legalmente intacto y sin separación hasta que se emita el decreto."
            },
            {
              "id": "b1-italian",
              "text": "¿Puede usted acreditar un dominio certificado del italiano de nivel B1?",
              "dependsIf": "no",
              "note": "Las condiciones legales para la ciudadanía por matrimonio incluyen un dominio certificado del italiano de nivel B1."
            },
            {
              "id": "transcription-aire",
              "text": "¿Ha sido transcrito su matrimonio extranjero en el registro civil de un municipio italiano y, si vive en el extranjero, está vigente el registro AIRE de su cónyuge italiano?",
              "dependsIf": "no",
              "note": "Las condiciones legales incluyen la transcripción del matrimonio extranjero en el registro civil de un municipio italiano. Las parejas que residen en el extranjero también deben mantener vigente el registro AIRE del cónyuge italiano."
            },
            {
              "id": "criminal-record",
              "text": "¿Puede usted aportar certificados de antecedentes penales limpios de su país de origen y de cada país donde ha residido desde los catorce años?",
              "dependsIf": "no",
              "note": "Las condiciones legales incluyen certificados de antecedentes penales limpios de los países de origen y de residencia desde los catorce años."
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
          "name": "Registro como ciudadano por matrimonio (Formulario R1)",
          "source": "Guía de Jamaica, «Registro como ciudadano por matrimonio»",
          "summary": "Registro como ciudadano jamaicano por matrimonio mediante el Formulario R1 a través de PICA, para esposos y esposas de ciudadanos jamaicanos: no se indica ninguna duración mínima del matrimonio ni residencia previa en Jamaica, con tasas publicadas de JMD $50,000 si se presenta localmente o USD $300 si se presenta en el extranjero.",
          "openWhy": "El matrimonio con un ciudadano jamaicano hace que un cónyuge sea elegible para solicitar el registro como ciudadano por matrimonio: no confiere la ciudadanía automáticamente en la fecha de la boda. Desde la enmienda constitucional de 1993 sobre igualdad de género, tanto los esposos como las esposas presentan la solicitud mediante el Formulario R1, por duplicado, directamente en las oficinas de PICA en Jamaica o a través de una sede diplomática o consular jamaicana en el extranjero; no se requiere residencia previa en Jamaica, y Jamaica permite la doble ciudadanía. Las tasas publicadas son de JMD $50,000 cuando se presenta localmente en PICA o de USD $300 cuando se presenta en el extranjero a través de las embajadas y consulados jamaicanos en Estados Unidos.",
          "questions": [
            {
              "id": "spouse-jamaican",
              "text": "¿Está usted casado con un ciudadano jamaicano?",
              "failIf": "no",
              "note": "El registro por matrimonio está abierto al esposo o la esposa de un ciudadano jamaicano, y la guía no indica ninguna duración mínima del matrimonio para el Formulario R1. El matrimonio por sí solo confiere elegibilidad para solicitar, no la ciudadanía en sí."
            },
            {
              "id": "police-record",
              "text": "¿Puede usted obtener un certificado de antecedentes policiales de su país de residencia emitido en los últimos seis meses?",
              "dependsIf": "no",
              "note": "El expediente del Formulario R1 requiere un certificado de antecedentes policiales reciente, emitido dentro de los seis meses anteriores, del país de residencia del solicitante; un certificado más antiguo no cumple el requisito indicado."
            },
            {
              "id": "dossier",
              "text": "¿Puede usted reunir el expediente completo del Formulario R1: la solicitud por duplicado, un certificado de matrimonio original o certificado, los certificados de nacimiento originales y los pasaportes válidos de ambos cónyuges, dos fotografías de pasaporte certificadas y una carta de presentación formal dirigida al Ministro de Seguridad Nacional y Justicia?",
              "dependsIf": "no",
              "note": "Un expediente completo de matrimonio del Formulario R1 contiene exactamente esos elementos, presentado en PICA en Jamaica (JMD $50,000) o a través de una embajada o consulado jamaicano en el extranjero (USD $300 en Estados Unidos). Las diferencias de nombre entre los registros de nacimiento y de matrimonio necesitan certificados de matrimonio oficiales o escrituras de cambio de nombre (deed polls) que vinculen cada cambio, o la solicitud se detiene."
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
          "name": "Registro por filiación (Artículo 6)",
          "source": "Guía de Kosovo, «Descendencia: registro de nacimiento del Artículo 6 y naturalización de la diáspora del Artículo 15»",
          "summary": "Registro de nacimiento conforme al Artículo 6 de la Ley N.º 10/L-023 para los hijos nacidos de al menos un padre ciudadano de Kosovo: el registro ordinario se aplica hasta los 18 años (ampliado a los 23 solo cuando el hijo quedaría en caso contrario apátrida), con el consentimiento escrito de ambos padres cuando uno de ellos es ciudadano extranjero.",
          "openWhy": "El Artículo 6 de la Ley N.º 10/L-023 sobre la Ciudadanía de la República de Kosovo (publicada el 6 de mayo de 2026) abarca a los hijos nacidos de al menos un padre ciudadano de Kosovo, así como a los hijos con derecho a registrarse cuando un padre tenía el estatus de residente permanente adquirido por origen. Las solicitudes pueden presentarse a través de las misiones diplomáticas o consulares de Kosovo en el extranjero o directamente ante el Ministerio del Interior y la Agencia de Registro Civil en Kosovo, y el Artículo 4 permite la ciudadanía múltiple plena.",
          "questions": [
            {
              "id": "parent-kosovar",
              "text": "¿Era al menos uno de sus padres ciudadano de Kosovo (o tenía el estatus de residente permanente en Kosovo adquirido por origen) cuando usted nació?",
              "failIf": "no",
              "note": "La adquisición por filiación conforme al Artículo 6 abarca a los hijos nacidos de al menos un padre ciudadano de Kosovo (Artículo 6(1)) y a los hijos con derecho a registrarse cuando un padre tenía el estatus de residente permanente adquirido por origen (Artículo 6(2)). Sin un padre de ese tipo, el fundamento de descendencia restante de la guía es la naturalización de la diáspora del Artículo 15 o el Artículo 31, no el registro del Artículo 6."
            },
            {
              "id": "under-18",
              "text": "¿Tiene usted menos de 18 años, o menos de 23 y quedaría en caso contrario apátrida?",
              "showIf": {
                "q": "parent-kosovar",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "El registro ordinario del Artículo 6 se aplica mientras la persona sigue siendo un menor de menos de 18 años, con una ampliación hasta los 23 años exclusivamente cuando la persona quedaría en caso contrario apátrida. El registro de nacimientos en el extranjero conforme al Artículo 6 se cierra en ese límite; los adultos y descendientes que no fueron registrados por filiación durante la infancia pueden en cambio reunir los requisitos para la naturalización de la diáspora conforme al Artículo 15: un despacho debe comprobar qué fundamento se ajusta."
            },
            {
              "id": "consents",
              "text": "Cuando uno de los padres es ciudadano extranjero, ¿pueden ambos padres dar su consentimiento por escrito y, si usted tiene entre 14 y 18 años, puede usted también dar su propio consentimiento personal por escrito?",
              "showIf": {
                "q": "parent-kosovar",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Cuando un hijo nace fuera de Kosovo de un padre kosovar y un padre extranjero, el Artículo 6(3) impone estrictas salvaguardas de consentimiento: ambos padres deben dar su consentimiento por escrito, y todo hijo de entre 14 y 18 años también debe aportar su consentimiento personal por escrito. Una presentación unilateral de uno de los padres se detiene. Los registros del Artículo 6 también requieren la prueba de la ciudadanía de Kosovo del padre o de la residencia permanente por origen en el momento del nacimiento del hijo y el certificado de nacimiento extranjero apostillado o legalizado con traducción."
            }
          ]
        },
        {
          "id": "article-15",
          "name": "Naturalización de la diáspora (Artículo 15)",
          "source": "Guía de Kosovo, «Descendencia: registro de nacimiento del Artículo 6 y naturalización de la diáspora del Artículo 15»",
          "summary": "Naturalización de la diáspora conforme al Artículo 15 de la Ley N.º 10/L-023 para emigrantes nacidos en Kosovo y sus descendientes directos que viven legalmente en el extranjero, exentos de los requisitos ordinarios de residencia permanente en el país del Artículo 10, pero con la exigencia de relaciones familiares o económicas continuas y documentadas con Kosovo.",
          "openWhy": "El Artículo 15 de la Ley N.º 10/L-023, leído junto con la definición legal de diáspora del Artículo 1(1.9), permite que una persona que mantiene un domicilio o residencia legal fuera de Kosovo, y que prueba su nacimiento personal en Kosovo o su descendencia directa de una persona nacida en Kosovo, combinado con relaciones familiares o económicas continuas con Kosovo, se naturalice sin los requisitos ordinarios de residencia permanente en el país del Artículo 10. El Artículo 4 permite la ciudadanía múltiple plena. Tenga en cuenta el límite práctico que señala la guía: Kosovo no está reconocido diplomáticamente por Serbia, Rusia, China y varios estados adicionales, incluidos cinco estados miembros de la Unión Europea, y los países que no lo reconocen no aceptan un pasaporte de Kosovo para la entrada fronteriza.",
          "questions": [
            {
              "id": "born-or-descendant",
              "text": "¿Nació usted en Kosovo, o es usted descendiente directo de una persona nacida en Kosovo?",
              "failIf": "no",
              "note": "La definición de diáspora del Artículo 1(1.9) requiere la prueba del nacimiento personal en Kosovo o de la descendencia directa de una persona nacida en Kosovo. Sin uno de esos elementos, la guía no identifica ninguna vía de diáspora."
            },
            {
              "id": "lawful-abroad-and-ties",
              "text": "¿Mantiene usted un domicilio o residencia legal fuera de Kosovo, y puede documentar relaciones familiares o económicas continuas con Kosovo?",
              "failIf": "no",
              "note": "El Artículo 1(1.9) y el Artículo 15 exigen más que el certificado de nacimiento en Kosovo de un antepasado: los solicitantes de la diáspora deben acreditar el domicilio legal en el extranjero junto con vínculos familiares o económicos continuos y verificables con Kosovo, además de antecedentes limpios. Solicitar sin documentar relaciones familiares o económicas activas es uno de los modos de fracaso señalados en la guía."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con la prueba del registro civil del nacimiento en Kosovo suyo o de su antepasado directo, una cadena de linaje ininterrumpida, prueba de su residencia legal en el extranjero y certificados de antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "Las peticiones de la diáspora del Artículo 15 requieren la prueba del registro civil del nacimiento en Kosovo del solicitante o del antepasado directo, una cadena de linaje ininterrumpida, prueba de la residencia legal en el extranjero, prueba documental de vínculos familiares o económicos activos con Kosovo y certificados de antecedentes penales limpios."
            }
          ]
        },
        {
          "id": "article-31",
          "name": "Antiguos residentes permanentes de la RFSY y descendientes (Artículo 31)",
          "source": "Guía de Kosovo, «Descendencia: registro de nacimiento del Artículo 6 y naturalización de la diáspora del Artículo 15»",
          "summary": "El fundamento legal específico del Artículo 31 de la Ley N.º 10/L-023 para las personas que tenían residencia permanente en Kosovo como ciudadanos de la antigua RFSY el 1 de enero de 1998, junto con sus descendientes directos.",
          "openWhy": "La Ley N.º 10/L-023 conserva un fundamento legal específico en el Artículo 31 para las personas que tenían residencia permanente en Kosovo como ciudadanos de la antigua República Federativa Socialista de Yugoslavia (RFSY) el 1 de enero de 1998, junto con sus descendientes directos. Los solicitantes pueden presentar la solicitud a través de las misiones diplomáticas o consulares de Kosovo en el extranjero o directamente ante el Ministerio del Interior y la Agencia de Registro Civil en Kosovo, y el Artículo 4 permite la ciudadanía múltiple plena.",
          "questions": [
            {
              "id": "sfrj-1998-resident",
              "text": "¿Tenía usted, o su antepasado directo, residencia permanente en Kosovo como ciudadano de la antigua RFSY el 1 de enero de 1998?",
              "failIf": "no",
              "note": "El Artículo 31 es un fundamento específico para las personas que tenían residencia permanente en Kosovo como antiguos ciudadanos de la RFSY el 1 de enero de 1998 y sus descendientes directos. Sin ese anclaje de residencia permanente de 1998, los fundamentos de descendencia de la guía son el registro del Artículo 6 y la naturalización de la diáspora del Artículo 15."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la residencia permanente de 1998 y, en el caso de una solicitud de descendiente, la línea directa ininterrumpida desde ese residente, con registros civiles verificables?",
              "dependsIf": "no",
              "note": "En todas las categorías de descendencia de la guía, la preparación documental se centra en registros civiles verificables que prueben el estatus que reúne los requisitos y cada vínculo generacional; qué registros históricos sobreviven para una solicitud de residencia de 1998 es un hecho que un despacho debe comprobar."
            }
          ]
        }
      ]
    },
    {
      "id": "kyrgyzstan",
      "name": "Kirguistán",
      "guide": "../kyrgyzstan.html",
      "routes": [
        {
          "id": "parental",
          "name": "Ciudadanía por filiación y naturalización simplificada (Artículos 12 y 14(1))",
          "source": "Guía de Kirguistán, «Descendencia: repatriación étnica kairylman y nacionalidad por filiación»",
          "summary": "Ciudadanía kirguisa al nacer conforme al Artículo 12 de la Ley N.º 70 para un hijo nacido de padres ciudadanos kirguisos o de un único padre ciudadano kirguís, independientemente del lugar de nacimiento, y naturalización simplificada conforme al Artículo 14(1) para ciudadanos extranjeros adultos con al menos un padre ciudadano kirguís, con el período de residencia reducido a un año.",
          "openWhy": "Conforme al Artículo 12 de la Ley N.º 70, de 21 de mayo de 2007, un hijo nacido de padres ciudadanos kirguisos o de un único padre ciudadano kirguís adquiere la ciudadanía kirguisa al nacer, independientemente del lugar de nacimiento o de otra nacionalidad, excepto cuando el hijo posee la ciudadanía de un estado fronterizo con Kirguistán. Los ciudadanos extranjeros adultos de 18 años o más que tienen al menos un padre ciudadano kirguís reúnen los requisitos para la naturalización simplificada conforme al Artículo 14(1), que reduce el período de residencia a un año.",
          "questions": [
            {
              "id": "parent-kyrgyz",
              "text": "¿Tiene usted al menos un padre que es ciudadano kirguís?",
              "failIf": "no",
              "note": "La descendencia directa por filiación se rige por los Artículos 12 y 14(1) de la Ley N.º 70 y discurre a través de un padre ciudadano kirguís. Sin uno, la vía de descendencia restante de la guía es la repatriación de personas de etnia kirguisa conforme al Artículo 14(2), que depende del origen étnico kirguiso documentado y no de un padre ciudadano."
            },
            {
              "id": "border-state-bar",
              "text": "¿Posee usted la ciudadanía de un estado fronterizo con Kirguistán: Kazajistán, Uzbekistán, Tayikistán o China?",
              "failIf": "yes",
              "note": "Conforme a los Artículos 22(2)(1) y 26(2) de la Ley N.º 70, la doble ciudadanía con estados fronterizos (Kazajistán, Uzbekistán, Tayikistán y China) está prohibida y genera la pérdida automática de la nacionalidad kirguisa, y la adquisición al nacer del Artículo 12 no se aplica cuando el hijo posee la ciudadanía de un estado fronterizo. Los ciudadanos de estados no fronterizos pueden tener doble nacionalidad en la práctica, aunque el Artículo 6(1) trata a los ciudadanos duales únicamente como ciudadanos kirguisos dentro de Kirguistán."
            },
            {
              "id": "adult-one-year-residence",
              "text": "Si usted es un adulto (18 años o más) que se apoya en el Artículo 14(1) en lugar de la ciudadanía al nacer conforme al Artículo 12, ¿puede completar el período de residencia reducido de un año en Kirguistán con el registro de residencia?",
              "dependsIf": "no",
              "note": "La naturalización simplificada del Artículo 14(1) para los hijos adultos de ciudadanos kirguisos reduce el período de residencia a un año y requiere la prueba de la ciudadanía kirguisa del padre, los registros de nacimiento y de identidad, y el registro de residencia."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con la prueba de la ciudadanía kirguisa de su padre y sus propios registros de nacimiento y de identidad?",
              "dependsIf": "no",
              "note": "El Artículo 14(1) requiere la prueba de la ciudadanía kirguisa del padre, los registros de nacimiento y de identidad, y el registro de residencia."
            }
          ]
        },
        {
          "id": "kairylman",
          "name": "Repatriación de personas de etnia kirguisa (kairylman, Artículo 14(2))",
          "source": "Guía de Kirguistán, «Descendencia: repatriación étnica kairylman y nacionalidad por filiación»",
          "summary": "Admisión simplificada a la ciudadanía conforme al Artículo 14(2) de la Ley N.º 70 para ciudadanos extranjeros y personas apátridas de origen étnico kirguiso documentado, mediante el estatus temporal de retornado kairylman conforme a la Ley N.º 175: requisito de residencia previa cero y exención de las tasas estatales y consulares, con una prueba documental estricta de la etnicidad y prohibiciones de doble ciudadanía con estados fronterizos.",
          "openWhy": "Para los ciudadanos extranjeros y las personas apátridas de origen étnico kirguiso, la Ley N.º 175, de 26 de noviembre de 2007, establece el estatus temporal de retornado kairylman (acreditado por un udostoverenie kairylmana, o certificado kairylman), que proporciona identidad legal, garantías sociales y fundamento para el registro de residencia en Kirguistán. Poseer el estatus documentado de etnia kirguisa abre entonces la admisión simplificada a la ciudadanía conforme al Artículo 14(2) de la Ley N.º 70, con un requisito de residencia previa cero y una exención total de las tasas estatales y consulares. En la ley no aparece ningún límite numérico fijo de generaciones, siempre que la cadena civil documental confirme el origen étnico kirguiso.",
          "questions": [
            {
              "id": "ethnicity-documented",
              "text": "¿Puede usted probar el origen étnico kirguiso con registros del registro civil (suyos, de sus padres o de parientes cercanos: extractos de nacimiento, matrimonio o civiles) que registren explícitamente la nacionalidad étnica kirguisa?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "La prueba de la nacionalidad étnica kirguisa es estrictamente documental conforme al Decreto Presidencial N.º 174 y las normas relacionadas: llevar un apellido kirguiso o hablar kirguís no es suficiente por sí solo, y un apellido o el kirguís hablado no pueden sustituir a los registros del registro civil que indiquen la etnicidad. Qué registros existen en el caso de su familia es un hecho que un despacho debe comprobar."
            },
            {
              "id": "kairylman-certificate",
              "text": "¿Puede usted obtener el certificado temporal kairylman conforme a la Ley N.º 175 (emitido de forma independiente a partir de los 18 años; los menores de 18 se inscriben en el certificado de uno de los padres) como su documento de identidad y fundamento para el registro de residencia en Kirguistán?",
              "dependsIf": "no",
              "note": "Las personas de etnia kirguisa que se reasientan en Kirguistán necesitan el certificado temporal kairylman como su documento principal de identidad y fundamento legal para el registro de residencia; intentar omitir el estatus kairylman al presentar la solicitud en el país detiene el trámite administrativo."
            },
            {
              "id": "border-state-bar",
              "text": "¿Posee usted la ciudadanía de un estado fronterizo con Kirguistán: Kazajistán, Uzbekistán, Tayikistán o China?",
              "failIf": "yes",
              "note": "Los ciudadanos de los cuatro estados fronterizos tienen prohibida la doble ciudadanía conforme al Artículo 22(2) y pierden la nacionalidad kirguisa conforme al Artículo 26(2) si adquieren la nacionalidad de un estado fronterizo. Los solicitantes de estados no fronterizos enfrentan en cambio un matiz distinto: el Artículo 14(2) estipula que las personas de etnia kirguisa son admitidas sin salida formal previa de la ciudadanía extranjera sobre la base de una solicitud escrita que indica la renuncia a la ciudadanía del otro estado. Aunque esa redacción kirguisa de la solicitud escrita no pone fin por sí sola a la ciudadanía estadounidense conforme a la ley de Estados Unidos, los solicitantes deben comprender tanto ese texto legal como el Artículo 6(1), conforme al cual las autoridades kirguisas reconocen solo la ciudadanía kirguisa dentro del país."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la presentación con los registros de etnicidad del registro civil, un pasaporte extranjero válido con traducción notarial, el certificado kairylman y el consentimiento escrito notarial de todo menor de entre 14 y 18 años incluido en la presentación?",
              "dependsIf": "no",
              "note": "Los solicitantes presentan registros del registro civil que registren explícitamente la nacionalidad étnica kirguisa, un pasaporte extranjero válido con traducción notarial, el certificado kairylman y el consentimiento escrito notarial de todo menor de entre 14 y 18 años incluido en la solicitud de ciudadanía."
            }
          ]
        }
      ]
    },
    {
      "id": "latvia",
      "name": "Letonia",
      "guide": "latvia.html",
      "routes": [
        {
          "id": "exile-descent",
          "name": "Registro de descendientes de exiliados (ciudadanos anteriores a 1940)",
          "source": "Guía de Letonia, «Ciudadanía por descendencia y registro de exiliados anterior a 1940»",
          "summary": "Registro como exiliado letón o descendiente de un exiliado letón conforme a la Ley de Ciudadanía, para linajes vinculados a ciudadanos de la República de Letonia el 17 de junio de 1940 que huyeron, fueron deportados o no pudieron regresar entre el 17 de junio de 1940 y el 4 de mayo de 1990: sin residencia en Letonia, sin exámenes de idioma ni de la Constitución, y con doble ciudadanía sin restricciones para esta categoría.",
          "openWhy": "Conforme a la Ley de Ciudadanía de Letonia, administrada por la Oficina de Asuntos de Ciudadanía y Migración (PMLP), los descendientes de exiliados que reúnen los requisitos pueden registrar la ciudadanía letona sin residir en Letonia y sin rendir los exámenes de idioma letón ni de la Constitución. De forma única dentro de la legislación letona, a los solicitantes que acreditan la condición de descendientes de exiliados se les permite conservar la doble ciudadanía con cualquier país, incluso si ese país no figura en la lista general permitida de Letonia (Estados miembros de la UE, la AELC y la OTAN, además de Australia, Brasil y Nueva Zelanda).",
          "questions": [
            {
              "id": "citizen-1940",
              "text": "¿Su antepasado tenía la ciudadanía de la República independiente de Letonia el 17 de junio de 1940?",
              "failIf": "no",
              "note": "El registro de exiliados depende de acreditar que el antepasado tenía la ciudadanía de la República de Letonia el 17 de junio de 1940, fecha de la ocupación soviética. Las familias cuyos antepasados emigraron a finales del siglo XIX o principios del siglo XX, antes de que existiera la República de Letonia, no cumplen la prueba del exilio."
            },
            {
              "id": "flight-deportation",
              "text": "¿Ese antepasado huyó de los regímenes de ocupación soviético o alemán, fue deportado o quedó imposibilitado de regresar a Letonia entre el 17 de junio de 1940 y el 4 de mayo de 1990?",
              "failIf": "no",
              "note": "La disposición sobre exiliados exige ambos elementos: la ciudadanía el 17 de junio de 1940 y la partida o deportación a causa de la ocupación entre el 17 de junio de 1940 y el 4 de mayo de 1990. Los antepasados que se marcharon voluntariamente después de que se restauró la independencia en 1990 no cumplen la prueba del exilio."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con registros de los Archivos Históricos Estatales de Letonia que confirmen la ciudadanía anterior al 17 de junio de 1940 (como pasaportes de entreguerras, hojas censales o asientos en registros de viviendas), documentación histórica que demuestre la huida, la deportación o el desplazamiento durante la era de la ocupación, y actas legalizadas de nacimiento y matrimonio de cada generación con traducciones certificadas al letón?",
              "dependsIf": "no",
              "note": "La PMLP exige registros de archivo de los Archivos Históricos Estatales de Letonia que confirmen la ciudadanía anterior al 17 de junio de 1940, documentación histórica que demuestre la huida, la deportación o el desplazamiento durante la era de la ocupación (como registros de campos de personas desplazadas o expedientes de inmigración), actas legalizadas de nacimiento y matrimonio de cada generación, y traducciones certificadas al letón. Existe una vía de registro distinta para los letones étnicos y los livonios cuyos antepasados vivieron en Letonia en 1881 o después, pero esa vía tiene sus propias condiciones de idioma y de doble ciudadanía y no confiere la excepción de doble ciudadanía sin restricciones vinculada a los linajes de exiliados de la era de la ocupación."
            }
          ]
        }
      ]
    },
    {
      "id": "lithuania",
      "name": "Lituania",
      "guide": "lithuania.html",
      "routes": [
        {
          "id": "reinstatement",
          "name": "Restablecimiento de la ciudadanía por descendencia",
          "source": "Guía de Lituania, «Restablecimiento de la ciudadanía por descendencia»",
          "summary": "Restablecimiento de la ciudadanía lituana para hijos, nietos y bisnietos de personas que la tuvieron antes del 15 de junio de 1940.",
          "openWhy": "Conforme a la Ley de Ciudadanía, una persona que tuvo la ciudadanía de la República de Lituania antes del 15 de junio de 1940, y sus hijos, nietos y bisnietos, tienen un derecho indefinido a restablecer la ciudadanía lituana, sin residir en Lituania y sin examen de idioma lituano ni de la Constitución.",
          "questions": [
            {
              "id": "pre-1940-citizen",
              "text": "¿Su antepasado tuvo la ciudadanía de la República de Lituania antes del 15 de junio de 1940?",
              "failIf": "no",
              "note": "Solo la ciudadanía de la República independiente de Lituania obtenida antes del 15 de junio de 1940 (fecha de la ocupación soviética) abre la vía del restablecimiento. Un antepasado que adquirió la ciudadanía solo después de esa fecha no cumple el umbral legal."
            },
            {
              "id": "within-three-generations",
              "text": "¿Se encuentra usted dentro de las tres generaciones posteriores a ese antepasado: es su hijo, nieto o bisnieto?",
              "failIf": "no",
              "note": "El restablecimiento termina estrictamente en la tercera generación: los bisnietos son la última generación que puede solicitarlo directamente, y los descendientes de la cuarta generación no pueden solicitarlo."
            },
            {
              "id": "archival-proof",
              "text": "¿Puede confirmarse la ciudadanía de su antepasado anterior a 1940 en registros de archivo lituanos, como un pasaporte de entreguerras, un asiento en el censo o en el registro de población, o registros militares o de servicio estatal?",
              "dependsIf": "no",
              "note": "Las solicitudes dependen de documentación de archivo de los archivos estatales lituanos que confirme la ciudadanía del antepasado anterior al 15 de junio de 1940, junto con registros civiles vitales legalizados que vinculen cada generación hasta llegar a usted."
            },
            {
              "id": "dual-exception",
              "text": "Si tiene la intención de conservar su ciudadanía actual: ¿su antepasado fue deportado de la Lituania ocupada antes del 11 de marzo de 1990, o se marchó antes de esa fecha y se estableció permanentemente fuera de la antigua Unión Soviética?",
              "dependsIf": "no",
              "note": "Lituania restringe la doble ciudadanía por vía constitucional. Conservar una nacionalidad existente al restablecer la ciudadanía solo está permitido bajo las excepciones legales para las personas deportadas de la Lituania ocupada antes del 11 de marzo de 1990, o que se marcharon antes de esa fecha y se establecieron fuera de la antigua Unión Soviética (y sus descendientes). Sin una excepción, el restablecimiento por lo general exige renunciar a su nacionalidad anterior, y el referéndum constitucional de 2024 no cambió esto."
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
          "name": "Descendencia y la opción del Caso 1 del Artículo 23 (recuperación del Artículo 89 cerrada)",
          "source": "Guía de Luxemburgo, «Ley de 8 de marzo de 2017: opción del Caso 1 del Artículo 23 y Artículo 7»",
          "summary": "Nacionalidad luxemburguesa conforme a la Ley de 8 de marzo de 2017: descendencia automática de un progenitor luxemburgués conforme al Artículo 7, y la opción del Caso 1 del Artículo 23 para adultos cuyo progenitor, progenitor adoptivo o abuelo es o fue nacional luxemburgués. El ampliamente divulgado programa de recuperación del Artículo 89 (un antepasado que tenía la nacionalidad luxemburguesa el 1 de enero de 1900) está cerrado permanentemente: su plazo final de declaración venció el 31 de diciembre de 2025.",
          "openWhy": "Conforme a la Ley de 8 de marzo de 2017, el Artículo 7 reconoce la nacionalidad luxemburguesa automática por descendencia para los hijos de un progenitor luxemburgués, y el Caso 1 del Artículo 23 otorga a un adulto cuyo progenitor, progenitor adoptivo o abuelo es o fue nacional luxemburgués, en los casos en que la nacionalidad no se transmitió automáticamente, una opción sin plazo de presentación, sin examen de idioma Sproochentest, sin curso de educación cívica Vivre ensemble y sin necesidad de residir en Luxemburgo. Los solicitantes deben superar la verificación de antecedentes penales (honorabilidad) del Ministerio de Justicia y firmar la declaración en persona ante el oficial del registro civil en Luxemburgo. Luxemburgo permite la doble y múltiple nacionalidad.",
          "questions": [
            {
              "id": "parent-luxembourgish",
              "text": "¿Al menos uno de sus progenitores era nacional luxemburgués cuando usted nació?",
              "openIf": "yes",
              "note": "El Artículo 7 de la Ley de 8 de marzo de 2017 reconoce la nacionalidad luxemburguesa automática por descendencia para los hijos nacidos de un progenitor luxemburgués, sin plazo de presentación y con plena protección de la doble ciudadanía. Si la nacionalidad se le transmitió automáticamente, no es necesario presentar una opción."
            },
            {
              "id": "grandparent-luxembourgish",
              "text": "¿Al menos uno de sus abuelos, o un progenitor adoptivo, era nacional luxemburgués, en un caso en el que la nacionalidad no se le transmitió automáticamente?",
              "showIf": {
                "q": "parent-luxembourgish",
                "is": "no"
              },
              "note": "El Caso 1 del Artículo 23 está abierto estrictamente a un adulto cuyo progenitor, progenitor adoptivo o abuelo es o fue nacional luxemburgués, cuando la nacionalidad no se transmitió automáticamente. No tiene plazo de vencimiento, pero su alcance generacional se detiene en el nivel de los abuelos."
            },
            {
              "id": "adult-vetting-signing",
              "text": "¿Tiene usted 18 años o más, y puede viajar a Luxemburgo para firmar la declaración de nacionalidad en persona ante el oficial del registro civil (el registro civil de la Ciudad de Luxemburgo si vive en el extranjero), y aportar certificados de antecedentes penales de su país de origen y de sus países de residencia para la verificación del Ministerio de Justicia?",
              "showIf": {
                "q": "grandparent-luxembourgish",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "El Caso 1 del Artículo 23 exime del examen de idioma Sproochentest, del curso de educación cívica Vivre ensemble y de cualquier residencia en Luxemburgo, pero dos condiciones rigen cada expediente: la verificación de honorabilidad sobre los certificados de antecedentes penales del país de origen y de los países de residencia, y la comparecencia en persona ante el oficial del registro civil en Luxemburgo para firmar la declaración. La firma por correo o ante un consulado no está disponible, por lo que un caso que aún no puede cumplir estas condiciones depende de hechos y plazos que una firma debe verificar."
            },
            {
              "id": "great-grandparent-luxembourgish",
              "text": "¿Al menos uno de sus bisabuelos era nacional luxemburgués?",
              "showIf": {
                "q": "grandparent-luxembourgish",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sin un progenitor o abuelo luxemburgués, y sin un bisabuelo tampoco, la guía no identifica ninguna vía de linaje subsistente. El programa de recuperación del Artículo 89, que alguna vez alcanzó a antepasados lejanos, está cerrado permanentemente, y el Caso 1 del Artículo 23 se detiene en la generación de los abuelos."
            },
            {
              "id": "intervening-established",
              "text": "¿La generación intermedia, su progenitor o abuelo, ya estableció la nacionalidad luxemburguesa por sí misma, o podría establecerla primero (por ejemplo, conforme al Caso 1 del Artículo 23)?",
              "showIf": {
                "q": "great-grandparent-luxembourgish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La elegibilidad conforme al Caso 1 del Artículo 23 se detiene exactamente en el nivel de los abuelos: un bisabuelo luxemburgués por sí solo no puede sustentar una solicitud de un adulto, salvo que un progenitor o abuelo intermedio ya tenga, o establezca primero, la nacionalidad luxemburguesa. La vía que alguna vez alcanzó a un antepasado del 1 de enero de 1900, la recuperación del Artículo 89, está cerrada permanentemente: los certificados de la Etapa 1 terminaron el 31 de diciembre de 2018, el plazo final de declaración de la Etapa 2 venció el 31 de diciembre de 2025, y la Ciudad de Luxemburgo confirma que no se consideran solicitudes del Artículo 89 desde el 1 de enero de 2026, sin prórroga legal."
            },
            {
              "id": "records",
              "text": "¿Puede documentar el linaje con registros civiles de cada generación, además de certificados de antecedentes penales de su país de origen y de sus países de residencia?",
              "showIf": {
                "q": "intervening-established",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los expedientes del Caso 1 del Artículo 23 se basan en registros civiles que acreditan la condición de cada generación y en certificados de antecedentes penales extranjeros del país de origen y de los países de residencia, examinados por el Ministerio de Justicia conforme a la condición de honorabilidad."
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
          "name": "Ciudadanía por descendencia y registro (Artículo 5(3))",
          "source": "Guía de Malta, «Ciudadanía por descendencia y registro»",
          "summary": "Ciudadanía maltesa por descendencia conforme a la Ley de Ciudadanía de Malta (Capítulo 188): descendencia directa para los hijos nacidos en el extranjero de un progenitor nacido en Malta, y registro conforme al Artículo 5(3) para las generaciones posteriores que acrediten dos generaciones consecutivas nacidas en Malta, con la obligación de que los progenitores intermedios vivos se registren antes del 1 de agosto de 2028 para mantener viva la cadena.",
          "openWhy": "Conforme a la Ley de Ciudadanía de Malta (Capítulo 188), administrada por Aġenzija Komunità Malta, los hijos nacidos fuera de Malta de un progenitor nacido en Malta reúnen los requisitos para la ciudadanía maltesa conforme a las normas de descendencia directa, y la segunda generación y las posteriores nacidas en el extranjero pueden registrarse conforme al Artículo 5(3) sobre una base de dos generaciones nacidas en Malta: no se exige residencia en Malta ni examen de idioma maltés, y Malta permite la doble ciudadanía. Malta no tiene ninguna vía de ciudadanía por inversión: el 29 de abril de 2025, el Tribunal de Justicia de la Unión Europea anuló el programa de ciudadanía para inversores de Malta en el asunto C-181/23, y no se ofrece ninguna vía sucesora de ciudadanía para inversores ni por méritos.",
          "questions": [
            {
              "id": "parent-born-in-malta",
              "text": "¿Nació usted fuera de Malta, de un progenitor que nació en Malta?",
              "note": "Los hijos nacidos fuera de Malta de un progenitor nacido en Malta reúnen los requisitos para la ciudadanía maltesa conforme a las normas de descendencia directa. Las generaciones posteriores nacidas en el extranjero se apoyan en cambio en el registro del Artículo 5(3)."
            },
            {
              "id": "two-generation-foundation",
              "text": "¿Desciende usted en línea directa de un ascendiente nacido en Malta cuyo propio progenitor también nació en Malta (por ejemplo, un abuelo nacido en Malta cuyo padre o madre también nació en Malta)?",
              "showIf": {
                "q": "parent-born-in-malta",
                "is": "no"
              },
              "failIf": "no",
              "note": "El Artículo 5(3) exige una base estricta de dos generaciones nacidas en Malta: un ascendiente nacido en Malta de un progenitor que también nació en Malta. Mostrar solo un único abuelo nacido en Malta cuyos propios progenitores nacieron fuera de Malta no supera la prueba legal."
            },
            {
              "id": "living-parent-registration",
              "text": "Cuando un progenitor de su línea directa está vivo, ¿ese progenitor se ha registrado como ciudadano maltés, o lo hará antes del 1 de agosto de 2028, para mantener viva la cadena de descendencia para usted?",
              "showIf": {
                "q": "two-generation-foundation",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "La condición del progenitor intermedio se controla estrictamente: cuando un progenitor pertinente de la línea directa está vivo, ese progenitor debe registrarse a su vez como ciudadano maltés para mantener viva la cadena de descendencia para sus hijos, y a raíz de la Ley XXI de 2025, el 1 de agosto de 2028 funciona como plazo límite estricto para que los progenitores vivos de la línea preserven la continuidad para las generaciones más jóvenes. Si un progenitor pertinente vivo no adquiere la ciudadanía maltesa antes de ese plazo, se rompe el vínculo de descendencia para los descendientes."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con extractos de nacimiento y matrimonio del Registro Público de Malta que confirmen las generaciones nacidas en Malta, certificados civiles extranjeros de nacimiento y matrimonio apostillados que conecten cada generación intermedia, y prueba del registro maltés de cualquier progenitor vivo?",
              "dependsIf": "no",
              "note": "Los expedientes documentales dependen de extractos de nacimiento y matrimonio del Registro Público de Malta que confirmen ambas generaciones consecutivas nacidas en Malta, certificados civiles extranjeros de nacimiento y matrimonio apostillados que conecten cada generación intermedia, prueba del registro maltés de cualquier progenitor vivo, y documentación de identidad."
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
          "name": "Nacionalidad por nacimiento en el extranjero (descendencia)",
          "source": "Guía de México, «Nacionalidad mexicana por nacimiento en el extranjero (descendencia)»",
          "summary": "Nacionalidad mexicana por nacimiento para las personas nacidas en el extranjero de madre o padre mexicano, conforme al Artículo 30 de la Constitución, reformado el 18 de mayo de 2021.",
          "openWhy": "Desde la reforma del 18 de mayo de 2021 del Artículo 30 de la Constitución mexicana, toda persona nacida en el extranjero de madre o padre mexicano es mexicana por nacimiento, incluso si ese progenitor también nació en el extranjero, siempre que el registro de cada generación se complete en orden. El Artículo 37(A) protege a los mexicanos por nacimiento frente a la pérdida de la nacionalidad cuando tienen otro pasaporte.",
          "questions": [
            {
              "id": "parent-national",
              "text": "¿Al menos uno de sus progenitores tiene (o tuvo) la nacionalidad mexicana?",
              "openIf": "yes",
              "note": "Una persona nacida fuera de México de madre o padre mexicano es mexicana por nacimiento conforme al Artículo 30. Desde la reforma de 2021, ya no es necesario que el progenitor haya nacido en México."
            },
            {
              "id": "mexican-ancestor",
              "text": "¿Tiene usted un abuelo nacido en México, u otro antepasado mexicano, en su línea directa?",
              "showIf": {
                "q": "parent-national",
                "is": "no"
              },
              "failIf": "no",
              "note": "Más allá de la primera generación nacida en el extranjero, la nacionalidad mexicana sigue transmitiéndose, pero solo mediante el registro secuencial a partir del antepasado mexicano de la línea."
            },
            {
              "id": "parent-registered",
              "text": "¿El progenitor situado entre usted y ese antepasado ya documentó y registró su propia nacionalidad mexicana, por ejemplo, con un acta de nacimiento mexicana o un registro de nacionalidad reconocido?",
              "showIf": {
                "q": "mexican-ancestor",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Un nieto no puede saltarse a un progenitor nacido en el extranjero que no está registrado. Ese progenitor debe registrar primero su propia acta de nacimiento mexicana; solo entonces puede registrarse la solicitud del hijo. Esto es un requisito de secuencia, no un impedimento, pero el registro del progenitor tiene que realizarse primero."
            },
            {
              "id": "records",
              "text": "¿Puede presentar prueba certificada de la nacionalidad mexicana del progenitor (un acta de nacimiento mexicana, un certificado de nacionalidad o un pasaporte mexicano válido) y su propia acta de nacimiento apostillada o legalizada que demuestre la filiación?",
              "dependsIf": "no",
              "note": "Los expedientes consulares y del registro civil dependen de la prueba certificada de la nacionalidad mexicana del progenitor y del acta de nacimiento extranjera apostillada o legalizada del solicitante que demuestre la filiación, con identificación válida con fotografía de las partes."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Naturalización por matrimonio con un ciudadano mexicano",
          "source": "Guía de México, «Naturalización por matrimonio con un ciudadano mexicano»",
          "summary": "Una vía abreviada de naturalización ante la SRE para los cónyuges extranjeros de ciudadanos mexicanos: dos años continuos de residencia legal en México estando casados, en lugar de los cinco habituales.",
          "openWhy": "Los cónyuges extranjeros de ciudadanos mexicanos pueden solicitar ante la Secretaría de Relaciones Exteriores (SRE) una carta de naturalización conforme a una vía abreviada de residencia: en lugar de cinco años conforme a la naturalización ordinaria, un solicitante casado debe documentar dos años continuos de residencia física legal dentro de México inmediatamente anteriores a la fecha de presentación, estando casado con el cónyuge mexicano, con una tarjeta de residente temporal o permanente emitida por el Instituto Nacional de Migración (INM). Los solicitantes también deben ser mayores de edad, demostrar dominio del idioma español y aprobar los exámenes de la SRE sobre historia y cultura de México (con sujeción a las exenciones legales), y acreditar un hogar conyugal continuo en México.",
          "questions": [
            {
              "id": "residence-two-years",
              "text": "¿Ha vivido usted legal y continuamente dentro de México durante los dos años inmediatamente anteriores a la presentación, estando casado con su cónyuge mexicano, con una tarjeta de residente temporal o permanente emitida por el INM (no una tarjeta de residente temporal estudiante)?",
              "failIf": "no",
              "note": "Un solicitante casado debe documentar dos años continuos de residencia física legal dentro de México inmediatamente anteriores a la fecha de presentación, estando casado con el cónyuge mexicano. La residencia válida debe tenerse con una tarjeta de residente temporal o de residente permanente emitida por el INM, con al menos seis meses de vigencia restante al momento de la presentación; el tiempo pasado en México con una tarjeta de residente temporal estudiante no cuenta para la naturalización."
            },
            {
              "id": "marriage-household",
              "text": "¿Su matrimonio está documentado con un acta de matrimonio civil mexicana (o un acta de matrimonio extranjera apostillada transcrita oficialmente en el registro civil mexicano al menos dos años antes), y puede demostrar un hogar conyugal continuo en México?",
              "failIf": "no",
              "note": "Los expedientes de naturalización por matrimonio se basan en un acta de matrimonio civil mexicana (o un acta de matrimonio extranjera apostillada transcrita oficialmente en el registro civil mexicano con fecha de al menos dos años antes) y declaraciones juradas que confirman la cohabitación conyugal, junto con tarjetas de residente del INM válidas que verifican la estancia de dos años."
            },
            {
              "id": "exams-spanish",
              "text": "¿Es usted mayor de edad, puede demostrar dominio del idioma español y aprobar los exámenes de la SRE sobre historia y cultura de México, salvo que le aplique una exención legal?",
              "dependsIf": "no",
              "note": "Los solicitantes deben ser mayores de edad, demostrar dominio del idioma español y aprobar los exámenes de la SRE sobre historia y cultura de México, con sujeción a exenciones legales por edad u otras exenciones legales."
            },
            {
              "id": "records",
              "text": "¿Puede presentar los documentos del expediente: tarjetas de residente del INM válidas, un acta de nacimiento extranjera apostillada y traducida oficialmente, y copias completas del pasaporte?",
              "dependsIf": "no",
              "note": "Los expedientes de naturalización por matrimonio se basan en tarjetas de residente del INM válidas que verifican la estancia de dos años, un acta de nacimiento extranjera apostillada y traducida oficialmente, copias completas del pasaporte, la documentación del matrimonio, declaraciones juradas que confirman la cohabitación conyugal, y las constancias de aprobación de los exámenes."
            }
          ]
        }
      ]
    },
    {
      "id": "moldova",
      "name": "Moldavia",
      "guide": "moldova.html",
      "routes": [
        {
          "id": "recognition",
          "name": "Ciudadanía por reconocimiento (Artículo 10, Ley N.º 253/2025)",
          "source": "Guía de Moldavia, «Ciudadanía por reconocimiento y linaje territorial histórico»",
          "summary": "Reconocimiento (recunoaștere) de la ciudadanía moldava conforme al Artículo 10 de la Ley N.º 253/2025 para adultos con un progenitor, abuelo o bisabuelo nacido en el territorio de la República de Moldavia, o con raíces anteriores al 28 de junio de 1940 en Besarabia, Bucovina del Norte, la región de Hertsa o la RASS de Moldavia, que ahora exige evaluaciones de idioma rumano y de la Constitución y una presentación estrictamente en persona.",
          "openWhy": "El Artículo 10 de la Ley N.º 253/2025 (en vigor desde el 24 de diciembre de 2025) estructura el reconocimiento para adultos de 18 años o más conforme a tres fundamentos ancestrales: un progenitor, abuelo o bisabuelo nacido en el territorio de la República de Moldavia (con límite en la generación de los bisabuelos); nacimiento y domicilio, o descendencia de una persona nacida y domiciliada, antes del 28 de junio de 1940 en Besarabia, Bucovina del Norte, la región de Hertsa o la RASS de Moldavia, sin límite generacional fijo; y deportación o huida forzada como refugiado desde territorio moldavo a partir del 28 de junio de 1940, incluidos los descendientes. No se exige residencia previa en Moldavia, y Moldavia permite la doble y múltiple nacionalidad. El antiguo programa de Ciudadanía por Inversión de Moldavia fue derogado permanentemente en 2020 y no tiene reemplazo en la ley de 2025.",
          "questions": [
            {
              "id": "adult",
              "text": "¿Tiene usted 18 años o más?",
              "failIf": "no",
              "note": "El Artículo 10 estructura el reconocimiento (recunoaștere) para adultos de 18 años o más que carecen de prueba de la ciudadanía moldava. Los fundamentos de reconocimiento que se indican a continuación son fundamentos para adultos; la guía no señala ninguna vía paralela de reconocimiento para menores."
            },
            {
              "id": "ground-modern",
              "text": "¿Tiene usted al menos un progenitor, abuelo o bisabuelo nacido en el territorio de la República de Moldavia?",
              "anyOf": "ground",
              "note": "La vía territorial moderna cubre a los adultos nacidos en el extranjero con al menos un progenitor, abuelo o bisabuelo nacido en el territorio de la República de Moldavia, con límite estricto en la generación de los bisabuelos."
            },
            {
              "id": "ground-historical",
              "text": "¿Nació y tuvo su domicilio usted, o desciende de un antepasado nacido y domiciliado, antes del 28 de junio de 1940 en Besarabia, Bucovina del Norte, la región de Hertsa o la RASS de Moldavia?",
              "anyOf": "ground",
              "note": "Esta disposición histórica alcanza más lejos a través de las fronteras regionales y está formulada sin un límite generacional fijo: cubre a las personas nacidas y domiciliadas antes del 28 de junio de 1940 en Besarabia, Bucovina del Norte, la región de Hertsa o la RASS de Moldavia, y a sus descendientes."
            },
            {
              "id": "ground-deportee",
              "text": "¿Fue usted, o fue su antepasado, deportado u obligado a huir como refugiado desde territorio moldavo a partir del 28 de junio de 1940?",
              "anyOf": "ground",
              "note": "Una cláusula paralela abarca a las personas deportadas u obligadas a huir como refugiadas desde territorio moldavo a partir del 28 de junio de 1940, junto con sus descendientes."
            },
            {
              "id": "language-constitution",
              "text": "¿Puede aprobar las evaluaciones oficiales que acreditan el conocimiento del idioma rumano y de las disposiciones de la Constitución de la República de Moldavia?",
              "dependsIf": "no",
              "note": "Los Artículos 10 y 15 de la Ley N.º 253/2025 pusieron fin al antiguo marco de reconocimiento sin exámenes de Moldavia: los solicitantes adultos de reconocimiento deben ahora acreditar el conocimiento del idioma rumano y de la Constitución. Las exenciones legales están restringidas estrictamente a discapacidades graves o acentuadas que impiden el aprendizaje, concesiones por interés estatal y casos limitados de prevención de la apatridia."
            },
            {
              "id": "in-person",
              "text": "¿Puede presentar la solicitud personalmente, en un centro multifuncional de la Agencia de Servicios Públicos (ASP) en Moldavia o en una embajada o consulado de Moldavia en el extranjero, en lugar de hacerlo a través de un abogado o un poder notarial?",
              "dependsIf": "no",
              "note": "La comparecencia personal es innegociable conforme a la Ley N.º 253/2025: los centros multifuncionales de la ASP dentro de Moldavia y las embajadas o consulados de Moldavia en el extranjero rechazan todas las presentaciones mediante poder notarial o agentes terceros. Contratar a un apoderado para presentar mediante poder notarial es uno de los modos de fracaso señalados en la guía."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con registros de estado civil ininterrumpidos (incluidos duplicados recientes en idioma rumano emitidos por los registros civiles moldavos cuando los certificados de la era soviética necesitan autenticación), certificados detallados de antecedentes penales de Moldavia y de cada país de su ciudadanía o residencia, y documentos de identidad de cada ciudadanía que tenga actualmente?",
              "dependsIf": "no",
              "note": "Los expedientes válidos se apoyan en registros de estado civil ininterrumpidos, que con frecuencia exigen duplicados recientes en idioma rumano emitidos por los registros civiles moldavos para autenticar los certificados de la era soviética, certificados detallados de antecedentes penales de Moldavia y de cada país de ciudadanía o residencia para las personas mayores de 14 años, y certificados oficiales de idioma y de la Constitución. La Ley N.º 253/2025 obliga a los solicitantes a declarar y presentar documentos de identidad de cada ciudadanía que tengan actualmente. El examen legal dura hasta un año, prorrogable por hasta seis meses."
            }
          ],
          "anyGroups": {
            "ground": {
              "note": "El reconocimiento del Artículo 10 exige al menos uno de los tres fundamentos ancestrales: un progenitor, abuelo o bisabuelo nacido en el territorio de la República de Moldavia; nacimiento y domicilio (o descendencia de una persona nacida y domiciliada) antes del 28 de junio de 1940 en Besarabia, Bucovina del Norte, la región de Hertsa o la RASS de Moldavia; o deportación o huida forzada como refugiado desde territorio moldavo a partir del 28 de junio de 1940, incluidos los descendientes. Sin uno de esos fundamentos, la guía no identifica ninguna vía de reconocimiento."
            }
          }
        }
      ]
    },
    {
      "id": "montenegro",
      "name": "Montenegro",
      "guide": "montenegro.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por origen y descendientes de emigrantes",
          "source": "Guía de Montenegro, «Ciudadanía por origen y descendientes de emigrantes»",
          "summary": "Ciudadanía por origen conforme a la Ley de Ciudadanía de Montenegro para los hijos de un progenitor montenegrino, y admisión facilitada para los emigrantes montenegrinos y sus descendientes cercanos dentro de los grados de parentesco definidos por la ley, con sujeción a las estrictas restricciones de Montenegro sobre la doble ciudadanía. El programa de ciudadanía económica de Montenegro cerró permanentemente el 31 de diciembre de 2022.",
          "openWhy": "Conforme a la Ley de Ciudadanía de Montenegro, los hijos nacidos de al menos un progenitor montenegrino adquieren la ciudadanía por origen (ius sanguinis), con sujeción a los requisitos legales de registro civil cuando nacen fuera de Montenegro. Para las familias de la diáspora más allá del registro inmediato de nacimiento por los progenitores, la Ley contiene disposiciones de naturalización facilitada dirigidas a los emigrantes montenegrinos y a sus descendientes cercanos dentro de los grados de parentesco definidos por la ley: una admisión facilitada, y no un derecho automático por nacimiento, que exige vínculos ancestrales documentados con Montenegro y antecedentes penales limpios.",
          "questions": [
            {
              "id": "parent-montenegrin",
              "text": "¿Al menos uno de sus progenitores era ciudadano montenegrino?",
              "note": "Los hijos nacidos de al menos un progenitor montenegrino adquieren la ciudadanía por origen, con sujeción a los requisitos legales de registro civil cuando nacen fuera de Montenegro. Cuando un hijo adquiere la doble ciudadanía automáticamente al nacer a través de progenitores de nacionalidades distintas, esa condición desde el nacimiento no activa la pérdida automática conforme a la legislación montenegrina."
            },
            {
              "id": "emigrant-ancestor",
              "text": "¿Tiene usted un antepasado emigrante montenegrino, y se encuentra dentro de los grados de parentesco definidos por la ley para la admisión facilitada de los descendientes de emigrantes prevista en la Ley?",
              "showIf": {
                "q": "parent-montenegrin",
                "is": "no"
              },
              "failIf": "no",
              "note": "Montenegro trata las solicitudes de descendientes de emigrantes como una naturalización facilitada sujeta a límites de parentesco, verificación documental en los libros municipales montenegrinos y examen de la doble nacionalidad, y no como una confirmación automática e ilimitada de la descendencia. Sin un progenitor montenegrino ni una línea de emigrante válida, la guía no identifica ninguna vía de descendencia, y no existe ninguna vía de inversión, ya que el programa de ciudadanía económica cerró permanentemente el 31 de diciembre de 2022."
            },
            {
              "id": "dual-position",
              "text": "¿Tiene usted otra ciudadanía que tiene la intención de conservar?",
              "note": "Montenegro por lo general prohíbe la doble ciudadanía fuera de excepciones limitadas o tratados bilaterales ratificados: conforme al Artículo 8, los solicitantes de naturalización ordinaria deben renunciar formalmente a su ciudadanía extranjera anterior, y conforme al Artículo 24, un ciudadano montenegrino adulto que adquiere voluntariamente otra nacionalidad corre el riesgo de perder la ciudadanía montenegrina por ministerio de la ley, salvo que exista un acuerdo bilateral o una excepción legal aplicable. El análisis de la doble ciudadanía debe hacerse con cuidado antes de la presentación."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con extractos de nacimiento y de ciudadanía del registro civil montenegrino que confirmen la condición de su progenitor o de su antepasado emigrante, certificados civiles extranjeros de nacimiento y matrimonio apostillados que tracen cada vínculo sin lagunas, traducciones oficiales y certificados de antecedentes penales?",
              "dependsIf": "no",
              "note": "Los expedientes de descendencia se centran en extractos de nacimiento y de ciudadanía del registro civil montenegrino que confirman la condición del progenitor o del antepasado emigrante, certificados civiles extranjeros de nacimiento y matrimonio apostillados que trazan cada vínculo sin lagunas, traducciones oficiales, certificados de antecedentes penales y registros de identidad."
            }
          ]
        }
      ]
    },
    {
      "id": "morocco",
      "name": "Marruecos",
      "guide": "../morocco.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad por origen a través de la filiación (Artículo 6)",
          "source": "Guía de Marruecos, «Nacionalidad por origen a través de la filiación (Artículo 6 del Código)»",
          "summary": "Nacionalidad marroquí por origen conforme al Artículo 6 del Código de la Nacionalidad para todo hijo nacido en Marruecos o en el extranjero de padre marroquí o madre marroquí, con igualdad materna retroactiva conforme a la Ley 62-06, aunque los solicitantes por línea materna nacidos antes del 2 de abril de 2007 por lo general necesitan un Certificat de nationalité marocaine formal antes de la transcripción consular del nacimiento.",
          "openWhy": "El Artículo 6 del Código de la Nacionalidad de Marruecos (Dahir n° 1-58-250, reformado por la Ley n° 62-06, en vigor desde el 2 de abril de 2007) otorga la nacionalidad marroquí por origen (nationalité d’origine par filiation) a todo hijo de padre marroquí o de madre marroquí, independientemente del lugar de nacimiento, y la Ley 62-06 igualó la transmisión materna y paterna con fuerza retroactiva para los hijos nacidos antes de su entrada en vigor. Marruecos permite la doble ciudadanía: conforme al Artículo 19(1°), adquirir voluntariamente una nacionalidad extranjera en el extranjero no activa la pérdida automática de la ciudadanía marroquí. Marruecos no ofrece ningún programa de ciudadanía por inversión.",
          "questions": [
            {
              "id": "parent-moroccan",
              "text": "¿Al menos uno de sus progenitores era nacional marroquí?",
              "failIf": "no",
              "note": "La transmisión se vincula a la generación de los progenitores: el Artículo 6 confiere la nacionalidad al hijo de padre o madre marroquí. Un nieto nacido en el extranjero no puede hacer valer una solicitud independiente directamente desde los archivos de un abuelo marroquí, salvo que el progenitor intermedio sea o haya sido marroquí y el linaje parental esté legalmente documentado mediante registros civiles."
            },
            {
              "id": "chain-documented",
              "text": "Si su vínculo con Marruecos pasa por un abuelo, ¿la nacionalidad marroquí del progenitor intermedio está legalmente acreditada y documentada en registros civiles? (Responda Sí si su progenitor es directamente el nacional marroquí).",
              "showIf": {
                "q": "parent-moroccan",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los nietos no pueden saltarse una generación indocumentada: la nacionalidad marroquí del progenitor intermedio debe acreditarse legalmente y documentarse primero."
            },
            {
              "id": "pre-2007-maternal",
              "text": "¿Su solicitud es a través de una madre marroquí, y nació usted antes del 2 de abril de 2007?",
              "showIf": {
                "q": "parent-moroccan",
                "is": "yes"
              },
              "dependsIf": "yes",
              "note": "Aunque la Ley n° 62-06 opera retroactivamente, los solicitantes nacidos antes del 2 de abril de 2007 que solicitan a través de una madre marroquí por lo general no pueden completar de inmediato la transcripción consular directa del nacimiento: normalmente deben obtener primero un Certificat de nationalité marocaine formal a través de un consulado marroquí o de un Tribunal de Primera Instancia de Marruecos antes de que proceda la transcripción del estado civil. Los hijos nacidos después del 2 de abril de 2007 de un progenitor marroquí ordinariamente pueden iniciar la transcripción del nacimiento directamente a través de un consulado marroquí."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con un acta de nacimiento extranjera en copia íntegra (apostillada o legalizada y traducida al árabe por un traductor jurado cuando se exija), un acta de nacimiento marroquí en copia íntegra y la tarjeta nacional de identidad marroquí (CNIE) de su progenitor marroquí, y el acta de matrimonio de sus progenitores o la documentación formal de filiación legal?",
              "dependsIf": "no",
              "note": "Los expedientes documentales se centran en el acta de nacimiento extranjera en copia íntegra del solicitante, el acta de nacimiento marroquí en copia íntegra y la CNIE del progenitor marroquí, y el acta de matrimonio de los progenitores (acte de mariage) o la documentación formal de filiación legal. La transcripción consular y los certificados judiciales de nacionalidad dependen estrechamente de los registros de filiación legalmente reconocidos, junto con traducciones juradas al árabe apostilladas de los extractos civiles extranjeros; omitir la prueba del matrimonio reconocido o de la filiación legal es uno de los modos de fracaso señalados en la guía."
            }
          ]
        }
      ]
    },
    {
      "id": "netherlands",
      "name": "Países Bajos",
      "guide": "netherlands.html",
      "routes": [
        {
          "id": "descent",
          "name": "Descendencia, la opción de neerlandés latente y la regla de los 13 años (Artículos 3, 6 y 15 de la RWN)",
          "source": "Guía de Países Bajos, «Rijkswet op het Nederlanderschap: transmisión por los progenitores, opción y conservación»",
          "summary": "Nacionalidad neerlandesa conforme a la Ley de Nacionalidad de los Países Bajos (RWN): transmisión automática de un progenitor que tenía la nacionalidad neerlandesa al nacer el hijo, conforme al Artículo 3, sin vía por abuelos ni para descendientes de emigrantes, el procedimiento de opción del Artículo 6 para categorías limitadas encabezadas por los solicitantes neerlandeses latentes anteriores a 1985, y la pérdida automática tras 13 años en el extranjero para los adultos con doble nacionalidad conforme al Artículo 15(1)(c).",
          "openWhy": "Conforme al Artículo 3 de la RWN, un hijo es neerlandés automáticamente al nacer si un progenitor tenía la nacionalidad neerlandesa en esa fecha, y la legislación neerlandesa sobre nacionalidad no contiene ninguna vía general por abuelos ni para descendientes de emigrantes de varias generaciones. El procedimiento de opción del Artículo 6 cubre categorías enumeradas de forma limitada, principalmente los ciudadanos neerlandeses latentes nacidos antes del 1 de enero de 1985 de madre neerlandesa y padre no neerlandés, y se presenta en un consulado o municipio neerlandés sin examen de integración cívica y sin renuncia. Los adultos con doble nacionalidad que viven fuera del Reino de los Países Bajos y de la UE deben reiniciar el plazo de 13 años del Artículo 15(1)(c) con un pasaporte neerlandés, una tarjeta de identidad o un Certificado de Posesión de la Nacionalidad Neerlandesa.",
          "questions": [
            {
              "id": "parent-dutch",
              "text": "¿Al menos uno de sus progenitores tenía la nacionalidad neerlandesa el día en que usted nació? (Si nació antes del 1 de enero de 1985 de madre neerlandesa y padre no neerlandés, responda No: la opción de neerlandés latente que se indica a continuación cubre ese caso).",
              "note": "Conforme al Artículo 3 de la RWN, un hijo adquiere la ciudadanía neerlandesa automáticamente al nacer si al menos un progenitor tenía la nacionalidad neerlandesa en esa fecha (cualquiera de los progenitores desde el 1 de enero de 1985; solo un padre neerlandés antes de esa fecha). El progenitor no debe haber perdido la nacionalidad neerlandesa antes del nacimiento del hijo: un progenitor que se naturalizó voluntariamente en el extranjero, o que perdió silenciosamente la nacionalidad neerlandesa conforme a un período de pérdida anterior, no pudo transmitirla."
            },
            {
              "id": "clock-reset",
              "text": "¿Tiene usted la nacionalidad neerlandesa junto con otra nacionalidad y vive fuera del Reino de los Países Bajos y de la Unión Europea? En ese caso, ¿ha reiniciado el plazo legal dentro de los últimos 13 años (10 años para los períodos terminados antes del 1 de abril de 2022), mediante la obtención de un pasaporte neerlandés, una tarjeta de identidad neerlandesa o un Certificado de Posesión de la Nacionalidad Neerlandesa? Responda Sí si vive en el Reino o en la UE, si tiene solo la nacionalidad neerlandesa o si es menor de 18 años.",
              "showIf": {
                "q": "parent-dutch",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Conforme al Artículo 15(1)(c) de la RWN, un adulto neerlandés con doble nacionalidad que vive continuamente fuera del Reino de los Países Bajos y de la UE pierde la ciudadanía neerlandesa automáticamente tras 13 años consecutivos (10 años antes del 1 de abril de 2022) sin un pasaporte neerlandés, una tarjeta de identidad o un Certificado de Posesión nuevos. La ampliación de abril de 2022 a 13 años no revivió las pérdidas ya consumadas, pero esa misma reforma creó una vía de recuperación por opción que aplica la evaluación de proporcionalidad de la UE conforme a la sentencia Tjebbes del TJUE: si alcanza a su caso es un hecho que una firma debe verificar."
            },
            {
              "id": "latent-dutch",
              "text": "¿Nació usted antes del 1 de enero de 1985 de madre neerlandesa y padre no neerlandés?",
              "showIf": {
                "q": "parent-dutch",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Los ciudadanos neerlandeses latentes (latente Nederlanders), personas nacidas antes del 1 de enero de 1985 de madre neerlandesa y padre no neerlandés, que quedaron excluidas al nacer conforme a la legislación anterior a 1985, pueden declarar la ciudadanía neerlandesa mediante el procedimiento de opción del Artículo 6(1)(i) en un consulado neerlandés (Netherlands Worldwide) o en un municipio, sin examen de integración cívica y sin renunciar a su ciudadanía existente."
            },
            {
              "id": "former-dutch-loss",
              "text": "¿Usted, o su progenitor, tuvo alguna vez la ciudadanía neerlandesa y la perdió automáticamente conforme a la antigua regla de los 10 años o a la actual regla de los 13 años por vivir en el extranjero?",
              "showIf": {
                "q": "latent-dutch",
                "is": "no"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "Una vía de recuperación por opción añadida el 1 de abril de 2022 se dirige a los antiguos nacionales neerlandeses que perdieron la ciudadanía automáticamente conforme a la regla de los 10 años o de los 13 años, aplicando una evaluación de proporcionalidad de la UE a raíz de la sentencia Tjebbes del TJUE. Como la evaluación pondera las consecuencias de la pérdida caso por caso, la disponibilidad de la recuperación depende de hechos que una firma debe verificar: la propia ampliación de 2022 no revirtió retroactivamente las pérdidas consumadas antes del 1 de abril de 2022."
            },
            {
              "id": "grandparent-dutch",
              "text": "¿Al menos uno de sus abuelos era ciudadano neerlandés?",
              "showIf": {
                "q": "former-dutch-loss",
                "is": "no"
              },
              "failIf": "no",
              "note": "La legislación neerlandesa no contiene ninguna vía general por abuelos ni para descendientes de emigrantes de varias generaciones. Fuera de la transmisión automática al nacer de un progenitor que era neerlandés en la fecha de su nacimiento, la elegibilidad se limita a los grupos de opción del Artículo 6 enumerados estrictamente. Sin un abuelo neerlandés tampoco, la guía no identifica ninguna vía."
            },
            {
              "id": "parent-held-at-birth",
              "text": "¿Su progenitor, el hijo de ese abuelo neerlandés, tenía la nacionalidad neerlandesa el día en que usted nació?",
              "showIf": {
                "q": "grandparent-dutch",
                "is": "yes"
              },
              "failIf": "no",
              "note": "El Artículo 3 transmite la nacionalidad solo desde un progenitor que la tenía en la fecha de nacimiento del hijo. Un abuelo neerlandés cuyo hijo ya había perdido la nacionalidad neerlandesa antes de que usted naciera, o que nunca la tuvo, no le transmite nada, y ninguna disposición de la RWN otorga la ciudadanía automática a través de un abuelo o de un antepasado emigrante lejano."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con registros civiles de nacimiento y matrimonio de cada generación y prueba de la condición neerlandesa de su progenitor en la fecha de su nacimiento?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los expedientes de descendencia neerlandesa dependen de confirmar que el progenitor tenía la nacionalidad neerlandesa en la fecha de nacimiento del hijo y que nunca la perdió antes por naturalización extranjera voluntaria o por un período legal de pérdida anterior; el IND, los municipios neerlandeses y Netherlands Worldwide administran los registros y las declaraciones correspondientes."
            }
          ]
        }
      ]
    },
    {
      "id": "new-zealand",
      "name": "Nueva Zelanda",
      "guide": "../new-zealand.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (Sección 7)",
          "source": "Guía de Nueva Zelanda, «Ciudadanía por descendencia según la Sección 7 y su registro»",
          "summary": "La ciudadanía neozelandesa por descendencia, conforme a la Sección 7 de la Citizenship Act 1977, alcanza exactamente una generación nacida en el extranjero: una persona nacida fuera de Nueva Zelanda el 1 de enero de 1978 o después es ciudadana por descendencia solo si uno de sus progenitores era, en el momento del nacimiento, ciudadano por un título distinto de la descendencia, y el estatus debe registrarse ante el Department of Internal Affairs antes de que pueda emitirse un pasaporte.",
          "openWhy": "La Sección 7(1) de la Citizenship Act 1977 establece que una persona nacida fuera de Nueva Zelanda el 1 de enero de 1978 o después es ciudadana por descendencia cuando su madre o su padre era, en el momento del nacimiento, ciudadano neozelandés por un título distinto de la descendencia: nacido en Nueva Zelanda o titular de la ciudadanía por concesión. El estatus se registra ante el Department of Internal Affairs (tarifa de NZ$278), y el registro es obligatorio antes de que pueda emitirse un pasaporte neozelandés. Nueva Zelanda no impone ninguna restricción a la doble o múltiple nacionalidad.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "¿Era al menos uno de sus progenitores ciudadano neozelandés en el momento de su nacimiento?",
              "failIf": "no",
              "note": "La Sección 7 depende del estatus del progenitor en el momento exacto de su nacimiento, y no existe una vía general por abuelos: un abuelo nacido en Nueva Zelanda no otorga ningún derecho a un nieto nacido en el extranjero, salvo que el progenitor intermedio tuviera a su vez la ciudadanía por un título distinto de la descendencia. El proceso también es diferente para las personas nacidas antes del 1 de enero de 1978, a quienes la Citizenship Office indica que se pongan en contacto directamente con ella."
            },
            {
              "id": "parent-otherwise-than-descent",
              "text": "¿Era ese progenitor ciudadano neozelandés por un título distinto de la descendencia, es decir, nacido en Nueva Zelanda o ciudadano por concesión?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "note": "Un progenitor nacido en Nueva Zelanda, o que recibió la ciudadanía por concesión, es ciudadano por un título distinto de la descendencia y transmite la ciudadanía por descendencia a un hijo nacido en cualquier parte del mundo. Un progenitor que es a su vez solo ciudadano por descendencia no transmite el estatus a la siguiente generación nacida en el extranjero."
            },
            {
              "id": "stateless-exception",
              "text": "Si su progenitor era ciudadano solo por descendencia: ¿quedaría usted en situación de apatridia en caso contrario, es decir, no posee ninguna otra ciudadanía?",
              "showIf": {
                "q": "parent-otherwise-than-descent",
                "is": "no"
              },
              "failIf": "no",
              "note": "La Sección 7(1)(b) es la única excepción legal: un niño nacido en el extranjero de un ciudadano por descendencia es ciudadano por descendencia si en caso contrario sería apátrida. La Sección 6(4) también considera ciudadano por un título distinto de la descendencia a la persona nacida en el extranjero de un progenitor que prestaba servicios en el extranjero en los servicios del Estado o en las Fuerzas Armadas (o en la administración pública de Niue, Tokelau o las Islas Cook): un dato adicional que un despacho debería verificar antes de dar la línea por cerrada."
            },
            {
              "id": "registration",
              "text": "¿Ha registrado su ciudadanía por descendencia ante el Department of Internal Affairs, o puede hacerlo, con el Formulario DRG002 si tiene 16 años o más, el Formulario DRG001 para un niño de 15 años o menos, con una tarifa de NZ$278?",
              "dependsIf": "no",
              "note": "El Department of Internal Affairs lo expresa con claridad: usted no es oficialmente ciudadano hasta que se haya registrado, y no puede emitirse ningún pasaporte neozelandés sobre la base de una reclamación de descendencia no registrada. El registro se realiza con documentos originales: el certificado de nacimiento completo del solicitante, donde consten los nombres de los progenitores, un pasaporte vigente o una identificación con fotografía, y dos fotografías tipo pasaporte, y la Citizenship Office aconseja prever al menos 8 semanas (40 días laborables) más el tiempo de envío."
            }
          ]
        }
      ]
    },
    {
      "id": "nicaragua",
      "name": "Nicaragua",
      "guide": "../nicaragua.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad por descendencia (Artículo 16(2)): lea primero la advertencia sobre la Ley No. 1268",
          "source": "Guía de Nicaragua, «Ciudadanía por descendencia bajo las restricciones de la Ley No. 1268»",
          "summary": "Nacionalidad nicaragüense por descendencia (ius sanguinis) conforme al Artículo 16(2) de la Constitución para los hijos de padre o madre nicaragüense, pero desde el 16 de enero de 2026 la Ley No. 1268 dispone que la nacionalidad nicaragüense se pierde al adquirir otra ciudadanía, y la aplicación y la retroactividad para los binacionales siguen sin estar resueltas, lo que hace que cualquier trámite de descendencia sea jurídicamente delicado.",
          "openWhy": "La Constitución de Nicaragua reconoce históricamente la nacionalidad por descendencia (ius sanguinis, conforme al Artículo 16(2)) para los hijos de padre o madre nicaragüense, y el linaje parental sigue definiendo la descendencia nicaragüense por nacimiento, en lugar de una ascendencia multigeneracional. La advertencia determinante: con efectos desde el 16 de enero de 2026, la Ley No. 1268 (La Gaceta No. 9) modificó el Artículo 25 para que disponga «La nacionalidad nicaragüense se perderá al momento de adquirir otra nacionalidad»: la nacionalidad nicaragüense se pierde al momento de adquirir otra nacionalidad, y modificó el Artículo 23 de modo que la naturalización en Nicaragua exige renunciar a la nacionalidad anterior, excepto para los centroamericanos de origen residentes en Nicaragua. Nadie debería presentar ni formalizar la nacionalidad nicaragüense sin asesoría legal especializada previa que evalúe cómo se aplica la Ley No. 1268 a sus circunstancias.",
          "questions": [
            {
              "id": "parent-nicaraguan",
              "text": "¿Era al menos uno de sus progenitores nacional nicaragüense?",
              "failIf": "no",
              "note": "En el texto legal, el linaje parental define la descendencia nicaragüense por nacimiento conforme al Artículo 16(2), en lugar de una ascendencia multigeneracional: la guía no establece ninguna vía por abuelos. Sin un progenitor nicaragüense, la guía no identifica ninguna vía de descendencia."
            },
            {
              "id": "other-citizenship",
              "text": "¿Posee usted la ciudadanía estadounidense o cualquier otra ciudadanía extranjera junto con la nacionalidad nicaragüense que haría valer o registraría?",
              "dependsIf": "yes",
              "note": "Desde el 16 de enero de 2026, el Artículo 25 de la Constitución dispone que la nacionalidad nicaragüense se pierde al adquirir otra ciudadanía. Aunque los líderes legislativos declararon que la reforma no pretendía operar retroactivamente, la aplicación efectiva y la retroactividad para los binacionales nacidos en Estados Unidos y para los actuales ciudadanos con doble nacionalidad siguen estrictamente sin resolverse; según la orientación de la Embajada de Estados Unidos en Nicaragua, Nicaragua carece de autoridad para revocar la ciudadanía estadounidense, pero sí puede retirar o negarse a reconocer la nacionalidad nicaragüense. Hacer valer o registrar la nacionalidad nicaragüense como binacional conlleva una exposición legal no resuelta."
            },
            {
              "id": "legal-counsel",
              "text": "¿Ha obtenido asesoría legal especializada e independiente sobre cómo se aplica la Ley No. 1268 a sus circunstancias antes de presentar o formalizar cualquier registro de nacionalidad nicaragüense?",
              "dependsIf": "no",
              "note": "La advertencia determinante de la guía es que nadie debería presentar ni formalizar la nacionalidad nicaragüense sin asesoría legal especializada previa que evalúe cómo se aplica la Ley No. 1268 a sus circunstancias. Por otra parte, las guías anteriores a 2026 que prometían la naturalización con doble ciudadanía en Nicaragua están jurídicamente obsoletas: el Artículo 23 reformado exige renunciar a la nacionalidad anterior al naturalizarse, con los centroamericanos de origen residentes en Nicaragua como única excepción."
            }
          ]
        }
      ]
    },
    {
      "id": "north-macedonia",
      "name": "Macedonia del Norte",
      "guide": "north-macedonia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por origen y descendientes de emigrantes según el Artículo 8",
          "source": "Guía de Macedonia del Norte, «Ciudadanía por origen y descendientes de emigrantes según el Artículo 8»",
          "summary": "Ciudadanía macedonia por origen a partir de un progenitor ciudadano conforme a la Ley de Ciudadanía, y naturalización facilitada conforme al Artículo 8 para los emigrantes de Macedonia del Norte y sus descendientes en primer grado (los propios hijos del emigrante), exentos del período de residencia, del examen de idioma macedonio y de renunciar a la nacionalidad extranjera.",
          "openWhy": "Conforme a la Ley de Ciudadanía de la República de Macedonia del Norte, un niño adquiere la ciudadanía por origen cuando ambos progenitores son ciudadanos macedonios en el momento del nacimiento, o conforme a las reglas legales definidas cuando uno de los progenitores es ciudadano y el niño nace en Macedonia del Norte o se registra oportunamente desde el extranjero antes de que venzan los límites de edad legales. Por otra parte, el Artículo 8 establece una vía de naturalización facilitada para un emigrante de Macedonia del Norte junto con sus descendientes directos estrictamente hasta el primer grado: los solicitantes del Artículo 8 están exentos del período de residencia continua de varios años dentro de Macedonia del Norte, del examen de idioma macedonio y de renunciar a su ciudadanía extranjera actual.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "¿Era al menos uno de sus progenitores ciudadano de Macedonia del Norte cuando usted nació?",
              "note": "Un niño adquiere la ciudadanía macedonia por origen cuando ambos progenitores son ciudadanos macedonios en el momento del nacimiento, o conforme a las reglas legales definidas cuando uno de los progenitores es ciudadano y el niño nace en Macedonia del Norte o se registra oportunamente desde el extranjero antes de que venzan los límites de edad legales. Los cambios históricos de fronteras durante las épocas otomana, del Reino de Yugoslavia y de la RFSY hacen que un registro de nacimiento de un territorio situado dentro de la actual Macedonia del Norte no pruebe automáticamente la ciudadanía republicana macedonia; son esenciales las inscripciones en el registro oficial de ciudadanía o los registros archivísticos de emigración."
            },
            {
              "id": "emigrant-child",
              "text": "¿Es usted un emigrante de Macedonia del Norte, o el hijo (descendiente en primer grado) de un emigrante de Macedonia del Norte?",
              "showIf": {
                "q": "parent-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "El Artículo 8 limita la naturalización facilitada para descendientes de emigrantes estrictamente al primer grado (hijos de un emigrante). Los nietos y bisnietos no pueden invocar el Artículo 8 directamente, salvo que una línea de ciudadanía intermedia se hubiera mantenido y documentado legalmente; un nieto cuyo progenitor nunca tuvo ni registró la ciudadanía macedonia se enfrenta a una ruptura de la elegibilidad. Fuera del origen y del Artículo 8, la guía identifica únicamente la naturalización estándar por residencia."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con extractos del registro civil nacional de nacimiento y de ciudadanía que prueben el estatus histórico y la emigración del progenitor o del emigrante desde Macedonia del Norte, certificados civiles extranjeros de nacimiento y matrimonio apostillados que lo vinculen directamente con el progenitor o el emigrante, traducciones certificadas al macedonio y certificados de antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "Los expedientes probatorios presentados ante el Ministerio del Interior o los consulados se basan en extractos del registro civil nacional de nacimiento y de ciudadanía que prueban el estatus histórico del progenitor y su emigración desde Macedonia del Norte, certificados civiles extranjeros de nacimiento y matrimonio apostillados que vinculan al hijo directamente con el emigrante, traducciones certificadas al macedonio, certificados de antecedentes penales limpios y documentos de identidad."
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
          "name": "Ciudadanía por descendencia y conservación a los 22 años (Secciones 4 y 24)",
          "source": "Guía de Noruega, «Descendencia: la división parental de la Sección 4 y el bibehold a los 22 años de la Sección 24»",
          "summary": "Ciudadanía noruega por descendencia conforme a la Statsborgerloven: transmisión automática de un progenitor noruego conforme a la Sección 4 (con una división matrimonial del 1 de septiembre de 2006 para los hijos de padres noruegos), y pérdida automática a los 22 años para los binacionales nacidos en el extranjero que no cumplan ni los mínimos de residencia ni una decisión de conservación (bibehold) de la UDI conforme a la Sección 24.",
          "openWhy": "Conforme a la Sección 4 de la Statsborgerloven, un niño nacido el 1 de septiembre de 2006 o después es noruego automáticamente al nacer siempre que cualquiera de los progenitores tuviera la ciudadanía noruega, independientemente del matrimonio o del lugar de nacimiento; para los nacimientos anteriores, la transmisión automática requería una madre noruega o un padre noruego casado con la madre. Los binacionales nacidos en el extranjero conservan la ciudadanía después de los 22 años solo con dos años de residencia en Noruega, siete años entre Noruega y otros países nórdicos, o una decisión de conservación (bibehold) de la UDI obtenida antes de cumplir los 22 años. Noruega permite la doble nacionalidad desde el 1 de enero de 2020, fecha en la que también se abrió un régimen de notificación para los antiguos ciudadanos que perdieron la nacionalidad al naturalizarse en otro país antes de 2020.",
          "questions": [
            {
              "id": "parent-norwegian",
              "text": "¿Era al menos uno de sus progenitores ciudadano noruego cuando usted nació?",
              "note": "La Sección 4 transmite la ciudadanía noruega solo desde un progenitor; la legislación noruega no prevé ninguna vía por abuelos. Lo que importa es el estatus del progenitor en el momento de su nacimiento y, para los nacimientos anteriores al 1 de septiembre de 2006, el estado civil de los progenitores."
            },
            {
              "id": "born-after-2006",
              "text": "¿Nació usted el 1 de septiembre de 2006 o después?",
              "showIf": {
                "q": "parent-norwegian",
                "is": "yes"
              },
              "note": "El 1 de septiembre de 2006 es la división legal. Para los nacimientos en esa fecha o después, cualquiera de los progenitores noruegos transmite automáticamente, independientemente del estado civil o del lugar de nacimiento, incluso cuando un padre noruego falleció antes del nacimiento del niño. Los nacimientos anteriores siguen la regla previa, sobre la que se pregunta a continuación."
            },
            {
              "id": "pre-2006-transmission",
              "text": "En cuanto a su nacimiento anterior al 1 de septiembre de 2006: ¿era su madre noruega, o estaba su padre noruego legalmente casado con su madre en el momento de su nacimiento?",
              "showIf": {
                "q": "born-after-2006",
                "is": "no"
              },
              "failIf": "no",
              "note": "Para los nacimientos anteriores al 1 de septiembre de 2006, la ciudadanía automática se adquiría solo si la madre era noruega o si un padre noruego estaba legalmente casado con la madre en el momento del nacimiento. Un padre noruego no casado no transmitía la nacionalidad automáticamente conforme a la legislación anterior."
            },
            {
              "id": "retention-after-2006",
              "text": "¿Nació usted fuera de Noruega y posee también otra ciudadanía? En ese caso, ¿ha evitado la pérdida automática a los 22 años: al menos dos años de residencia en Noruega, o al menos siete años de residencia en Noruega y otros países nórdicos combinados, antes de cumplir los 22 años, o una decisión de conservación (bibehold) de la UDI obtenida antes de que usted cumpliera los 22 años? Responda Sí si nació en Noruega, si posee únicamente la ciudadanía noruega o si todavía tiene menos de 22 años.",
              "showIf": {
                "q": "born-after-2006",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Conforme a la Sección 24, los binacionales nacidos fuera de Noruega pierden la ciudadanía automáticamente el día de su 22.º cumpleaños, salvo que cumplan los mínimos de dos años de residencia en Noruega o de siete años en países nórdicos, o que hubieran obtenido antes una decisión de bibehold de la UDI (el criterio de referencia de la UDI es aproximadamente seis meses de estancias acumuladas en Noruega, o vínculos sólidos documentados). El párrafo 3 de la Sección 24 permite a la UDI considerar una presentación tardía solo cuando el solicitante no tenga una culpa significativa en el incumplimiento del plazo: si su caso encaja en esa excepción, o en el régimen de notificación posterior a 2020 para antiguos ciudadanos, es un dato que un despacho debe verificar."
            },
            {
              "id": "retention-pre-2006",
              "text": "¿Nació usted fuera de Noruega y posee también otra ciudadanía? En ese caso, ¿ha evitado la pérdida automática a los 22 años: al menos dos años de residencia en Noruega, o al menos siete años de residencia en Noruega y otros países nórdicos combinados, antes de cumplir los 22 años, o una decisión de conservación (bibehold) de la UDI obtenida antes de que usted cumpliera los 22 años? Responda Sí si nació en Noruega, si posee únicamente la ciudadanía noruega o si todavía tiene menos de 22 años.",
              "showIf": {
                "q": "pre-2006-transmission",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Conforme a la Sección 24, los binacionales nacidos fuera de Noruega pierden la ciudadanía automáticamente el día de su 22.º cumpleaños, salvo que cumplan los mínimos de dos años de residencia en Noruega o de siete años en países nórdicos, o que hubieran obtenido antes una decisión de bibehold de la UDI (el criterio de referencia de la UDI es aproximadamente seis meses de estancias acumuladas en Noruega, o vínculos sólidos documentados). El párrafo 3 de la Sección 24 permite a la UDI considerar una presentación tardía solo cuando el solicitante no tenga una culpa significativa en el incumplimiento del plazo: si su caso encaja en esa excepción, o en el régimen de notificación posterior a 2020 para antiguos ciudadanos, es un dato que un despacho debe verificar."
            },
            {
              "id": "former-citizen",
              "text": "¿Tuvo usted personalmente la ciudadanía noruega en el pasado y la perdió al adquirir otra ciudadanía antes del 1 de enero de 2020?",
              "showIf": {
                "q": "parent-norwegian",
                "is": "no"
              },
              "openIf": "yes",
              "note": "Cuando Noruega permitió la doble ciudadanía el 1 de enero de 2020, también estableció un régimen de notificación que permite a los antiguos ciudadanos noruegos que perdieron la nacionalidad conforme a la antigua regla de ciudadanía única, al naturalizarse en otro país antes de 2020, recuperar el estatus noruego sin renunciar a su pasaporte extranjero."
            },
            {
              "id": "grandparent-norwegian",
              "text": "¿Era al menos uno de sus abuelos ciudadano noruego?",
              "showIf": {
                "q": "former-citizen",
                "is": "no"
              },
              "failIf": "no",
              "note": "Sin un progenitor noruego y sin una antigua ciudadanía noruega propia, un abuelo noruego es la única conexión restante, y la Sección 4 no otorga a un abuelo ningún poder de transmisión propio. Sin un abuelo noruego tampoco, la guía no identifica ninguna vía."
            },
            {
              "id": "parent-held-at-birth",
              "text": "¿Tenía su progenitor, el hijo de ese abuelo noruego, la ciudadanía noruega cuando usted nació (por ejemplo, porque la conservó después de los 22 años conforme a la Sección 24)?",
              "showIf": {
                "q": "grandparent-norwegian",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La Sección 4 depende de la ciudadanía del progenitor en el momento de su nacimiento, no de la del abuelo. Un abuelo noruego cuyo hijo nunca tuvo la ciudadanía noruega, o que la perdió a los 22 años conforme a la Sección 24 antes de que usted naciera, no le transmite nada, y la guía no identifica ninguna vía directa por abuelos ni permiso para descendientes en el caso de Noruega."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con inscripciones en el Registro Nacional de Población o con registros históricos de pasaportes noruegos que establezcan el estatus de su progenitor en el momento de su nacimiento, su certificado de nacimiento completo y, para una reclamación paterna anterior a septiembre de 2006, el certificado de matrimonio de sus progenitores?",
              "showIf": {
                "q": "parent-held-at-birth",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los registros de verificación noruegos se basan en inscripciones en el Registro Nacional de Población o en registros históricos de pasaportes noruegos que establecen el estatus del progenitor en el momento del nacimiento, el certificado de nacimiento completo del solicitante y el certificado de matrimonio de los progenitores para cualquier reclamación paterna anterior al 1 de septiembre de 2006. Las peticiones de conservación se centran en registros de viajes, registros de residencia y documentación familiar."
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
          "name": "Vías de residencia (Inversionista Calificado, Países Amigos, Pensionado, Reforestación)",
          "source": "Guía de Panamá, «Programas legales de residencia de Panamá»",
          "summary": "Solo residencia panameña: Panamá vende residencia, nunca un pasaporte directo, y no mantiene ningún programa de ciudadanía por inversión. Cuatro vías legales conforme al Decreto-Ley No. 3 de 2008: residencia permanente de Inversionista Calificado (reformada por el Decreto Ejecutivo No. 17 del 8 de septiembre de 2026), Países Amigos, Pensionado e Inversionista en Reforestación.",
          "openWhy": "Los extranjeros que se trasladan a Panamá eligen entre las visas de residencia legales administradas por el Servicio Nacional de Migración y el MICI conforme al Decreto-Ley No. 3 de 2008. Tener la residencia panameña no altera la nacionalidad anterior: la naturalización por residencia queda estrictamente fuera de estas visas, conforme al Título II, Artículo 10 de la Constitución, y solo después de cinco años consecutivos de residencia permanente (o tres años con un cónyuge o hijo panameño), sujeta a exámenes de idioma español y de educación cívica, historia y geografía, además de una declaración constitucional expresa de renuncia a la nacionalidad anterior conforme al Artículo 10(1).",
          "questions": [
            {
              "id": "track-qualified-investor",
              "text": "¿Puede realizar una asignación de Inversionista Calificado con capital de origen extranjero y mantenerla durante cinco años (con certificaciones anuales de cumplimiento del MICI): US$300,000 en bienes raíces nuevos, de primera venta, comprados directamente a un promotor; US$500,000 en bienes raíces de reventa; US$500,000 en un depósito a plazo fijo de cinco años en un banco estatal (o US$750,000 en un banco privado con licencia); o US$500,000 en valores de la Bolsa de Valores de Panamá a través de una casa de valores con licencia?",
              "anyOf": "track",
              "note": "El permiso de Residencia Permanente de Inversionista Calificado, regulado por el Decreto Ejecutivo No. 17 del 8 de septiembre de 2026, concede la residencia permanente inmediata sin fase provisional utilizando capital de origen extranjero, con un mandato de mantenimiento de cinco años respaldado por certificaciones anuales de cumplimiento del MICI."
            },
            {
              "id": "track-friendly-nations",
              "text": "¿Es usted nacional de uno de los 51 países designados como Países Amigos, y puede acreditar vínculos económicos o profesionales mediante US$200,000 en bienes raíces panameños, un depósito a plazo fijo de tres años de US$200,000 en un banco con licencia general, o un contrato de trabajo panameño registrado junto con un permiso de trabajo?",
              "anyOf": "track",
              "note": "La Visa de Países Amigos (Decreto Ejecutivo No. 416 de 2012, en su versión modificada, con la lista ampliada a 51 países por el Decreto No. 16 de 2026, que añade a Ecuador con efectos desde el 1 de septiembre de 2026) emite primero un permiso provisional de dos años antes de la conversión a residencia permanente: ya no concede la residencia permanente instantánea."
            },
            {
              "id": "track-pensionado",
              "text": "¿Es usted un jubilado con una pensión vitalicia garantizada de al menos US$1,000 mensuales (B/.1,000.00) procedente de un gobierno extranjero, un organismo internacional o un proveedor privado de pensiones?",
              "anyOf": "track",
              "note": "El programa Pensionado (Jubilado y Pensionado, Ley 9 de 1987 y Artículo 200 de Migración) concede la residencia permanente directa a los jubilados que demuestren una pensión vitalicia garantizada de al menos US$1,000 mensuales procedente de un gobierno extranjero, un organismo internacional o un proveedor privado de pensiones."
            },
            {
              "id": "track-reforestation",
              "text": "¿Puede invertir en plantaciones forestales certificadas por el Ministerio de Ambiente (MiAMBIENTE): B/.100,000 (US$100,000) para una residencia provisional de dos años que conduce al estatus permanente, o B/.350,000 (US$350,000) para la residencia permanente inmediata (más B/.2,000 por cada dependiente, acreditados mediante una referencia de un banco local)?",
              "anyOf": "track",
              "note": "La categoría de Inversionista en Reforestación (Inversionista Forestal, Decreto Ejecutivo No. 199 del 7 de mayo de 2021) exige la inversión en plantaciones forestales certificadas por MiAMBIENTE en los niveles indicados."
            },
            {
              "id": "qi-property-tier",
              "text": "Si utiliza bienes raíces para el permiso de Inversionista Calificado: ¿es una propiedad nueva, de primera venta, comprada directamente a un promotor (mínimo de US$300,000) o una propiedad de reventa o del mercado secundario de US$500,000 o más? (Responda Sí si utiliza en su lugar el nivel de depósito bancario o de valores.)",
              "showIf": {
                "q": "track-qualified-investor",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Conforme al Decreto Ejecutivo No. 17 del 8 de septiembre de 2026, el mínimo inmobiliario de US$300,000 se aplica estrictamente a las unidades nuevas, de primera venta, compradas directamente a un promotor. Los compradores que adquieren bienes raíces del mercado secundario o de reventa deben cumplir el mínimo de US$500,000. Comprar una propiedad de reventa de US$300,000 para obtener el estatus de Inversionista Calificado es uno de los errores señalados en la guía."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la solicitud con certificados de antecedentes policiales, certificados médicos, documentos de estado civil apostillados y las pruebas específicas de cada vía (certificaciones del MICI, escrituras de propiedad, recibos de certificados de depósito bancarios, cartas de pensión certificadas, certificados de MiAMBIENTE o contratos laborales registrados)?",
              "dependsIf": "no",
              "note": "La documentación estándar de presentación para los permisos de residencia panameños incluye certificados de antecedentes policiales, certificados médicos, documentos de estado civil apostillados y pruebas específicas de cada vía. Tratar la residencia panameña como ciudadanía es un error señalado: ninguna visa panameña concede la ciudadanía directa."
            }
          ],
          "anyGroups": {
            "track": {
              "note": "La residencia panameña exige reunir los requisitos de al menos una vía legal: Inversionista Calificado, Países Amigos, Pensionado o Inversionista en Reforestación. Sin ninguna de ellas, la guía no identifica ninguna vía de residencia, y ninguna vía concede la ciudadanía."
            }
          }
        }
      ]
    },
    {
      "id": "paraguay",
      "name": "Paraguay",
      "guide": "../paraguay.html",
      "routes": [
        {
          "id": "descent-option",
          "name": "Nacionalidad por opción para hijos de paraguayos (Artículo 146(3))",
          "source": "Guía de Paraguay, «Ciudadanía por descendencia: la opción de nacionalidad exige la residencia permanente»",
          "summary": "Nacionalidad paraguaya natural por opción conforme al Artículo 146(3) de la Constitución para los hijos nacidos en el extranjero de madre o padre paraguayo, disponible solo después de establecer la residencia permanente (radicación permanente) en Paraguay y de declarar ante un tribunal paraguayo; los consulados en el extranjero no pueden completar la reclamación.",
          "openWhy": "El Artículo 146(3) de la Constitución, desarrollado por la Ley N° 582/95 y la Ley N° 7052/2023, concede la nacionalidad paraguaya natural a los hijos nacidos en el extranjero de madre o padre paraguayo estrictamente a condición de que establezcan la residencia permanente (radicación permanente) en Paraguay, tras lo cual los adultos de 18 años o más formalizan la nacionalidad natural mediante declaración judicial ante un Juzgado de Primera Instancia en lo Civil y Comercial. Conforme al Artículo 147 y a la Ley N° 7052, los paraguayos naturales no pueden ser privados de su nacionalidad y la conservan después de adquirir otra ciudadanía; solo la renuncia voluntaria expresa ante la Corte Suprema la extingue.",
          "questions": [
            {
              "id": "parent-paraguayan",
              "text": "¿Era al menos uno de sus progenitores ciudadano paraguayo?",
              "failIf": "no",
              "note": "El Artículo 146(3) va de una madre o un padre paraguayo a sus hijos nacidos en el extranjero. Sin un progenitor paraguayo, la guía no identifica ninguna vía de descendencia; los demás residentes extranjeros siguen la vía de residencia de la Ley N° 6984/2022 o la residencia para inversionistas SUACE, y ninguna de las dos es ciudadanía inmediata."
            },
            {
              "id": "permanent-residence",
              "text": "¿Ha establecido la residencia permanente (radicación permanente) en Paraguay?",
              "failIf": "no",
              "note": "Paraguay se aparta de los modelos consulares de descendencia: la residencia permanente dentro de Paraguay es obligatoria antes de poder completar la opción, y los consulados en el extranjero no pueden completar esta reclamación. Conforme a la Ley N° 6984/2022, los solicitantes generales tienen primero la Residencia Temporal (hasta dos años) antes de pasar a la Residencia Permanente; la residencia para inversionistas SUACE (mínimo de USD 70,000 más cinco empleos formales directos) omite la etapa temporal y otorga directamente la residencia permanente, pero concede solo residencia, no ciudadanía inmediata."
            },
            {
              "id": "judicial-declaration",
              "text": "¿Tiene usted 18 años o más y puede formalizar la nacionalidad mediante declaración judicial ante un Juzgado de Primera Instancia en lo Civil y Comercial en Paraguay o, si una declaración fue presentada por usted cuando era menor por un representante legal, puede ratificarla ante el tribunal a los 18 años?",
              "dependsIf": "no",
              "note": "Una vez residentes permanentes en Paraguay, los adultos de 18 años o más formalizan la nacionalidad natural mediante declaración judicial ante un Juzgado de Primera Instancia en lo Civil y Comercial; las declaraciones presentadas por un representante legal para menores de 18 años siguen siendo válidas hasta los 18 años y deben ratificarse entonces ante el tribunal."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con un certificado de nacimiento extranjero apostillado o legalizado, traducido al español por un traductor público paraguayo registrado en la CSJ, el certificado de nacimiento paraguayo y la cédula de identidad de su progenitor paraguayo, y la prueba de su residencia permanente?",
              "dependsIf": "no",
              "note": "Las presentaciones requeridas incluyen un certificado de nacimiento extranjero apostillado o legalizado, traducido al español por un traductor público paraguayo registrado en la CSJ, el certificado de nacimiento paraguayo y la cédula de identidad del progenitor paraguayo, y la prueba de la residencia permanente."
            }
          ]
        }
      ]
    },
    {
      "id": "peru",
      "name": "Perú",
      "guide": "../peru.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad por nacimiento en el extranjero (Artículo 52)",
          "source": "Guía de Perú, «Nacionalidad peruana por nacimiento en el extranjero (registro)»",
          "summary": "Nacionalidad peruana por nacimiento conforme al Artículo 52 de la Constitución, en su versión modificada por la Ley No. 30738 en marzo de 2018, para las personas nacidas en el extranjero de madre o padre peruano de nacimiento, registrada en un consulado peruano o en RENIEC a cualquier edad, dentro del límite de linaje de tercera generación, sin necesidad de residir previamente en Perú.",
          "openWhy": "Conforme al Artículo 52 modificado de la Constitución y a la Ley de Nacionalidad No. 26574, las personas nacidas fuera de Perú de madre o padre peruano de nacimiento adquieren la nacionalidad peruana por nacimiento al inscribir el nacimiento extranjero en el registro civil designado. Desde que la Ley No. 30738 (14 de marzo de 2018) eliminó la antigua cláusula de minoría de edad, los hijos adultos pueden registrarse incluso después de cumplir los 18 años, y la inscripción consular del nacimiento no impone ninguna estancia mínima de residencia dentro de Perú; el registro y la primera copia certificada se emiten sin costo a través del consulado peruano con jurisdicción.",
          "questions": [
            {
              "id": "parent-by-birth",
              "text": "¿Era al menos uno de sus progenitores peruano de nacimiento?",
              "failIf": "no",
              "note": "El progenitor que habilita debe ser peruano de nacimiento: los hijos de padres peruanos naturalizados y los menores adoptados en el extranjero siguen vías legales distintas, en lugar de la inscripción ordinaria del nacimiento por los progenitores. Sin un progenitor peruano de nacimiento, la guía no identifica ninguna vía de registro por nacimiento."
            },
            {
              "id": "third-generation",
              "text": "¿Se mantiene su linaje dentro de la tercera generación a partir de un ciudadano nacido en Perú, es decir, es usted hijo o nieto en línea de un ancestro nacido en Perú?",
              "showIf": {
                "q": "parent-by-birth",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La orientación consular peruana aplica un límite de linaje de tercera generación a partir de un ciudadano nacido en Perú, y las declaraciones juradas de registro de adultos confirman que el linaje no supera la tercera generación. Las reclamaciones más allá de ese límite quedan fuera de la inscripción consular por nacimiento."
            },
            {
              "id": "records",
              "text": "¿Puede completar la inscripción, en un consulado peruano en el extranjero o a través de RENIEC si ahora reside en Perú, con un certificado de nacimiento extranjero original con apostilla o legalización consular (con traducción al español cuando se haya emitido en otro idioma) y la prueba de la nacionalidad de nacimiento de su progenitor, como un DNI peruano válido o un extracto de nacimiento peruano?",
              "dependsIf": "no",
              "note": "El parentesco por sí solo no documenta la nacionalidad peruana: el Artículo 52 vincula la nacionalidad por nacimiento en el extranjero a la inscripción en el registro civil correspondiente, y una persona no inscrita no puede recibir un DNI ni un pasaporte peruano hasta que se complete la inscripción consular o ante RENIEC del nacimiento. Los expedientes de registro también dependen de una declaración jurada de que el nacimiento no fue ya inscrito en otro lugar y, para los solicitantes adultos, de una declaración de linaje que confirme el cumplimiento de la tercera generación."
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
          "name": "Readquisición de la ciudadanía (Republic Act No. 9225)",
          "source": "Guía de Filipinas, «Readquisición de la ciudadanía conforme a la Republic Act No. 9225»",
          "summary": "Readquisición de la ciudadanía filipina por antiguos ciudadanos filipinos de nacimiento que la perdieron al naturalizarse en el extranjero, mediante la prestación del Juramento de Lealtad (Oath of Allegiance).",
          "openWhy": "La Republic Act No. 9225 permite a un ciudadano filipino de nacimiento que perdió la ciudadanía filipina al naturalizarse en otro país readquirirla prestando el Juramento de Lealtad (Oath of Allegiance) previsto por la ley, conservando al mismo tiempo la ciudadanía extranjera como ciudadano dual. Conforme a la Sección 4, los hijos solteros menores de 18 años pueden adquirir la ciudadanía derivada cuando se les incluye en la petición del progenitor.",
          "questions": [
            {
              "id": "natural-born",
              "text": "¿Fue usted mismo ciudadano de nacimiento de Filipinas?",
              "failIf": "no",
              "note": "La RA 9225 se aplica estrictamente a las personas que fueron ellas mismas ciudadanas de nacimiento de Filipinas. No es una vía de ascendencia para quien nunca la tuvo: una persona que nunca fue ciudadana filipina no puede utilizarla apoyándose en un abuelo nacido en Filipinas o en un pariente lejano."
            },
            {
              "id": "lost-by-naturalization",
              "text": "¿Perdió usted la ciudadanía filipina al convertirse en ciudadano naturalizado de otro país?",
              "dependsIf": "no",
              "note": "La RA 9225 se ocupa de la ciudadanía perdida mediante la naturalización extranjera. Si usted nunca se naturalizó en el extranjero, es posible que nunca haya perdido la ciudadanía filipina: una cuestión distinta que un despacho o un consulado debe confirmar antes de cualquier presentación."
            },
            {
              "id": "records",
              "text": "¿Puede documentar su antiguo estatus de ciudadano de nacimiento (por ejemplo, un certificado de nacimiento de la Philippine Statistics Authority o un pasaporte filipino anterior) y presentar su certificado de naturalización extranjera?",
              "dependsIf": "no",
              "note": "Las peticiones de readquisición se basan en pruebas documentales de la anterior ciudadanía filipina de nacimiento (como un certificado de nacimiento de la PSA o un pasaporte filipino anterior), el certificado de naturalización extranjera y el pasaporte extranjero válido, y los certificados de matrimonio o de cambio de nombre cuando los apellidos cambiaron."
            }
          ]
        }
      ]
    },
    {
      "id": "poland",
      "name": "Polonia",
      "guide": "poland.html",
      "routes": [
        {
          "id": "descent",
          "name": "Confirmación de la ciudadanía por descendencia",
          "source": "Guía de Polonia, «Confirmación de la ciudadanía polaca por descendencia»",
          "summary": "Confirmación administrativa de que usted ya posee la ciudadanía polaca por descendencia, decidida por un gobernador provincial (voivode) conforme a la Ley del 2 de abril de 2009 sobre la Ciudadanía Polaca.",
          "openWhy": "La legislación polaca no fija ningún límite generacional: los nietos, bisnietos y descendientes posteriores pueden ser confirmados como ciudadanos siempre que el ancestro que habilita tuviera la ciudadanía polaca conforme a la Ley de Ciudadanía del 20 de enero de 1920 o después de ella, y que cada eslabón de la cadena se mantuviera legalmente ininterrumpido. La confirmación es el reconocimiento de un estatus existente, no una nueva concesión de nacionalidad.",
          "questions": [
            {
              "id": "ancestor-post-1920",
              "text": "¿Tenía su ancestro polaco la ciudadanía polaca el 31 de enero de 1920 o después, conforme a la Ley de Ciudadanía del 20 de enero de 1920 o después de ella?",
              "failIf": "no",
              "note": "La confirmación exige un ancestro que poseyera la ciudadanía polaca el 31 de enero de 1920 o después, cuando entró en vigor el primer estatuto unificado de nacionalidad de la Segunda República Polaca. El nacimiento dentro de las fronteras actuales de Polonia no establece por sí solo la ciudadanía: un ancestro que emigró antes de 1920 y nunca adquirió la ciudadanía conforme a las reglas de la Ley de 1920, por lo general, no tenía nacionalidad polaca que transmitir."
            },
            {
              "id": "loss-events",
              "text": "¿Perdió su ancestro, o cualquier progenitor de la línea posterior a él, la ciudadanía polaca antes de que naciera la siguiente generación, por ejemplo, al naturalizarse en el extranjero antes del 19 de enero de 1951, al ingresar en el servicio militar extranjero o al aceptar un cargo público extranjero sin el consentimiento del Gobierno polaco?",
              "failIf": "yes",
              "note": "Conforme al Artículo 11 de la Ley de 1920, la adquisición voluntaria de la ciudadanía extranjera, el ingreso en el servicio militar extranjero o la aceptación de un cargo público extranjero sin el consentimiento del Gobierno polaco provocaban la pérdida automática de la nacionalidad polaca antes del 19 de enero de 1951, lo que cortaba la línea para todos los descendientes posteriores. Las excepciones legales, entre las que destaca la regla del reclutamiento militar para los hombres en edad de ser reclutados, y las reglas de transmisión matrimonial para las mujeres según fechas específicas, dependen de las fechas exactas de nacimiento y naturalización, y la naturalización en el extranjero después del 19 de enero de 1951, por lo general, no causó la pérdida automática conforme a la Ley de 1951."
            },
            {
              "id": "records",
              "text": "¿Puede documentar cada generación con registros civiles de nacimiento y matrimonio, además de registros archivísticos polacos y expedientes de naturalización o pruebas oficiales de que no se produjo ninguna naturalización?",
              "dependsIf": "no",
              "note": "El solicitante soporta la carga de reunir las pruebas: fondos de los archivos estatales polacos o extractos de los registros municipales, certificados civiles de nacimiento y matrimonio que conectan cada generación, y expedientes de naturalización extranjera o certificaciones oficiales de no naturalización. Los documentos extranjeros requieren apostilla o legalización consular y traducción al polaco por un traductor jurado inscrito en el registro del Ministerio de Justicia de Polonia."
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
          "name": "Nacionalidad por descendencia (hijos y nietos)",
          "source": "Guía de Portugal, «Nacionalidad por descendencia»",
          "summary": "Nacionalidad portuguesa de origen para los hijos de nacionales portugueses y, condicionalmente, para los nietos que acrediten vínculos efectivos con la comunidad portuguesa, incluido un dominio suficiente del idioma portugués.",
          "openWhy": "Conforme a la Ley No. 37/81, los hijos nacidos en el extranjero de padre o madre portugués adquieren la nacionalidad portuguesa de origen una vez que su nacimiento se inscribe en el registro civil portugués, sin examen de idioma y sin residencia en Portugal. Los nietos de un ciudadano portugués de origen que nunca perdió la nacionalidad portuguesa también pueden reclamar la nacionalidad de origen desde el extranjero, siempre que establezcan vínculos efectivos con la comunidad portuguesa, demostrados principalmente mediante un dominio suficiente del idioma portugués, junto con certificados de antecedentes penales limpios.",
          "questions": [
            {
              "id": "parent-portuguese",
              "text": "¿Es al menos uno de sus progenitores ciudadano portugués?",
              "openIf": "yes",
              "note": "Conforme a la Ley No. 37/81, los hijos nacidos en el extranjero de padre o madre portugués adquieren la nacionalidad portuguesa de origen una vez que su nacimiento se inscribe en el registro civil portugués o se declara ante las autoridades del registro civil. No se aplica ningún examen de idioma ni residencia en Portugal al hijo directo de un nacional portugués."
            },
            {
              "id": "grandparent-portuguese",
              "text": "¿Es al menos uno de sus abuelos ciudadano portugués de origen?",
              "showIf": {
                "q": "parent-portuguese",
                "is": "no"
              },
              "failIf": "no",
              "note": "Más allá de la generación de los nietos no existe una vía incondicional de descendencia desde el extranjero: conforme a la Ley Orgánica No. 1/2026, los bisnietos no reciben una vía incondicional de descendencia desde el extranjero, y su disposición legal depende de la residencia legal en Portugal y de criterios legales adicionales. La misma ley derogó la antigua vía de descendencia sefardí."
            },
            {
              "id": "grandparent-kept",
              "text": "¿Conservó ese abuelo la nacionalidad portuguesa, es decir, nunca la perdió?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La categoría de nietos abarca a los nietos de un ciudadano portugués de origen que nunca perdió la nacionalidad portuguesa, y la guía enumera la verificación de que el abuelo portugués nunca perdió la nacionalidad entre las comprobaciones de las que depende una reclamación de nieto. Cuando el progenitor intermedio (el hijo del abuelo portugués) está vivo, registrar primero a ese progenitor suele simplificar la reclamación de la siguiente generación y convertirla en una presentación directa de progenitor a hijo."
            },
            {
              "id": "language-ties",
              "text": "¿Puede demostrar vínculos efectivos con la comunidad portuguesa, en particular un dominio suficiente del idioma portugués?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Las reclamaciones de nietos son condicionales, no automáticas: los solicitantes deben establecer vínculos efectivos con la comunidad portuguesa (laços de efetiva ligação), demostrados principalmente mediante un dominio suficiente del idioma portugués. Presentar la solicitud sin prueba del idioma da lugar a rechazo o a una suspensión prolongada."
            },
            {
              "id": "criminal-record",
              "text": "¿Puede aportar certificados de antecedentes penales limpios de los países donde ha vivido?",
              "showIf": {
                "q": "grandparent-portuguese",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los expedientes de nietos se centran en los registros completos de nacimiento del registro civil portugués (assentos de nascimento) del ancestro portugués, certificados civiles extranjeros de nacimiento y matrimonio apostillados que acreditan un parentesco ininterrumpido, credenciales de idioma portugués y certificados de antecedentes penales de los países de residencia."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Nacionalidad por matrimonio o unión de hecho",
          "source": "Guía de Portugal, «Nacionalidad por matrimonio o unión de hecho»",
          "summary": "Nacionalidad portuguesa por declaración después de más de tres años de matrimonio con un ciudadano portugués, o de una unión de hecho reconocida judicialmente de la misma duración, sin necesidad de residencia previa en Portugal.",
          "openWhy": "El Artículo 3 de la Ley de Nacionalidad portuguesa permite a un cónyuge extranjero casado con un ciudadano portugués durante más de tres años adquirir la nacionalidad portuguesa por declaración, sin necesidad de residir en Portugal antes de solicitarla. La misma duración de tres años se aplica a las parejas en una unión estable no matrimonial (união de facto), que deben obtener primero una sentencia judicial portuguesa (sentença judicial) que reconozca formalmente la unión estable antes de presentar la declaración. Los matrimonios extranjeros deben transcribirse en el registro civil portugués, y todos los solicitantes se someten a las comprobaciones legales de oposición relativas a los vínculos efectivos con la comunidad portuguesa y a los antecedentes penales.",
          "questions": [
            {
              "id": "married-three-years",
              "text": "¿Ha estado usted casado con su cónyuge ciudadano portugués, o en una unión de hecho estable con él o ella, durante más de tres años?",
              "failIf": "no",
              "note": "El Artículo 3 permite a un cónyuge extranjero casado con un ciudadano portugués durante más de tres años adquirir la nacionalidad portuguesa por declaración. La misma duración de tres años se aplica a las parejas en una unión estable no matrimonial (união de facto)."
            },
            {
              "id": "union-recognised",
              "text": "¿Está la unión reconocida formalmente a efectos portugueses: su matrimonio transcrito en el registro civil portugués o, en el caso de una unión de hecho, una sentencia judicial portuguesa (sentça judicial) que reconozca la unión?",
              "dependsIf": "no",
              "note": "Los matrimonios extranjeros deben transcribirse en el registro civil portugués para que las autoridades portuguesas tengan un registro nacional de la unión. Las parejas en una unión de hecho no pueden basarse únicamente en declaraciones juradas extranjeras de convivencia; deben obtener primero una sentencia judicial portuguesa (sentça judicial) que reconozca formalmente la unión estable durante más de tres años antes de presentar la declaración de nacionalidad."
            },
            {
              "id": "ties",
              "text": "¿Puede acreditar vínculos efectivos con la comunidad portuguesa suficientes para superar las comprobaciones legales de oposición?",
              "dependsIf": "no",
              "note": "Todos los solicitantes se someten a las comprobaciones legales de oposición relativas a los vínculos efectivos con la comunidad portuguesa y a los antecedentes penales. Los registros requeridos incluyen la documentación de los vínculos con Portugal junto con el acta de matrimonio transcrita o la sentencia de reconocimiento judicial y la prueba de la nacionalidad portuguesa de la pareja."
            },
            {
              "id": "criminal-record",
              "text": "¿Puede aportar certificados de antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "Todos los solicitantes se someten a las comprobaciones legales de oposición relativas a los vínculos efectivos con la comunidad portuguesa y a los antecedentes penales, y los expedientes incluyen certificados de antecedentes penales limpios y certificados civiles de nacimiento extranjeros."
            }
          ]
        }
      ]
    },
    {
      "id": "romania",
      "name": "Rumanía",
      "guide": "romania.html",
      "routes": [
        {
          "id": "article-11",
          "name": "Restablecimiento de la ciudadanía (Artículo 11)",
          "source": "Guía de Rumanía, «Restablecimiento de la ciudadanía por descendencia (Artículo 11)»",
          "summary": "Restablecimiento de la ciudadanía rumana para los antiguos ciudadanos que la perdieron involuntariamente, principalmente a causa de las separaciones territoriales de 1940, y para sus descendientes hasta el tercer grado, ahora con un requisito de rumano de nivel B1 para los descendientes de 65 años o menos.",
          "openWhy": "El Artículo 11 de la Ley n.º 21/1991 permite que las personas que tuvieron la ciudadanía rumana y la perdieron por motivos no imputables a ellas, o a quienes se les retiró contra su voluntad, recuperen la ciudadanía rumana junto con sus descendientes hasta el tercer grado (hijos, nietos y bisnietos). Los solicitantes del Artículo 11 no están obligados a trasladarse a Rumanía; la ley permite expresamente conservar la nacionalidad extranjera y mantener el domicilio permanente en el extranjero.",
          "questions": [
            {
              "id": "within-third-degree",
              "text": "¿Se encuentra usted dentro de los tres grados del antiguo ciudadano rumano: es su hijo, nieto o bisnieto?",
              "failIf": "no",
              "note": "El Artículo 11 establece un límite legal estricto en el tercer grado de descendencia (hijos, nietos y bisnietos). Los tataranietos no pueden solicitar directamente al amparo del Artículo 11, a menos que un progenitor o abuelo que cumpla los requisitos restablezca primero la ciudadanía para establecer un vínculo válido más cercano."
            },
            {
              "id": "involuntary-loss",
              "text": "¿Perdió su antepasado la ciudadanía rumana por motivos ajenos a su voluntad, por ejemplo a causa de los cambios territoriales de 1940 que afectaron a Besarabia, Bucovina del Norte o la región de Hertza, o porque se le retiró contra su voluntad?",
              "failIf": "no",
              "note": "El Artículo 11 no cubre a todos los emigrantes de la Rumanía moderna: depende de demostrar que el antepasado tuvo la ciudadanía rumana y la perdió por motivos no imputables o involuntarios, como las anexiones territoriales de 1940. Las familias cuyos antepasados renunciaron voluntariamente a la ciudadanía o emigraron fuera del ámbito del Artículo 11 se enfrentan a las normas más estrictas del Artículo 10, que se extienden solo hasta el segundo grado (hijos y nietos)."
            },
            {
              "id": "language-exempt",
              "text": "¿Tiene usted más de 65 años, o es usted mismo el antiguo ciudadano rumano?",
              "note": "En virtud de la Ley n.º 14/2025, solo las personas que fueron ellas mismas antiguos ciudadanos rumanos que solicitan el restablecimiento y los solicitantes mayores de 65 años están exentos de acreditar un dominio del rumano de nivel B1. Los descendientes de 65 años o menos deben presentar un certificado B1 acreditado o una prueba de al menos tres años de estudios de educación secundaria o universitaria en rumano."
            },
            {
              "id": "b1-language",
              "text": "¿Puede usted acreditar un nivel B1 de rumano, mediante un certificado B1 acreditado o un expediente que muestre al menos tres años de educación secundaria o superior cursados en rumano?",
              "showIf": {
                "q": "language-exempt",
                "is": "no"
              },
              "dependsIf": "no",
              "note": "La Ley n.º 14/2025 exige que los descendientes menores de 65 años que solicitan al amparo del Artículo 11 acrediten un dominio del idioma rumano al menos de nivel B1, mediante un certificado de una universidad rumana acreditada, del Instituto de la Lengua Rumana o de los institutos culturales rumanos, o un expediente que muestre al menos tres años de educación secundaria o superior cursados en rumano. En virtud de la Ordenanza de Urgencia (OUG) n.º 16/2026, los expedientes transitorios pueden aportar la credencial B1 hasta el 14 de marzo de 2027; después de esa fecha, los expedientes incompletos se enfrentan a la desestimación."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la línea con certificados de nacimiento, matrimonio y defunción apostillados o superlegalizados para cada generación, además de una prueba de archivo de la ciudadanía rumana histórica y del territorio del antepasado?",
              "dependsIf": "no",
              "note": "Las pruebas presentadas ante la Autoridad Nacional para la Ciudadanía (ANC) o ante las oficinas consulares se basan en certificados civiles de nacimiento, matrimonio y defunción apostillados o superlegalizados que trazan un linaje ininterrumpido hasta el tercer grado, hasta llegar al antepasado anterior a la pérdida, en una prueba de archivo que confirma la ciudadanía rumana histórica y el territorio del antepasado, en certificados de antecedentes penales traducidos (cazier judiciar) y en declaraciones legales de lealtad."
            }
          ]
        }
      ]
    },
    {
      "id": "serbia",
      "name": "Serbia",
      "guide": "serbia.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Admisión por matrimonio (Artículo 17)",
          "source": "Guía de Serbia, «Admisión por matrimonio (Artículo 17)»",
          "summary": "Admisión a la ciudadanía serbia para el cónyuge extranjero de un ciudadano serbio en virtud del Artículo 17: al menos tres años de matrimonio más un asentamiento permanente aprobado (stalno nastanjenje) en Serbia, con una declaración escrita certificada de que el solicitante considera Serbia su propio Estado.",
          "openWhy": "En virtud del Artículo 17 de la Ley de Ciudadanía de la República de Serbia, un cónyuge extranjero que cumple dos condiciones concurrentes, al menos tres años de matrimonio con un ciudadano serbio y un asentamiento permanente aprobado (stalno nastanjenje) en Serbia, puede ser admitido a la ciudadanía serbia al presentar una declaración escrita certificada en la que declara que considera la República de Serbia su propio Estado. A diferencia de la naturalización ordinaria del Artículo 14, el Artículo 17 no exige que el cónyuge renuncie a su ciudadanía extranjera anterior.",
          "questions": [
            {
              "id": "married-three-years",
              "text": "¿Lleva usted casado con su cónyuge, ciudadano serbio, al menos tres años?",
              "failIf": "no",
              "note": "El Artículo 17 exige al menos tres años de matrimonio con un ciudadano serbio como una de sus dos condiciones concurrentes; el requisito del matrimonio y la condición del asentamiento permanente deben cumplirse ambos antes de presentar la solicitud."
            },
            {
              "id": "permanent-settlement",
              "text": "¿Tiene usted un asentamiento permanente aprobado (stalno nastanjenje) en la República de Serbia?",
              "failIf": "no",
              "note": "El Artículo 17 exige estrictamente un asentamiento permanente aprobado dentro de Serbia, además de los tres años de matrimonio. No abre una vía de admisión consular desde el extranjero: los cónyuges que han estado casados durante tres años viviendo en el extranjero no cumplen los requisitos hasta que se apruebe el asentamiento permanente en Serbia."
            },
            {
              "id": "statement-records",
              "text": "¿Puede usted presentar la declaración escrita certificada en la que declara que considera la República de Serbia su propio Estado, respaldada por el certificado de matrimonio reconocido por Serbia, la prueba de la ciudadanía serbia de su cónyuge, la aprobación de su asentamiento permanente y los documentos de identidad?",
              "dependsIf": "no",
              "note": "Una vez satisfechas ambas condiciones del Artículo 17, la admisión depende de esa declaración certificada de lealtad y de la documentación justificativa que enumera la guía. El Artículo 17 exime al cónyuge de renunciar a la ciudadanía extranjera anterior, a diferencia de la naturalización ordinaria del Artículo 14."
            }
          ]
        }
      ]
    },
    {
      "id": "slovakia",
      "name": "Eslovaquia",
      "guide": "slovakia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (Sección 7)",
          "source": "Guía de Eslovaquia, «Ciudadanía por descendencia hasta la tercera generación»",
          "summary": "Ciudadanía por descendencia para hijos, nietos y bisnietos de ciudadanos checoslovacos nacidos en el territorio de la actual Eslovaquia: sin examen de idioma eslovaco, sin requisito de residencia y sin renuncia a la ciudadanía existente.",
          "openWhy": "Las modificaciones de la Ley n.º 40/1993 Coll., en vigor desde el 1 de abril de 2022, crearon una vía directa de ciudadanía por descendencia de tres generaciones que cubre a los hijos, nietos y bisnietos de ciudadanos checoslovacos nacidos en el territorio de la República Eslovaca, y las modificaciones de 2026 eliminaron el obstáculo anterior del permiso de residencia preliminar para los descendientes que cumplen los requisitos. La vía de ascendencia no exige examen de idioma eslovaco, ni inversión, ni renuncia a la ciudadanía extranjera existente.",
          "questions": [
            {
              "id": "within-three-generations",
              "text": "¿Es el antepasado en el que usted se basa su progenitor, su abuelo o su bisabuelo?",
              "failIf": "no",
              "note": "La elegibilidad se detiene estrictamente en la tercera generación (bisnietos); los descendientes de la cuarta generación no pueden presentar la solicitud directamente al amparo de la Sección 7 de la Ley n.º 40/1993 Coll."
            },
            {
              "id": "born-in-slovakia",
              "text": "¿Nació ese antepasado dentro del territorio de la actual República Eslovaca?",
              "failIf": "no",
              "note": "La ley de descendencia de Eslovaquia exige que el antepasado válido haya nacido dentro del territorio de la actual República Eslovaca. Los antepasados nacidos en Bohemia, Moravia, las regiones transcarpáticas o distritos fronterizos que hoy se encuentran fuera de Eslovaquia no cumplen la condición territorial, aunque tuvieran documentos checoslovacos."
            },
            {
              "id": "czechoslovak-citizen",
              "text": "¿Tuvo ese antepasado realmente la ciudadanía checoslovaca, en lugar de emigrar permanentemente del Imperio austrohúngaro antes de la fundación de Checoslovaquia el 28 de octubre de 1918 y no adquirirla nunca?",
              "failIf": "no",
              "note": "El antepasado válido debe haber nacido dentro del actual territorio eslovaco y haber tenido realmente la ciudadanía checoslovaca. Checoslovaquia surgió el 28 de octubre de 1918 y existió hasta el 31 de diciembre de 1992, por lo que las pruebas deben confirmar que el antepasado adquirió realmente la nacionalidad checoslovaca, en lugar de haber abandonado antes el Imperio austrohúngaro sin regresar ni registrarse nunca."
            },
            {
              "id": "records",
              "text": "¿Puede usted probar la ciudadanía checoslovaca y el lugar de nacimiento eslovaco del antepasado con documentos de archivo, por ejemplo un pasaporte checoslovaco histórico, una hoja del censo de 1930 o 1940 o un certificado de domicilio (domovský list), además de los registros de nacimiento y matrimonio apostillados de cada generación?",
              "dependsIf": "no",
              "note": "Probar la ciudadanía checoslovaca del antepasado es fundamental en el examen del Ministerio del Interior. Los documentos principales incluyen extractos de nacimiento de los archivos eslovacos que confirman el lugar de nacimiento dentro de la Eslovaquia moderna, pasaportes checoslovacos históricos, hojas del censo (como el censo de 1930 o 1940), certificados de domicilio (domovský list) o confirmaciones de ciudadanía, registros civiles de nacimiento y matrimonio apostillados de cada generación que conecta al solicitante con el antepasado, certificados de antecedentes penales limpios y traducciones certificadas al eslovaco."
            }
          ]
        }
      ]
    },
    {
      "id": "slovenia",
      "name": "Eslovenia",
      "guide": "slovenia.html",
      "routes": [
        {
          "id": "origin",
          "name": "Ciudadanía por origen (Artículos 4 a 6 de la ZDRS)",
          "source": "Guía de Eslovenia, «Descendencia: origen por los progenitores, residencia de la cuarta generación y vínculos del Artículo 13»",
          "summary": "Ciudadanía eslovena por origen en virtud de los Artículos 4 a 6 de la Ley de Ciudadanía (ZDRS) en la generación de los progenitores: automática cuando ambos progenitores son eslovenos o el hijo nace en Eslovenia; en los demás casos, mediante el registro por los progenitores antes de los 18 años o la declaración propia de la persona entre los 18 y los 36 años.",
          "openWhy": "La ciudadanía por origen en virtud de los Artículos 4 a 6 de la ZDRS se aplica estrictamente en la generación de los progenitores. Un hijo adquiere la ciudadanía eslovena automáticamente al nacer en virtud del Artículo 4 si ambos progenitores son ciudadanos eslovenos, o si uno de los progenitores es esloveno y el hijo nace en Eslovenia. Cuando un hijo nace fuera de Eslovenia de un progenitor esloveno y un progenitor extranjero, la ciudadanía se adquiere mediante el registro por los progenitores antes de que el hijo cumpla 18 años, en virtud del Artículo 5, o mediante la declaración formal de la propia persona entre los 18 y los 36 años, en virtud del Artículo 6, siempre que la ciudadanía no haya sido extinguida anteriormente. Los solicitantes por origen están exentos de renunciar a la nacionalidad extranjera anterior.",
          "questions": [
            {
              "id": "parent-slovenian",
              "text": "¿Era al menos uno de sus progenitores ciudadano esloveno cuando usted nació?",
              "failIf": "no",
              "note": "La ciudadanía por origen en virtud de los Artículos 4 a 6 se aplica estrictamente en la generación de los progenitores. Los descendientes más lejanos se tratan, en cambio, en la naturalización facilitada para expatriados del Artículo 12 (hasta la cuarta generación, con un año de residencia en Eslovenia) y en la naturalización por motivos nacionales del Artículo 13 (hasta la segunda generación)."
            },
            {
              "id": "automatic-origin",
              "text": "¿Eran ambos progenitores ciudadanos eslovenos en el momento de su nacimiento, o nació usted en Eslovenia?",
              "showIf": {
                "q": "parent-slovenian",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "Un hijo adquiere la ciudadanía eslovena automáticamente al nacer en virtud del Artículo 4 si ambos progenitores son ciudadanos eslovenos, o si uno de los progenitores es esloveno y el hijo nace en Eslovenia. Los plazos de registro y declaración que figuran a continuación importan solo para un hijo nacido fuera de Eslovenia de un progenitor esloveno y un progenitor extranjero."
            },
            {
              "id": "declaration-window",
              "text": "¿Fue usted registrado por su progenitor esloveno antes de cumplir 18 años, o tiene ahora entre 18 y 36 años y puede presentar su propia declaración (sin que su ciudadanía eslovena haya sido extinguida anteriormente)?",
              "showIf": {
                "q": "automatic-origin",
                "is": "no"
              },
              "failIf": "no",
              "note": "Una persona nacida en el extranjero de un progenitor ciudadano esloveno debe ser registrada por un progenitor antes de los 18 años, en virtud del Artículo 5, o presentar su propia declaración entre los 18 y los 36 años, en virtud del Artículo 6. Una vez que pasa el cumpleaños número 36 sin que se haya presentado la solicitud, el plazo del origen por declaración se cierra permanentemente, aunque el Artículo 12 o el Artículo 13 pueden seguir siendo aplicables."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con extractos del registro civil que prueben la ciudadanía eslovena de su progenitor en el momento de su nacimiento y un certificado de nacimiento completo legalizado y traducido?",
              "dependsIf": "no",
              "note": "Las solicitudes por origen en virtud de los Artículos 4 a 6 dependen de extractos del registro civil que prueben la ciudadanía eslovena del progenitor en el momento del nacimiento, de un certificado de nacimiento completo legalizado y traducido, y de la documentación de registro o declaración presentada ante una misión diplomática eslovena o una unidad administrativa (upravna enota)."
            }
          ]
        },
        {
          "id": "article-12",
          "name": "Naturalización facilitada para expatriados (Artículo 12)",
          "source": "Guía de Eslovenia, «Descendencia: origen por los progenitores, residencia de la cuarta generación y vínculos del Artículo 13»",
          "summary": "Naturalización facilitada en virtud del Artículo 12 de la ZDRS para descendientes de emigrantes eslovenos hasta la cuarta generación directa, que reduce el mínimo ordinario de diez años de residencia a al menos un año de residencia efectiva y continua en Eslovenia con un estatus de extranjero regulado: no puede completarse desde el extranjero.",
          "openWhy": "Los descendientes lejanos hasta la cuarta generación directa (hijos, nietos, bisnietos y tataranietos de emigrantes eslovenos, conocidos como izseljenci) pueden solicitar la naturalización facilitada en virtud del Artículo 12 de la ZDRS, que reduce el mínimo ordinario de diez años de residencia a al menos un año de residencia efectiva y continua en Eslovenia con un estatus de extranjero regulado inmediatamente antes de la solicitud. El Artículo 12 es una concesión discrecional y no un derecho automático, y los solicitantes están exentos de renunciar a la nacionalidad extranjera anterior.",
          "questions": [
            {
              "id": "within-fourth-generation",
              "text": "¿Es usted descendiente en línea directa de un emigrante esloveno dentro de la cuarta generación: hijo, nieto, bisnieto o tataranieto?",
              "failIf": "no",
              "note": "El Artículo 12 se extiende hasta la cuarta generación directa de emigrantes eslovenos y no más allá. Los parientes colaterales y los descendientes de la quinta generación quedan fuera de su ámbito."
            },
            {
              "id": "one-year-residence",
              "text": "¿Ha completado usted, o completará, al menos un año de residencia efectiva y continua en Eslovenia con un estatus de extranjero regulado inmediatamente antes de presentar la solicitud?",
              "failIf": "no",
              "note": "El Artículo 12 exige establecer un estatus de extranjero regulado y completar al menos un año de residencia efectiva y continua en Eslovenia: los bisnietos y tataranietos no pueden completar una solicitud del Artículo 12 únicamente a través de un consulado."
            },
            {
              "id": "article-10-standards",
              "text": "¿Puede usted cumplir los requisitos designados del Artículo 10 que el Artículo 12 sigue aplicando: dominio básico del idioma esloveno, medios de subsistencia documentados y antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "Los solicitantes del Artículo 12 deben satisfacer igualmente los requisitos designados del Artículo 10, entre ellos el dominio básico del idioma esloveno, medios de subsistencia documentados y antecedentes penales limpios, documentados con un certificado básico de esloveno, registros de subsistencia y certificados policiales."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con una cadena completa de linaje del registro civil hasta el antepasado emigrante y la prueba de su estatus de extranjero regulado y de un año de residencia continua en Eslovenia?",
              "dependsIf": "no",
              "note": "Los expedientes del Artículo 12 exigen una cadena completa de linaje del registro civil hasta el antepasado emigrante, la prueba del estatus de extranjero regulado y de un año de residencia continua en Eslovenia, un certificado básico de esloveno, registros de subsistencia y certificados policiales."
            }
          ]
        },
        {
          "id": "article-13",
          "name": "Naturalización extraordinaria por motivos nacionales (Artículo 13)",
          "source": "Guía de Eslovenia, «Descendencia: origen por los progenitores, residencia de la cuarta generación y vínculos del Artículo 13»",
          "summary": "Naturalización extraordinaria discrecional en virtud del Artículo 13 de la ZDRS para emigrantes y descendientes en línea directa hasta la segunda generación, y para miembros de la minoría nacional eslovena autóctona en el extranjero: puede eximir de la residencia en Eslovenia, pero exige al menos cinco años de participación activa en organizaciones eslovenas en el extranjero y una determinación gubernamental de interés nacional.",
          "openWhy": "Para los emigrantes y los descendientes en línea directa hasta la segunda generación (hijos y nietos), o para los miembros de la minoría nacional eslovena autóctona en el extranjero, el Artículo 13 de la ZDRS y el Artículo 3 del Decreto URED4413 crean una vía de naturalización extraordinaria por motivos nacionales que puede eximir de la residencia física en Eslovenia, de los ingresos y de las obligaciones fiscales. La aprobación depende de una determinación de interés nacional por parte del Gobierno de Eslovenia, tras un dictamen de la Oficina Gubernamental para los Eslovenos en el Extranjero, y los solicitantes del Artículo 13 están exentos de renunciar a la nacionalidad extranjera anterior.",
          "questions": [
            {
              "id": "within-second-generation",
              "text": "¿Es usted un emigrante, un descendiente en línea directa de un emigrante esloveno dentro de la segunda generación (hijo o nieto), o un miembro de la minoría nacional eslovena autóctona en el extranjero?",
              "failIf": "no",
              "note": "La naturalización extraordinaria por motivos nacionales del Artículo 13 está limitada a la segunda generación directa en virtud del Artículo 3 del Decreto URED4413. Los descendientes más lejanos se tratan, en cambio, en el Artículo 12, que alcanza la cuarta generación pero exige un año de residencia en Eslovenia."
            },
            {
              "id": "five-years-active-ties",
              "text": "¿Puede usted documentar vínculos personales activos de varios años con Eslovenia, incluidos al menos cinco años de participación activa en asociaciones eslovenas, escuelas de idioma u organizaciones de expatriados y de la minoría en el extranjero?",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "Presentar la solicitud al amparo del Artículo 13 basándose solo en la ascendencia familiar fracasa: el Artículo 3 del Decreto URED4413 exige al menos cinco años de participación activa documentada en asociaciones de expatriados eslovenos, escuelas u organizaciones de la minoría en el extranjero, además de una determinación discrecional de interés nacional por parte del Gobierno de Eslovenia, tras un dictamen de la Oficina Gubernamental para los Eslovenos en el Extranjero. La mera prueba de un abuelo esloveno no satisface los criterios legales, y, dado que la concesión es discrecional, determinar si la decisión de interés nacional se adoptaría en su caso es un hecho que una firma debe evaluar."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con registros de linaje de la segunda generación junto con registros verificables de cinco años de actividad organizativa y pruebas de vínculos culturales?",
              "dependsIf": "no",
              "note": "Los expedientes del Artículo 13 combinan registros de linaje de la segunda generación con registros verificables de cinco años de actividad organizativa y pruebas de vínculos culturales."
            }
          ]
        }
      ]
    },
    {
      "id": "south-africa",
      "name": "Sudáfrica",
      "guide": "../south-africa.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por nacimiento en el extranjero (Sección 2(1)(b))",
          "source": "Guía de Sudáfrica, «Ciudadanía por nacimiento en el extranjero a través de un progenitor sudafricano (Sección 2(1)(b))»",
          "summary": "Ciudadanía sudafricana por nacimiento en virtud de la Sección 2(1)(b) de la Ley de Ciudadanía 88 de 1995 para una persona nacida en el extranjero cuya madre o padre tenía la ciudadanía sudafricana en el momento del nacimiento, efectiva una vez que el nacimiento se registra formalmente ante el Departamento del Interior: no existe una vía por los abuelos.",
          "openWhy": "En virtud de la Sección 2(1)(b) de la Ley de Ciudadanía 88 de 1995 (modificada por la Ley 17 de 2010, en vigor desde el 1 de enero de 2013, y aplicada retroactivamente a los nacimientos anteriores a 2013 en Chisuse [2020] ZACC 20), una persona nacida fuera de Sudáfrica cuya madre o padre tenía la ciudadanía sudafricana en el momento del nacimiento es ciudadana sudafricana por nacimiento una vez que el nacimiento se registra formalmente en virtud de la Ley de Registro de Nacimientos y Defunciones. Tras Democratic Alliance v Minister of Home Affairs [2025] ZACC 8 (6 de mayo de 2025), se considera que los progenitores que perdieron automáticamente la ciudadanía en virtud de la Sección 6(1)(a) al naturalizarse en el extranjero el 6 de octubre de 1995 o después, sin permiso previo, nunca la perdieron. La doble ciudadanía está protegida en virtud de la Sección 20 de la Constitución sin permiso previo de conservación.",
          "questions": [
            {
              "id": "parent-citizen-at-birth",
              "text": "¿Tenía al menos uno de sus progenitores la ciudadanía sudafricana en el momento de su nacimiento (incluido un progenitor del que se considera que nunca la perdió en virtud de la sentencia del Tribunal Constitucional de mayo de 2025)?",
              "failIf": "no",
              "note": "La Sección 2(1)(b) exige que al menos uno de los progenitores tuviera la ciudadanía sudafricana cuando nació el solicitante. Sudáfrica no tiene una vía de descendencia por los abuelos, por lo que un abuelo sudafricano cuyo propio hijo no era ciudadano en el momento de su nacimiento no transmite nada en virtud de esta sección."
            },
            {
              "id": "parent-loss-not-reversed",
              "text": "¿Perdió ese progenitor la ciudadanía sudafricana por renuncia formal y voluntaria (Sección 7), por privación (Sección 8) o antes del 6 de octubre de 1995 en virtud de la Ley de 1949?",
              "showIf": {
                "q": "parent-citizen-at-birth",
                "is": "yes"
              },
              "failIf": "yes",
              "note": "La sentencia del 6 de mayo de 2025 en Democratic Alliance [2025] ZACC 8 anuló únicamente las pérdidas automáticas de la Sección 6(1)(a) con retroactividad al 6 de octubre de 1995. La renuncia formal de la Sección 7, la privación de la Sección 8 y las pérdidas anteriores al 6 de octubre de 1995 en virtud de la Ley de 1949 siguen sin revertirse y continúan interrumpiendo la transmisión por los progenitores."
            },
            {
              "id": "registration-records",
              "text": "¿Puede usted completar el registro formal, el Formulario DHA-24 (o BI-24) y el Formulario BI-529 de Determinación del Estatus de Ciudadanía, ante el Departamento del Interior o una misión sudafricana, con un certificado de nacimiento extranjero completo y la prueba del estatus sudafricano de su progenitor en el momento de su nacimiento (documento de identidad, pasaporte, certificado de nacimiento del archivo o confirmación de restablecimiento)?",
              "dependsIf": "no",
              "note": "Los nacimientos en el extranjero no se incorporan automáticamente al Registro de Población del Departamento del Interior: incluso con un progenitor sudafricano que cumpla los requisitos, un hijo nacido en el extranjero no puede obtener un número de documento de identidad ni un pasaporte hasta que se complete el registro formal del nacimiento (DHA-24 / BI-24 y BI-529). Se considera que los progenitores afectados anteriormente por la pérdida automática posterior al 6 de octubre de 1995 en virtud de la Sección 6(1)(a) nunca perdieron la ciudadanía, aunque puede ser necesaria una confirmación de restablecimiento del DHA a través del Portal en Línea de Restablecimiento de la Ciudadanía de My Home Affairs para actualizar los registros del Registro de Población."
            }
          ]
        }
      ]
    },
    {
      "id": "south-korea",
      "name": "Corea del Sur",
      "guide": "../south-korea.html",
      "routes": [
        {
          "id": "restoration",
          "name": "Restablecimiento de la nacionalidad (Artículo 9)",
          "source": "Guía de Corea del Sur, «Descendencia limitada: restablecimiento de la nacionalidad y estatus F-4»",
          "summary": "Restablecimiento de la Nacionalidad (Gukjeok Hoebok) en virtud del Artículo 9 de la Ley de Nacionalidad, estrictamente para personas que tuvieron anteriormente la nacionalidad surcoreana y la perdieron, con una excepción de doble nacionalidad para los antiguos nacionales de 65 años o más que la restablecen con intención de residencia permanente y firman el Juramento de No Ejercicio de la Nacionalidad Extranjera. El visado de Coreano en el Extranjero (F-4) es un permiso de residencia, nunca la ciudadanía.",
          "openWhy": "El Restablecimiento de la Nacionalidad en virtud del Artículo 9 de la Ley de Nacionalidad está disponible estrictamente para las personas que tuvieron anteriormente la nacionalidad surcoreana y la perdieron, habitualmente tras naturalizarse en otro país. En virtud del Artículo 10, los antiguos ciudadanos coreanos de 65 años o más en el momento de la solicitud que entran en Corea del Sur con la intención de residir permanentemente pueden restablecer la ciudadanía coreana conservando su ciudadanía extranjera, siempre que primero actualicen sus registros familiares mediante una Declaración de Pérdida de la Nacionalidad Coreana, establezcan la residencia en el país (habitualmente entrando con un visado de Coreano en el Extranjero F-4 y obteniendo una Tarjeta de Residencia en el País), obtengan la aprobación del Ministerio de Justicia y firmen un Juramento de No Ejercicio de la Nacionalidad Extranjera dentro del año siguiente a la aprobación, comprometiéndose a no ejercer la nacionalidad extranjera dentro de Corea del Sur.",
          "questions": [
            {
              "id": "personally-held",
              "text": "¿Tuvo usted personalmente la nacionalidad surcoreana en el pasado y la perdió (por ejemplo, al naturalizarse en otro país)?",
              "failIf": "no",
              "note": "El Restablecimiento de la Nacionalidad se aplica estrictamente a las personas que tuvieron anteriormente la ciudadanía coreana. Un nacional extranjero que simplemente tiene ascendencia coreana pero nunca tuvo la nacionalidad coreana no puede utilizar el Restablecimiento de la Nacionalidad: los descendientes que nunca tuvieron la nacionalidad coreana no pueden solicitar el restablecimiento únicamente a través de un abuelo o progenitor nacido en Corea, y habitualmente recurren en cambio al marco de residencia de Coreano en el Extranjero (F-4), que es un permiso de residencia y no la ciudadanía."
            },
            {
              "id": "age-65-dual-exception",
              "text": "¿Tiene usted 65 años o más, entra en Corea del Sur con la intención de residir permanentemente y puede firmar el Juramento de No Ejercicio de la Nacionalidad Extranjera dentro del año siguiente a la aprobación, la excepción que permite a un antiguo nacional que restablece su nacionalidad conservar su ciudadanía extranjera?",
              "dependsIf": "no",
              "note": "Corea del Sur restringe en general la doble nacionalidad fuera de excepciones legales limitadas: en virtud de los Artículos 9 y 10, la naturalización o el restablecimiento ordinarios exigen renunciar a la nacionalidad extranjera, a menos que se aplique una excepción específica, como la de los antiguos nacionales de 65 años o más que la restablecen con intención de residencia permanente. Los antiguos nacionales menores de 65 años se enfrentan en general a normas de renuncia, a menos que encajen en una excepción legal limitada; determinar qué excepción, en su caso, se aplica es un hecho que una firma debe comprobar. Incumplir el plazo de un año del Juramento de No Ejercicio es uno de los modos de fracaso que la guía menciona para quienes sí restablecen su nacionalidad al amparo de la excepción."
            },
            {
              "id": "restoration-steps",
              "text": "¿Puede usted completar los pasos del restablecimiento: actualizar sus registros familiares mediante una Declaración de Pérdida de la Nacionalidad Coreana (si su naturalización extranjera nunca se registró), establecer la residencia en el país en Corea (habitualmente entrando con un visado de Coreano en el Extranjero F-4 y obteniendo una Tarjeta de Residencia en el País) y obtener la aprobación del Ministerio de Justicia?",
              "dependsIf": "no",
              "note": "En virtud del Artículo 10, los antiguos nacionales que restablecen su nacionalidad primero actualizan sus registros familiares mediante una Declaración de Pérdida de la Nacionalidad Coreana, establecen la residencia en el país y obtienen la aprobación del Ministerio de Justicia. La adquisición de una ciudadanía extranjera extingue automáticamente la nacionalidad coreana en virtud de la Ley, lo que exige la Declaración administrativa de Pérdida para actualizar los registros familiares."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con Certificados de Relaciones Familiares coreanos, Certificados Básicos o extractos de archivo del Registro Familiar (Jejok-deungbon), su Declaración de Pérdida de la Nacionalidad Coreana, certificados de naturalización extranjera apostillados y certificados de antecedentes penales, y un pasaporte extranjero válido?",
              "dependsIf": "no",
              "note": "Las principales categorías de documentos en los expedientes de restablecimiento incluyen los Certificados de Relaciones Familiares coreanos, los Certificados Básicos o los extractos de archivo del Registro Familiar (Jejok-deungbon), las Declaraciones de Pérdida de la Nacionalidad Coreana, los certificados de naturalización extranjera apostillados y los certificados de antecedentes penales, y los pasaportes extranjeros válidos."
            }
          ]
        }
      ]
    },
    {
      "id": "spain",
      "name": "España",
      "guide": "spain.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad de origen y por opción",
          "source": "Guía de España, «Nacionalidad de origen y por opción» y «Qué cambió en 2025»",
          "summary": "Nacionalidad española a través de un progenitor español, o por opción a través de un progenitor que fue originariamente español y nació en España. Un abuelo por sí solo ya no abre una solicitud desde el extranjero desde que el plazo de la Ley de Memoria Democrática se cerró el 22 de octubre de 2025, aunque subsiste una vía reducida de un año de residencia dentro de España.",
          "openWhy": "En virtud del Artículo 17.1.a del Código Civil español, los hijos nacidos de padre o madre españoles tienen la nacionalidad española de origen. En virtud del Artículo 20.1.b, las personas cuyo padre o madre fue originariamente español y nació en España pueden solicitar la nacionalidad por opción desde el extranjero, sin límite máximo de edad y sin residencia previa en España. Los expedientes respaldados por un justificante electrónico oportuno de la Ley de Memoria Democrática, anterior a la fecha límite del 22 de octubre de 2025, continúan tramitándose.",
          "questions": [
            {
              "id": "spanish-parent",
              "text": "¿Es al menos uno de sus progenitores ciudadano español?",
              "openIf": "yes",
              "note": "En virtud del Artículo 17.1.a del Código Civil español, los hijos nacidos de padre o madre españoles tienen la nacionalidad española de origen (nacionalidad de origen), adquirida automáticamente al nacer."
            },
            {
              "id": "parent-originally-spanish",
              "text": "¿Fue su padre o su madre originariamente español y nació en España, aunque perdiera después la nacionalidad española?",
              "showIf": {
                "q": "spanish-parent",
                "is": "no"
              },
              "openIf": "yes",
              "note": "En virtud del Artículo 20.1.b del Código Civil, las personas cuyo padre o madre fue originariamente español y nació en España pueden solicitar la nacionalidad por opción (nacionalidad por opción) desde el extranjero, sin límite máximo de edad y sin residencia previa en España."
            },
            {
              "id": "spanish-grandparent",
              "text": "¿Tiene usted un abuelo que fue originariamente español?",
              "showIf": {
                "q": "parent-originally-spanish",
                "is": "no"
              },
              "failIf": "no",
              "note": "Con la Ley de Memoria Democrática expirada, tener un abuelo español por sí solo ya no crea un derecho general a solicitar la ciudadanía desde fuera de España, y un antepasado más lejano por sí solo tampoco crea ninguno. La mayoría de las solicitudes consulares de descendencia desde el extranjero dependen ahora de tener un progenitor español."
            },
            {
              "id": "dml-receipt",
              "text": "¿Obtuvo usted una solicitud oficial de cita o un justificante electrónico en virtud de la Ley de Memoria Democrática antes de que el plazo se cerrara a las 23:59 del 22 de octubre de 2025?",
              "showIf": {
                "q": "spanish-grandparent",
                "is": "yes"
              },
              "openIf": "yes",
              "note": "El plazo de solicitud en virtud de la Disposición Adicional 8 de la Ley de Memoria Democrática (Ley 20/2022) se cerró permanentemente a nuevas solicitudes a las 23:59 del 22 de octubre de 2025; los consulados y los registros civiles tramitan únicamente los expedientes respaldados por un justificante electrónico oportuno generado antes de esa fecha límite."
            },
            {
              "id": "one-year-residence",
              "text": "¿Podría usted obtener primero un permiso de residencia legal en España y después vivir de forma continua en España durante un año?",
              "showIf": {
                "q": "dml-receipt",
                "is": "no"
              },
              "failIf": "no",
              "dependsIf": "yes",
              "note": "El Artículo 22.2.f del Código Civil sigue vigente: una persona nacida fuera de España de un progenitor o abuelo que fue originariamente español cumple los requisitos para una vía reducida de un año de residencia legal dentro de España, siempre que el solicitante obtenga primero un permiso de residencia legal en España y resida de forma continua en España durante un año. Los nietos que perdieron la fecha límite de la Ley de Memoria Democrática deben recurrir a esta vía, por lo que una firma construiría el caso en torno al paso de la residencia y no en torno a una solicitud presentada desde el extranjero."
            }
          ]
        },
        {
          "id": "marriage",
          "name": "Nacionalidad por matrimonio",
          "source": "Guía de España, «Nacionalidad por matrimonio»",
          "summary": "El matrimonio con un ciudadano español acorta la naturalización por residencia a un año de residencia legal en España, con al menos un año de matrimonio en el momento de la solicitud.",
          "openWhy": "En virtud del Artículo 22.2.d del Código Civil español, el matrimonio con un ciudadano español acorta el período de naturalización por residencia a un año: el solicitante debe tener un año completo de residencia legal y continua en España y debe haber estado legalmente casado con un nacional español durante al menos un año en el momento de la solicitud, sin separación legal ni de hecho. El matrimonio debe estar inscrito en el Registro Civil español, los solicitantes deben probar su conducta cívica mediante certificados de antecedentes penales limpios y deben superar la prueba de conocimientos constitucionales y socioculturales del Instituto Cervantes (CCSE) junto con el examen de idioma español DELE A2, del que están exentos los nacionales hispanohablantes nativos de países de habla hispana.",
          "questions": [
            {
              "id": "residence-one-year",
              "text": "¿Tiene usted, o completará, un año completo de residencia legal y continua en España?",
              "failIf": "no",
              "note": "Casarse con un ciudadano español no concede la nacionalidad automáticamente, y un cónyuge extranjero tampoco puede naturalizarse desde fuera de España basándose únicamente en la fuerza del matrimonio. En virtud del Artículo 22.2.d, el matrimonio acorta en cambio el período de naturalización por residencia a un año de residencia legal y continua en España."
            },
            {
              "id": "married-one-year",
              "text": "¿Habrá estado usted legalmente casado con su cónyuge español durante al menos un año en el momento de la solicitud, sin separación legal ni de hecho?",
              "failIf": "no",
              "note": "El solicitante debe haber estado legalmente casado con un nacional español durante al menos un año en el momento de la solicitud, sin separación legal ni de hecho, junto con el año de residencia legal y continua en España."
            },
            {
              "id": "registry-exams",
              "text": "¿Estará su matrimonio inscrito en el Registro Civil español y puede usted superar la prueba de conocimientos cívicos CCSE y el examen de idioma español DELE A2 (a menos que sea usted nacional de un país de habla hispana, que está exento del examen de idioma)?",
              "dependsIf": "no",
              "note": "El matrimonio debe estar inscrito en el Registro Civil español. Los solicitantes deben superar la prueba de conocimientos constitucionales y socioculturales del Instituto Cervantes (CCSE) junto con el examen de idioma español DELE A2; los nacionales hispanohablantes nativos de países de habla hispana están exentos del examen de idioma."
            },
            {
              "id": "criminal-record",
              "text": "¿Puede usted probar su conducta cívica mediante certificados de antecedentes penales limpios?",
              "dependsIf": "no",
              "note": "Los solicitantes deben probar también su conducta cívica mediante certificados de antecedentes penales limpios."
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
          "name": "Ciudadanía por descendencia (Sección 5(2))",
          "source": "Guía de Sri Lanka, «Descendencia: un progenitor de Sri Lanka y la regla del registro en un año»",
          "summary": "Ciudadanía de Sri Lanka por descendencia en virtud de la Sección 5(2) de la Ley de Ciudadanía n.º 18 de 1948: una persona nacida fuera de Sri Lanka de un progenitor que era ciudadano de Sri Lanka en el momento del nacimiento ostenta ese estatus solo si el nacimiento se registra dentro del plazo de un año, o dentro del plazo adicional que el Ministro pueda permitir por causa justificada.",
          "openWhy": "La Sección 5(2) de la Ley de Ciudadanía otorga a una persona nacida fuera de Sri Lanka el estatus de ciudadano por descendencia cuando cualquiera de los progenitores era ciudadano de Sri Lanka en el momento del nacimiento y el nacimiento se registra dentro del plazo de un año en un consulado de Sri Lanka o ante el Departamento de Inmigración y Emigración (tasa de registro de Rs. 5,750). La descendencia va estrictamente de progenitor a hijo, y cada generación nacida en el extranjero depende de su propio registro.",
          "questions": [
            {
              "id": "parent-citizen",
              "text": "¿Era al menos uno de sus progenitores ciudadano de Sri Lanka en el momento de su nacimiento?",
              "failIf": "no",
              "note": "La descendencia en virtud de la Sección 5 pasa de un progenitor que es ciudadano en el momento del nacimiento del hijo: no existe una disposición para los abuelos, y la ciudadanía de un abuelo ayuda solo si cada generación intermedia ostentó y, cuando fue necesario, registró el estatus a su vez. Cuando un eslabón de la cadena nunca se registró, puede estar disponible el registro de la Sección 11, pero exige la residencia ordinaria en Sri Lanka."
            },
            {
              "id": "registered-within-year",
              "text": "¿Se registró su nacimiento dentro del año siguiente a su nacimiento, en un consulado de Sri Lanka o ante el Departamento de Inmigración y Emigración, como exige la Sección 5(2)?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "La ciudadanía por descendencia para un hijo nacido fuera de Sri Lanka está condicionada al registro dentro del plazo de un año, o dentro del plazo adicional que el Ministro pueda permitir por causa justificada. El Departamento acepta el registro de nacimientos en el extranjero después del primer año previo pago de Rs. 500 adicionales por cada año de retraso, además de la tasa de Rs. 5,750; si el registro ya no es posible, la Sección 11(1)(b)(ii) cubre a una persona que habría sido ciudadana en virtud de la Sección 5(2) si el nacimiento se hubiera registrado, pero esa vía exige la residencia ordinaria en Sri Lanka."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar la solicitud con su certificado de nacimiento del país de nacimiento (con una traducción al inglés si el original no está en inglés), el certificado de nacimiento consular, los certificados de nacimiento originales de ambos progenitores y el certificado de matrimonio de sus progenitores?",
              "showIf": {
                "q": "parent-citizen",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "La lista de documentos del Departamento para el registro de nacimientos en el extranjero es el certificado de nacimiento del hijo, el certificado de nacimiento consular emitido en virtud de la Ley de Registro de Nacimientos y Defunciones, los certificados de nacimiento originales de ambos progenitores, el certificado de matrimonio original de los progenitores, los documentos de viaje y visados de los progenitores que tenían en el momento del nacimiento, y el certificado de registro o de doble ciudadanía de cualquier progenitor que ostente la ciudadanía por alguna de esas vías."
            }
          ]
        },
        {
          "id": "section-19",
          "name": "Reanudación de la doble ciudadanía (Sección 19(2))",
          "source": "Guía de Sri Lanka, «Doble ciudadanía: reanudación y conservación en virtud de la Sección 19»",
          "summary": "Reanudación de la ciudadanía de Sri Lanka en virtud de la Sección 19(2) de la Ley de Ciudadanía por un antiguo ciudadano cuya ciudadanía cesó en virtud de la Sección 19, 20 o 21, que le permite reanudar el estatus de Sri Lanka permaneciendo como ciudadano del otro país, dentro de las categorías de doble ciudadanía A a G del Departamento y sujeta a la aprobación ministerial.",
          "openWhy": "La Sección 19(2) de la Ley de Ciudadanía permite que una persona cuya ciudadanía de Sri Lanka ha cesado en virtud de la Sección 19, 20 o 21 solicite reanudar el estatus de ciudadano de Sri Lanka permaneciendo como ciudadana del otro país. El Ministro puede hacer la declaración solo si está convencido de que sería beneficioso para Sri Lanka, y el Departamento cobra la tasa, USD 2,000 para el solicitante principal y USD 500 para un cónyuge o un hijo no casado menor de 22 años, solo después de que el Ministro la apruebe.",
          "questions": [
            {
              "id": "former-citizen",
              "text": "¿Fue usted mismo anteriormente ciudadano de Sri Lanka, por descendencia o por registro?",
              "failIf": "no",
              "note": "La reanudación de la Sección 19(2) cubre solo a una persona cuya propia ciudadanía de Sri Lanka ha cesado en virtud de la Sección 19, 20 o 21. No es una vía de ascendencia para quienes la solicitan por primera vez: una persona que nunca fue ciudadana de Sri Lanka no puede utilizarla basándose en un progenitor o abuelo de Sri Lanka."
            },
            {
              "id": "ceased-by-naturalization",
              "text": "¿Cesó su ciudadanía de Sri Lanka porque usted se convirtió voluntariamente en ciudadano de otro país?",
              "dependsIf": "no",
              "note": "La regla general de Sri Lanka es que la ciudadanía no sobrevive a la naturalización extranjera voluntaria: en virtud de la Sección 20(5), un ciudadano por descendencia, y en virtud de la Sección 21(1), un ciudadano por registro, deja de ser ciudadano al convertirse voluntariamente en ciudadano de otro país. La conservación de la Sección 19(3) es la declaración complementaria, que se solicita antes de que se produzca la pérdida; si su ciudadanía cesó de otro modo, una firma debe confirmar qué disposición se aplica."
            },
            {
              "id": "category-a-g",
              "text": "¿Encaja usted en una de las categorías de doble ciudadanía A a G del Departamento, por ejemplo, mayor de 55 años, un diploma de un año o una cualificación profesional, Rs. 2.5 millones en bienes inmuebles en Sri Lanka o un depósito a plazo fijo de tres años, un depósito o inversión de tres años de USD 25,000, o el cónyuge o el hijo no casado menor de 22 años de un solicitante que cumple los requisitos?",
              "dependsIf": "no",
              "note": "El Departamento de Inmigración y Emigración afirma que cualquier solicitante que pertenezca a una de las categorías A a G del Formulario ‘S’ puede solicitar la doble ciudadanía, y el Ministro puede hacer la declaración solo si está convencido de que, en todas las circunstancias, sería beneficioso para Sri Lanka. Las solicitudes de la Categoría G para hijos nacidos fuera de Sri Lanka deben presentarse antes de que el hijo cumpla 21 años y 6 meses."
            },
            {
              "id": "records",
              "text": "¿Puede usted reunir el expediente del Formulario ‘S’, la solicitud con su declaración jurada justificativa y tres fotografías en color tamaño pasaporte, una copia certificada de su certificado de ciudadanía extranjera y de su pasaporte extranjero, y un informe de antecedentes policiales del país de su ciudadanía extranjera con una antigüedad no superior a doce meses?",
              "dependsIf": "no",
              "note": "Cada miembro de una familia presenta un Formulario ‘S’ por separado. Un solicitante de reanudación presenta una copia certificada del certificado de ciudadanía extranjera y de las páginas de datos biográficos y observaciones del pasaporte extranjero, un informe reciente de antecedentes policiales (solo solicitantes mayores de 16 años) y el pasaporte anterior de Sri Lanka, si está disponible; la tasa se cobra solo después de la aprobación ministerial, y la fecha de pago es la fecha efectiva de la doble ciudadanía."
            }
          ]
        }
      ]
    },
    {
      "id": "st-kitts-and-nevis",
      "name": "San Cristóbal y Nieves",
      "guide": "../st-kitts-and-nevis.html",
      "routes": [
        {
          "id": "descent",
          "name": "Registro por descendencia (sección 3A)",
          "source": "Guía de San Cristóbal y Nieves, «Ciudadanía por descendencia: registro de la sección 3A (2026)»",
          "summary": "Registro como ciudadano en virtud de la sección 3A de la Ley de Ciudadanía, Cap. 1.05, insertada por la Ley de Ciudadanía (Enmienda) de 2026, para adultos nacidos en el extranjero el 19 de septiembre de 1983 o después: una vía por progenitor (Formulario D.2) y una vía por abuelo (Formulario D.1) en virtud del Reglamento de Ciudadanía (Solicitudes y Formularios para Adultos) de 2026 (S.R.O. n.º 27 de 2026), con una tasa no reembolsable de XCD 1,350 que cubre el juramento de lealtad y un certificado de registro, los documentos de linaje y una revisión de seguridad nacional. Las solicitudes se reciben desde el 2 de noviembre de 2026.",
          "openWhy": "La sección 3A cerró una laguna que existía desde la Independencia en 1983: muchas personas nacidas en el extranjero, hijas de padres de San Cristóbal y Nieves, carecían de vía a la ciudadanía cuando un progenitor nunca las había registrado siendo niños. La Sección 93 de la Constitución protege la doble ciudadanía, de modo que el registro no exige renunciar a otra nacionalidad, y quien vio denegado su registro antes del Reglamento de 2026 porque no le era aplicable ninguna disposición puede presentar una solicitud en virtud de la sección 3A sin que la denegación anterior se tenga en cuenta.",
          "questions": [
            {
              "id": "born-1983",
              "text": "¿Nació fuera de San Cristóbal y Nieves el 19 de septiembre de 1983 o después?",
              "failIf": "no",
              "note": "La sección 3A alcanza solo a los adultos nacidos en el extranjero el 19 de septiembre de 1983 o después, el Día de la Independencia. Toda persona nacida antes de esa fecha queda fuera de la vía sea cual sea su ascendencia, y la guía no documenta ninguna otra vía de registro por descendencia para ese caso."
            },
            {
              "id": "adult",
              "text": "¿Tiene 18 años o más?",
              "failIf": "no",
              "note": "La sección 3A es una vía para adultos: el artículo 8 del Reglamento de 2026 exige que el solicitante tenga plena edad y capacidad. Los hijos de ciudadanos se registran, en cambio, en virtud del Reglamento de Ciudadanía (Solicitudes por Matrimonio e Hijos) de 2024 (S.R.O. n.º 21 de 2024)."
            },
            {
              "id": "parent-qualifies",
              "text": "¿Es al menos uno de sus padres ciudadano de San Cristóbal y Nieves por haberlo llegado a ser en la Independencia en virtud de la sección 90(a), (b), (c) o (f) o de la sección 91 de la Constitución, o por haber sido registrado en virtud de la sección 3(2) de la Ley de Ciudadanía?",
              "anyOf": "ancestor",
              "note": "Esta es la vía por progenitor, que se presenta con el Formulario D.2. Un progenitor nacido en la Federación después de 1983 puede darle acceso. No lo da un progenitor que llegó a ser ciudadano solo por registro por matrimonio, naturalización, inversión o la propia sección 3A."
            },
            {
              "id": "grandparent-qualifies",
              "text": "¿Llegó al menos uno de sus abuelos a ser ciudadano de San Cristóbal y Nieves en la Independencia en virtud de la sección 90(a) o (b) de la Constitución, por ejemplo un abuelo nacido en San Cristóbal y Nieves, o nacido fuera de allí de un progenitor nacido allí?",
              "anyOf": "ancestor",
              "note": "Esta es la vía por abuelo, que se presenta con el Formulario D.1. Su progenitor no necesita tener ni haber tenido la ciudadanía. Se presume que un abuelo nacido en la Federación antes del 19 de septiembre de 1983 tenía el estatus de ciudadano británico o de ciudadano de los Territorios Británicos Dependientes que la sección exige, y su certificado de nacimiento de la Federación se acepta como prueba de ello."
            },
            {
              "id": "records",
              "text": "¿Puede reunir el expediente de linaje: su propio certificado de nacimiento con los nombres de ambos padres, el certificado de nacimiento de cada progenitor de la línea y, en una solicitud por abuelo, el certificado de nacimiento del abuelo, un documento por cada cambio de nombre en la línea, su pasaporte vigente o documento nacional de identidad, dos fotografías tamaño pasaporte de los últimos seis meses y certificados de antecedentes penales de los países en los que ha vivido?",
              "dependsIf": "no",
              "note": "El artículo 10 del Reglamento de 2026 establece la lista de documentos, y la carga de probar el linaje recae en todo momento sobre el solicitante: el Ministerio no acepta una afirmación de descendencia sin respaldo. La tasa es de XCD 1,350, no reembolsable en ninguna circunstancia, y la solicitud no se considera recibida hasta que se paga la tasa."
            }
          ],
          "anyGroups": {
            "ancestor": {
              "note": "Se requiere al menos un ascendiente que califique: un progenitor por los motivos de las secciones 90, 91 o 3(2), o un abuelo en virtud de la sección 90(a) o (b). El artículo 8(4) del Reglamento de 2026 excluye a los ascendientes que llegaron a ser ciudadanos solo por registro en virtud de la sección 92 de la Constitución, por naturalización en virtud de la sección 6 de la Ley, por inversión en virtud de la sección 3(5) o en virtud de la propia sección 3A."
            }
          }
        },
        {
          "id": "investment",
          "name": "Ciudadanía por inversión",
          "source": "Guía de San Cristóbal y Nieves, «Opciones de ciudadanía directa de San Cristóbal y Nieves»",
          "summary": "Ciudadanía directa por inversión en virtud de la Ley de Ciudadanía de Saint Christopher and Nevis y las S.R.O. n.º 20 y 43 de 2024, administrada por la Unidad de Ciudadanía por Inversión, órgano estatutario: una Contribución para un Estado Insular Sostenible o una contribución de la Opción de Beneficio Público de US$250,000, o bienes raíces aprobados desde US$325,000 (promotor/condominio) o US$600,000 (vivienda unifamiliar) con una tenencia de siete años: la nueva admisión cierra el 31 de enero de 2029 y el programa termina el 1 de enero de 2030.",
          "openWhy": "San Cristóbal y Nieves concede la nacionalidad directa tras la aprobación, en lugar de una residencia por etapas, y la Sección 93 de la Constitución de 1983 protege explícitamente la doble ciudadanía, por lo que no se obliga a los solicitantes a renunciar a sus nacionalidades existentes ni a entregar pasaportes extranjeros; actualmente no se aplica ningún requisito de residencia física. A finales de noviembre de 2026, la Federación anunció un cierre estructurado acordado con la UE: los nuevos expedientes se recibirán hasta el 31 de enero de 2029, la tramitación de los expedientes presentados concluirá el 31 de diciembre de 2029 y el programa terminará de forma permanente el 1 de enero de 2030: los ciudadanos actuales no se ven afectados, y la política oficial prohíbe descuentos en las tasas o precios reducidos durante la transición.",
          "questions": [
            {
              "id": "inv-sisc",
              "text": "¿Puede realizar la Contribución para un Estado Insular Sostenible (SISC) de US$250,000 (que cubre a un solicitante solo o a una familia de hasta cuatro personas, con importes adicionales escalonados por dependientes extra)?",
              "anyOf": "investment",
              "note": "La SISC sustituyó al retirado Fondo de Crecimiento Sostenible (SGF) y exige un pago no reembolsable de US$250,000 al Fondo Consolidado Federal que cubre a un solicitante solo o a una familia de hasta cuatro personas, con importes adicionales escalonados por dependientes extra. Citar el retirado SGF o los precios familiares anteriores a 2024 es uno de los errores señalados en la guía."
            },
            {
              "id": "inv-pbo",
              "text": "¿Puede realizar la contribución de la Opción de Beneficio Público (PBO) de al menos US$250,000 destinada a un Proyecto de Beneficio Público designado por el gobierno?",
              "anyOf": "investment",
              "note": "La Opción de Beneficio Público exige una contribución mínima no reembolsable de US$250,000 destinada a un Proyecto de Beneficio Público designado por el gobierno en infraestructura local, vivienda o industria nacional."
            },
            {
              "id": "inv-real-estate",
              "text": "¿Puede comprar bienes raíces aprobados al precio mínimo aplicable: US$325,000 para Bienes Raíces de Promotor o una unidad de condominio privada aprobada, o US$600,000 para una vivienda privada unifamiliar, y mantener la propiedad durante siete años completos?",
              "anyOf": "investment",
              "note": "Ambos niveles de propiedad conllevan un requisito obligatorio de tenencia de siete años antes de la reventa, en virtud de la S.R.O. n.º 43 de 2024."
            },
            {
              "id": "agent-interview-biometrics",
              "text": "¿Puede presentar el expediente únicamente a través de un Agente Autorizado local con licencia de la CIU, y pueden el solicitante principal y los dependientes que cumplan los requisitos y tengan 16 años o más completar las entrevistas obligatorias y el registro biométrico?",
              "dependsIf": "no",
              "note": "Todos los expedientes deben presentarse únicamente a través de un Agente Autorizado local con licencia de la CIU; la presentación privada por cuenta propia no está disponible. La CIU, órgano estatutario, aplica una diligencia debida reforzada, entrevistas obligatorias para el solicitante principal y los dependientes que cumplan los requisitos y tengan 16 años o más, y registro biométrico obligatorio. La documentación de respaldo abarca documentos de identidad y de estado civil (con progenitores que pueden cumplir los requisitos desde los 55 años en virtud de las enmiendas de 2024), certificados de antecedentes penales y pruebas verificadas del origen de los fondos."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "El programa exige al menos una de tres vías de inversión en virtud de las S.R.O. n.º 20 y 43 de 2024: una Contribución para un Estado Insular Sostenible de US$250,000, una contribución de la Opción de Beneficio Público de US$250,000, o bienes raíces aprobados desde US$325,000 (promotor/condominio) o US$600,000 (vivienda unifamiliar) con una tenencia de siete años. Sin una de ellas, la guía no identifica ninguna vía de inversión."
            }
          }
        }
      ]
    },
    {
      "id": "sweden",
      "name": "Suecia",
      "guide": "../sweden.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia y conservación a los 22 años (Secciones 2 y 14)",
          "source": "Guía de Suecia, «Descendencia: filiación según la Sección 2, conservación entre los 18 y los 22 años y recuperación en la UE»",
          "summary": "Ciudadanía sueca por descendencia en virtud de la Sección 2 de la Ley de Ciudadanía (Lag (2001:82)), que se transmite al nacer de un progenitor sueco: de forma incondicional para los nacimientos producidos el 1 de abril de 2015 o después, sujeta a la pérdida automática a los 22 años en virtud de la Sección 14 para los ciudadanos nacidos en el extranjero que nunca residieron en Suecia ni establecieron afinidad, con una vía limitada de recuperación conforme al derecho de la UE añadida el 6 de junio de 2026.",
          "openWhy": "En virtud de la Sección 2 de la Lag (2001:82), desde el 1 de abril de 2015 todo niño con al menos un progenitor ciudadano sueco recibe la ciudadanía sueca automáticamente al nacer, independientemente del país de nacimiento o del estado civil de los progenitores, y Suecia permite la ciudadanía doble y múltiple desde el 1 de julio de 2001. Los ciudadanos nacidos en el extranjero conservan esa ciudadanía después de los 22 años si residen en Suecia, establecen afinidad (samhörighet), viven siete años en otro país nórdico o presentan la solicitud de conservación gratuita entre los 18 y los 22 años.",
          "questions": [
            {
              "id": "parent-swedish",
              "text": "¿Al menos uno de sus progenitores tenía la ciudadanía sueca cuando usted nació?",
              "failIf": "no",
              "note": "La Sección 2 transmite la ciudadanía sueca de un progenitor al nacer; la guía no identifica ninguna vía directa por abuelos. Lo que importa es la situación del propio progenitor en el momento del nacimiento, incluido si la propia posición del progenitor superó la regla de los 22 años de la Sección 14."
            },
            {
              "id": "pre-2015-father-bar",
              "text": "¿Nació usted fuera de Suecia antes del 1 de abril de 2015, de un padre sueco no casado y una madre extranjera?",
              "showIf": {
                "q": "parent-swedish",
                "is": "yes"
              },
              "failIf": "yes",
              "failOutcome": "depends",
              "note": "Antes del 1 de abril de 2015, una madre sueca transmitía la ciudadanía automáticamente, mientras que un niño nacido fuera de Suecia de un padre sueco no casado y una madre extranjera no adquiría la nacionalidad sueca automáticamente al nacer. La transmisión automática sin distinción de género desde un padre sueco no casado en el extranjero entró en vigor el 1 de abril de 2015 en virtud de la Sección 2: si a un caso anterior a 2015 se le aplica algún otro fundamento es un hecho que una firma debe comprobar frente a las normas vigentes en el momento del nacimiento."
            },
            {
              "id": "retention-22",
              "text": "¿Nació usted fuera de Suecia y nunca ha residido en Suecia ni ha pasado tiempo allí demostrando afinidad (samhörighet: estancias largas o visitas cortas regulares)? En caso afirmativo, ¿conservó la ciudadanía sueca después de los 22 años: viviendo en Suecia antes de los 22, residiendo al menos siete años en Dinamarca, Finlandia, Islandia o Noruega, o presentando la solicitud de conservación gratuita (Ansökan om att få behålla svenskt medborgarskap) estrictamente entre los 18 y los 22 años? Responda Sí si nació en Suecia, ha vivido en Suecia o ha establecido afinidad, tiene solo la ciudadanía sueca y quedaría apátrida en caso de pérdida, o todavía tiene menos de 22 años.",
              "showIf": {
                "q": "parent-swedish",
                "is": "yes"
              },
              "openIf": "yes",
              "failIf": "no",
              "failOutcome": "depends",
              "note": "En virtud de la Sección 14, una persona nacida fuera de Suecia que nunca ha residido en Suecia y nunca ha pasado tiempo allí en circunstancias que demuestren afinidad pierde la ciudadanía sueca automáticamente al cumplir los 22 años, salvo que la pérdida causara apatridia o que la persona hubiera vivido al menos siete años en Dinamarca, Finlandia, Islandia o Noruega. Los viajes breves e irregulares rara vez satisfacen por sí solos la samhörighet, y Migrationsverket no acepta solicitudes de conservación antes del 18.º cumpleaños ni después del 22.º. Sin embargo, la reforma del 6 de junio de 2026 abrió una vía limitada de recuperación para las personas que perdieron la ciudadanía a los 22 años cuando la pérdida produjo consecuencias desproporcionadas conforme al derecho de la UE para ellas o para familiares en Suecia o en otro Estado miembro de la UE: Migrationsverket evalúa estrictamente las circunstancias existentes hasta el 22.º cumpleaños, por lo que si esa vía encaja es un hecho que una firma debe comprobar."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con registros del Registro de Población sueco (Skatteverket) o documentación de pasaporte anterior que pruebe la ciudadanía sueca de su progenitor en el momento de su nacimiento, y su certificado de nacimiento completo (más el certificado de matrimonio de sus progenitores para una línea paterna anterior al 1 de abril de 2015)?",
              "dependsIf": "no",
              "note": "La verificación de un expediente sueco de descendencia o conservación depende de los registros del Registro de Población sueco (Skatteverket) o de documentación de pasaporte anterior que pruebe la ciudadanía sueca del progenitor en el momento del nacimiento, el certificado de nacimiento completo del solicitante y el certificado de matrimonio de los progenitores cuando se evalúa un nacimiento paterno anterior al 1 de abril de 2015. Los solicitantes de conservación presentan copias certificadas del pasaporte o de documentos de identidad y prueba de ciudadanía sin tasa de solicitud; los solicitantes de recuperación después de los 22 años deben reunir registros fechados anteriores a los 22 años que acrediten un impacto desproporcionado conforme al derecho de la UE."
            }
          ]
        }
      ]
    },
    {
      "id": "switzerland",
      "name": "Suiza",
      "guide": "../switzerland.html",
      "routes": [
        {
          "id": "marriage",
          "name": "Naturalización facilitada para cónyuges (Artículo 21)",
          "source": "Guía de Suiza, «Matrimonio: naturalización facilitada del Artículo 21 en Suiza y en el extranjero»",
          "summary": "Naturalización federal facilitada en virtud del Artículo 21 de la SCA para cónyuges de ciudadanos suizos, en dos vías: en Suiza, tres años de unión matrimonial más cinco años de residencia en Suiza; en el extranjero, seis años de unión matrimonial más vínculos estrechos con Suiza.",
          "openWhy": "El Artículo 21 de la Ley de Ciudadanía Suiza (SCA) y la Ordenanza SR 141.01 ofrecen al cónyuge extranjero de un ciudadano suizo una vía de naturalización facilitada. Si vive en Suiza, el cónyuge debe haber estado casado y viviendo en unión matrimonial estable con el ciudadano suizo durante al menos tres años y haber residido en Suiza durante un total de cinco años, incluidos los doce meses completos inmediatamente anteriores a la solicitud, con una integración satisfactoria (dominio B1 oral y A2 escrito de alemán, francés o italiano, entre otros requisitos). Si vive en el extranjero, el cónyuge debe haber estado casado y viviendo en unión matrimonial durante al menos seis años y probar vínculos estrechos con Suiza. Suiza permite la doble ciudadanía sin restricciones desde el 1 de enero de 1992.",
          "questions": [
            {
              "id": "spouse-eligible",
              "text": "¿Su cónyuge ya tenía la ciudadanía suiza cuando se casaron, es decir, no la adquirió mediante naturalización ordinaria después del matrimonio, y su cónyuge sigue vivo?",
              "failIf": "no",
              "note": "En ambas vías del Artículo 21, la naturalización facilitada queda generalmente excluida cuando el cónyuge suizo adquirió la ciudadanía suiza mediante naturalización ordinaria después de celebrado el matrimonio, o cuando el cónyuge suizo falleció antes de presentarse la solicitud."
            },
            {
              "id": "lives-in-switzerland",
              "text": "¿Vive usted en Suiza con su cónyuge suizo?",
              "note": "El Artículo 21 funciona en dos vías según la residencia: una vía nacional para cónyuges que residen en Suiza y una vía en el extranjero para cónyuges que residen fuera de Suiza. Las condiciones difieren, por lo que las preguntas siguientes siguen la vía en la que usted se encuentra."
            },
            {
              "id": "union-three-years",
              "text": "¿Ha estado casado y viviendo en unión matrimonial estable con su cónyuge suizo durante al menos tres años?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La vía nacional (Artículo 21(1)) exige al menos tres años de matrimonio y unión matrimonial estable junto con el requisito de residencia en Suiza."
            },
            {
              "id": "residence-five-years",
              "text": "¿Ha residido en Suiza durante un total de cinco años, incluidos los doce meses completos inmediatamente anteriores a la solicitud?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "failIf": "no",
              "note": "El Artículo 21(1) exige cinco años en total de residencia en Suiza, y los doce meses inmediatamente anteriores a la solicitud deben pasarse en Suiza en su totalidad."
            },
            {
              "id": "integration",
              "text": "¿Puede probar una integración satisfactoria: respeto del orden público y de los valores constitucionales, dominio B1 oral y A2 escrito de alemán, francés o italiano, y participación económica sin asistencia social sin reembolsar durante los tres años anteriores?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Los solicitantes de la vía nacional deben probar una integración satisfactoria en virtud de la Ordenanza SR 141.01, incluidos los niveles de idioma B1 oral y A2 escrito en una lengua nacional suiza y la autosuficiencia económica. Los expedientes de respaldo combinan declaraciones de matrimonio y de unión matrimonial, permisos de residencia, credenciales de idioma, extractos de cumplimiento penal, de ejecución de deudas y fiscal, y referencias de integración."
            },
            {
              "id": "union-six-years",
              "text": "¿Ha estado casado y viviendo en unión matrimonial con su cónyuge suizo durante al menos seis años?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "no"
              },
              "failIf": "no",
              "note": "La vía en el extranjero (Artículo 21(2)) exige al menos seis años de matrimonio y unión matrimonial para un cónyuge que reside fuera de Suiza."
            },
            {
              "id": "close-ties",
              "text": "¿Puede probar vínculos estrechos con Suiza: visitas regulares, competencia en una lengua nacional suiza, familiaridad con la sociedad suiza y contactos suizos activos?",
              "showIf": {
                "q": "lives-in-switzerland",
                "is": "no"
              },
              "dependsIf": "no",
              "note": "El Artículo 21(2) se centra en vínculos estrechos con Suiza demostrables junto con los seis años de unión matrimonial; los expedientes de respaldo combinan declaraciones de matrimonio y de unión matrimonial, registros de vínculos estrechos, credenciales de idioma y extractos de cumplimiento."
            }
          ]
        }
      ]
    },
    {
      "id": "trinidad-and-tobago",
      "name": "Trinidad y Tobago",
      "guide": "../trinidad-and-tobago.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (Sección 17(3), enmendada en 2025)",
          "source": "Guía de Trinidad y Tobago, «Ciudadanía constitucional por descendencia (Sección 17(3))»",
          "summary": "Ciudadanía por descendencia en virtud de la Sección 17(3) de la Constitución y la Sección 5 de la Ley de Ciudadanía (Cap. 1:50), ampliada por la Ley de Enmienda de la Constitución de 2025 (Ley n.º 6 de 2025, en vigor desde el 10 de octubre de 2025): una persona nacida en el extranjero el 1 de agosto de 1976 o después reúne los requisitos cuando un progenitor o un abuelo tenía la ciudadanía de Trinidad y Tobago en el momento de su nacimiento, incluida la ciudadanía por descendencia. No existe vía para bisnietos.",
          "openWhy": "En virtud de la Sección 17(3) de la Constitución, enmendada por la Ley n.º 6 de 2025, toda persona nacida fuera de Trinidad y Tobago el 1 de agosto de 1976 o después puede adquirir la ciudadanía por descendencia si al menos un progenitor o abuelo era ciudadano de Trinidad y Tobago en la fecha de nacimiento del solicitante; como la Ley de 2025 eliminó la anterior prohibición de «otherwise than by descent», un progenitor o abuelo que reúna los requisitos y que a su vez tuviera la ciudadanía por descendencia puede ahora transmitir el estatus dentro del alcance generacional permitido. El reconocimiento formal adopta la forma de un certificado de ciudadanía concedido por el Ministro en virtud de la Sección 5 enmendada del Cap. 1:50, no se exige residencia dentro de Trinidad y Tobago, y la doble ciudadanía está protegida para los ciudadanos por nacimiento o por descendencia en virtud de la Ley n.º 8 de 1988.",
          "questions": [
            {
              "id": "parent-or-grandparent-citizen",
              "text": "¿Al menos uno de sus progenitores o abuelos tenía la ciudadanía de Trinidad y Tobago en la fecha en que usted nació (incluida la ciudadanía que ellos mismos tuvieran por descendencia)?",
              "failIf": "no",
              "note": "La Sección 17(3) examina la situación del antepasado en el momento del nacimiento del solicitante: si el antepasado había renunciado a la nacionalidad o aún no había adquirido la ciudadanía antes de esa fecha de nacimiento, la elegibilidad fracasa. El texto enmendado se limita deliberadamente a progenitores y abuelos: los bisnietos no tienen ninguna vía constitucional ni estatutaria de descendencia en virtud de la Ley n.º 6 de 2025."
            },
            {
              "id": "born-after-1976",
              "text": "¿Nació usted fuera de Trinidad y Tobago el 1 de agosto de 1976 o después?",
              "failIf": "no",
              "note": "La Sección 17(3) se aplica a los nacimientos en el extranjero producidos el 1 de agosto de 1976 o después, la fecha de entrada en vigor de la Constitución Republicana de Trinidad y Tobago. Los nacimientos anteriores a esa fecha quedan fuera de la disposición de descendencia que indica la guía."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con registros civiles vitales ininterrumpidos que vinculen cada generación: certificados de nacimiento oficiales y registros de matrimonio o de cambio de nombre que le conecten con el progenitor o abuelo transmisor, más la prueba documental de que el antepasado tenía la ciudadanía de Trinidad y Tobago en la fecha en que usted nació?",
              "dependsIf": "no",
              "note": "La documentación de respaldo se centra en registros civiles vitales ininterrumpidos que vinculan cada generación, junto con la prueba documental de que el antepasado tenía la ciudadanía de Trinidad y Tobago en la fecha en que nació el solicitante. Las presentaciones prescritas pueden ser realizadas por un progenitor responsable, un tutor o un abuelo en nombre de un menor, o directamente por el solicitante al alcanzar la plena mayoría de edad legal; los reclamantes en el extranjero presentan los expedientes a través de embajadas o consulados de Trinidad y Tobago en el extranjero, mientras que los solicitantes en las islas presentan la solicitud a través de la División de Inmigración y el Ministerio de Seguridad Nacional."
            }
          ]
        }
      ]
    },
    {
      "id": "tunisia",
      "name": "Túnez",
      "guide": "../tunisia.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad de origen por filiación (Artículo 6)",
          "source": "Guía de Túnez, «Filiación de la generación de los progenitores (Artículo 6) y contexto de la residencia ordinaria»",
          "summary": "Nacionalidad tunecina de origen en virtud del Artículo 6 (Nouveau) del Código de Nacionalidad, enmendado por la Ley n.º 2010-55, para todo niño nacido en Túnez o en el extranjero de un padre tunecino o una madre tunecina: la descendencia opera estrictamente en la generación de los progenitores, documentada mediante la transcripción consular del nacimiento.",
          "openWhy": "El Artículo 6 (Nouveau) del Código de Nacionalidad tunecino, enmendado por la Ley n.º 2010-55 el 1 de diciembre de 2010, confiere la nacionalidad tunecina de origen (nationalité d’origine par filiation) por igual a través de un padre tunecino o una madre tunecina, nazca el niño dentro de Túnez o en el extranjero. En virtud del Artículo 30 (Nouveau, Ley n.º 75-79), no existe ninguna norma de autorización previa ni pérdida automática de la nacionalidad tunecina cuando un tunecino se naturaliza en el extranjero; la pérdida solo puede producirse por decreto presidencial. Túnez no ofrece ni una visa dorada ni una vía de ciudadanía por inversión.",
          "questions": [
            {
              "id": "parent-tunisian",
              "text": "¿Al menos uno de sus progenitores era nacional tunecino?",
              "failIf": "no",
              "note": "La elegibilidad se detiene en el nivel de los progenitores: el Artículo 6 cubre al hijo de un padre tunecino o una madre tunecina, y la ley tunecina no prevé ninguna vía independiente por abuelos. Sin un progenitor tunecino, la guía no identifica ninguna vía de descendencia."
            },
            {
              "id": "chain-documented",
              "text": "Si su vínculo tunecino pasa por un abuelo, ¿se ha documentado y transcrito primero la ciudadanía tunecina del progenitor intermedio? (Responda Sí si su progenitor es directamente el nacional tunecino.)",
              "showIf": {
                "q": "parent-tunisian",
                "is": "yes"
              },
              "dependsIf": "no",
              "note": "Un nieto nacido en el extranjero no puede reclamar a partir del expediente de un abuelo tunecino a menos que la ciudadanía tunecina del progenitor intermedio se documente y se transcriba primero."
            },
            {
              "id": "records",
              "text": "¿Puede completar la transcripción consular del nacimiento (transcription d’acte de naissance) con un certificado de nacimiento extranjero completo (apostillado o legalizado y traducido cuando se requiera), un extracto de nacimiento tunecino junto con la tarjeta nacional de identidad tunecina (CIN) o el pasaporte de su progenitor tunecino, y el certificado de matrimonio de sus progenitores o los registros de filiación de estado civil reconocidos?",
              "dependsIf": "no",
              "note": "La transcripción consular del nacimiento se basa en el certificado de nacimiento extranjero completo del solicitante, el extracto de nacimiento tunecino del progenitor tunecino y su CIN o pasaporte, y el certificado de matrimonio de los progenitores o los registros de filiación de estado civil reconocidos. Una advertencia de la guía: en virtud del Artículo 32, un ciudadano tunecino empleado en el servicio público o en el ejército de un Estado extranjero pierde la nacionalidad tunecina por decreto si permanece en ese puesto más de un mes después de un requerimiento oficial del gobierno tunecino que le ordene dimitir."
            }
          ]
        }
      ]
    },
    {
      "id": "turkey",
      "name": "Turquía",
      "guide": "../turkey.html",
      "routes": [
        {
          "id": "descent",
          "name": "Ciudadanía por descendencia (Artículo 7)",
          "source": "Guía de Turquía, «Ciudadanía por descendencia a través de la filiación (Ley 5901, Artículo 7)»",
          "summary": "Ciudadanía turca por descendencia en virtud del Artículo 7 de la Ley de Ciudadanía Turca n.º 5901: un niño nacido en Turquía o en el extranjero de una madre o un padre turcos es automáticamente turco al nacer, con un paso adicional de paternidad legal (soy bağı) para un niño nacido fuera del matrimonio de un padre turco y una madre extranjera.",
          "openWhy": "En virtud del Artículo 7(1) de la Ley n.º 5901, un niño nacido en Turquía o en el extranjero dentro del matrimonio de una madre o un padre turcos es automáticamente turco al nacer, al igual que un niño nacido fuera del matrimonio de una madre turca y un padre extranjero en virtud del Artículo 7(2). La doble ciudadanía está plenamente permitida en virtud de los Artículos 3 y 44, siempre que los ciudadanos turcos comuniquen cualquier nueva nacionalidad con prueba documental a la NVI o a un consulado turco.",
          "questions": [
            {
              "id": "parent-turkish",
              "text": "¿Al menos uno de sus progenitores era ciudadano turco cuando usted nació?",
              "failIf": "no",
              "note": "El Artículo 7 transmite la ciudadanía turca de una madre o un padre turcos al nacer. Sin un progenitor turco, la vía restante de la guía es el programa excepcional de ciudadanía por inversión en virtud del Artículo 12(1)(b), no la descendencia."
            },
            {
              "id": "paternity-established",
              "text": "Si su reclamación pasa por un padre turco y usted nació fuera del matrimonio, ¿se ha establecido la paternidad legal (soy bağı) mediante reconocimiento (tanıma), matrimonio posterior de sus progenitores o sentencia judicial? (Responda Sí si su reclamación pasa por una madre turca, o si nació dentro del matrimonio.)",
              "showIf": {
                "q": "parent-turkish",
                "is": "yes"
              },
              "failIf": "no",
              "note": "En virtud del Artículo 7(3), un niño nacido fuera del matrimonio de un padre turco y una madre extranjera adquiere la ciudadanía turca solo después de que se establezca la paternidad legal (soy bağı) mediante reconocimiento (tanıma), matrimonio posterior o sentencia judicial. Suponer que la descendencia paterna fuera del matrimonio se produce automáticamente es uno de los modos de fracaso señalados en la guía."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con un certificado de nacimiento extranjero apostillado y traducido al turco, la T.C. Kimlik Kartı o el nüfus kaydı (registro civil) de su progenitor turco, y registros de matrimonio o de paternidad?",
              "dependsIf": "no",
              "note": "El registro a través de la NVI o de un consulado turco exige un certificado de nacimiento extranjero apostillado y traducido al turco, la T.C. Kimlik Kartı / nüfus kaydı del progenitor turco, y registros de matrimonio o de paternidad."
            }
          ]
        },
        {
          "id": "investment",
          "name": "Ciudadanía excepcional por inversión (Artículo 12(1)(b))",
          "source": "Guía de Turquía, «Ciudadanía excepcional por inversión (Artículo 12(1)(b) y Artículo 20 del Reglamento)»",
          "summary": "Ciudadanía excepcional por inversión en virtud del Artículo 12(1)(b) de la Ley n.º 5901 y el Artículo 20 del Reglamento de Aplicación: US$400,000 en bienes raíces elegibles, US$500,000 en capital fijo, depósitos, bonos, participaciones en fondos o fondos de pensiones privados, o la creación de 50 empleos: siempre sujeta a una decisión presidencial discrecional.",
          "openWhy": "Los inversores extranjeros que superan la verificación de seguridad nacional y orden público pueden solicitar la ciudadanía excepcional en virtud del Artículo 12(1)(b) de la Ley n.º 5901, que abarca a un cónyuge y a los hijos menores de 18 años, en virtud de una inversión que cumpla los requisitos y esté certificada mediante un Certificado de Conformidad (Uygunluk Belgesi) del ministerio o regulador supervisor, junto con un permiso de residencia de inversor de corta duración en virtud del Artículo 31(1)(j) de la Ley 6458. La aprobación final es siempre una decisión presidencial discrecional, nunca automática, y los umbrales figuran en la normativa ejecutiva y pueden cambiar por Decisión Presidencial.",
          "questions": [
            {
              "id": "inv-real-estate",
              "text": "¿Ha invertido al menos US$400,000 (o el equivalente en moneda extranjera) en bienes raíces turcos elegibles, con una anotación de no venta durante tres años?",
              "anyOf": "investment",
              "note": "Los bienes raíces que cumplen los requisitos exigen al menos US$400,000 atestiguados por el Ministerio de Medio Ambiente, Urbanización y Cambio Climático, un informe oficial de valoración, un recibo bancario de compra de moneda extranjera (Döviz Alım Belgesi) y una anotación de no venta durante tres años en la escritura (o un contrato de promesa de venta notariado con US$400,000 pagados por adelantado)."
            },
            {
              "id": "inv-500k",
              "text": "¿Ha invertido al menos US$500,000 en una de las vías financieras o de capital: capital fijo, un depósito bancario mantenido tres años en bancos turcos, bonos del gobierno turco mantenidos tres años, participaciones en fondos REIT o de capital riesgo mantenidas tres años, o fondos del Sistema de Pensiones Privado (BES) mantenidos tres años?",
              "anyOf": "investment",
              "note": "Cinco vías comparten un mínimo de US$500,000: capital fijo (Ministerio de Industria y Tecnología); un depósito bancario mantenido tres años en bancos turcos (BDDK); bonos del gobierno turco mantenidos tres años (Ministerio de Hacienda y Finanzas); participaciones en fondos REIT o de capital riesgo mantenidas tres años (SPK); y fondos del Sistema de Pensiones Privado (BES) mantenidos tres años en fondos designados por la SEDDK."
            },
            {
              "id": "inv-jobs",
              "text": "¿Ha creado al menos 50 empleos en Turquía?",
              "anyOf": "investment",
              "note": "La creación de al menos 50 empleos (Ministerio de Trabajo y Seguridad Social) también cumple los requisitos en virtud del Artículo 20 del Reglamento."
            },
            {
              "id": "property-type",
              "text": "Si su vía es la de bienes raíces: ¿la propiedad tiene propiedad en condominio (kat mülkiyeti), servidumbre de construcción (kat irtifakı) o es un terreno urbanizable con un edificio ya construido, en lugar de terreno sin edificar (boş arsa/arazi) o terreno agrícola (tarla)?",
              "showIf": {
                "q": "inv-real-estate",
                "is": "yes"
              },
              "failIf": "no",
              "note": "La Decisión Presidencial n.º 7938 (en vigor desde el 12 de diciembre de 2023) restringió los bienes raíces que cumplen los requisitos a la propiedad en condominio (kat mülkiyeti), la servidumbre de construcción (kat irtifakı) o el terreno urbanizable con un edificio construido, excluyendo el terreno sin edificar y el agrícola. Comprar terreno excluido, o incumplir la anotación de tres años, es uno de los modos de fracaso señalados en la guía."
            },
            {
              "id": "conformity-and-discretion",
              "text": "¿Puede obtener el Certificado de Conformidad (Uygunluk Belgesi) del ministerio o regulador supervisor y un permiso de residencia de inversor de corta duración en virtud del Artículo 31(1)(j) de la Ley 6458, con registros de estado civil y de verificación apostillados para la decisión presidencial?",
              "dependsIf": "no",
              "note": "Las presentaciones exigen un Certificado de Conformidad (Uygunluk Belgesi), un permiso de residencia de inversor de corta duración (Artículo 31(1)(j) de la Ley 6458) y registros de estado civil y de verificación apostillados, sin plazo legal de tramitación. Tratar una inversión de US$400,000 o US$500,000 como una concesión garantizada fracasa: en virtud del Artículo 12(1)(b), la ciudadanía excepcional se concede estrictamente por decisión presidencial discrecional tras la verificación de seguridad, y los mínimos ejecutivos pueden cambiar sin legislación parlamentaria."
            }
          ],
          "anyGroups": {
            "investment": {
              "note": "La ciudadanía excepcional por inversión en virtud del Artículo 20 del Reglamento exige al menos una inversión que cumpla los requisitos: US$400,000 en bienes raíces elegibles con una anotación de no venta durante tres años; US$500,000 en capital fijo, un depósito bancario de tres años, bonos del gobierno de tres años, participaciones en fondos REIT o de capital riesgo de tres años, o fondos de pensiones privados BES de tres años; o la creación de al menos 50 empleos. Sin una de ellas, la guía no identifica ninguna vía de inversión."
            }
          }
        }
      ]
    },
    {
      "id": "uae",
      "name": "Emiratos Árabes Unidos",
      "guide": "../uae.html",
      "routes": [
        {
          "id": "golden-visa",
          "name": "Visa Dorada y residencia de larga duración (solo residencia: ninguna vía de ciudadanía)",
          "source": "Guía de Emiratos Árabes Unidos, «Categorías de la Visa Dorada y de residencia de larga duración de los EAU»",
          "summary": "Solo residencia: los Emiratos Árabes Unidos no ofrecen en la práctica ninguna vía de ciudadanía para nacionales extranjeros, independientemente de los años de residencia. La categoría principal es la Visa Dorada de 10 años, renovable y autopatrocinada, incluida la inversión inmobiliaria valorada en 2 millones de AED o más, junto con visas de residencia por empleo, creación de empresas, vinculadas a la propiedad y de jubilación.",
          "openWhy": "Los permisos de residencia de larga duración, incluida la Visa Dorada de 10 años, confieren derechos renovables para vivir, trabajar y estudiar en los EAU sin conferir la ciudadanía emiratí ni un pasaporte emiratí, independientemente de cuántos años resida un nacional extranjero en los Emiratos. La Visa Dorada permite a los nacionales extranjeros que cumplen los requisitos vivir, trabajar y estudiar sin necesitar un empleador local ni un patrocinador emiratí; los titulares pueden patrocinar a cónyuges, hijos de todas las edades y progenitores dependientes, y conservan un privilegio de ausencia prolongada que permite estancias fuera de los EAU más allá del límite de seis meses que ordinariamente cancela las visas de residencia estándar. Todo intermediario que presente una Visa Dorada o una compra inmobiliaria como un paso hacia un pasaporte emiratí describe incorrectamente la ley de los EAU.",
          "questions": [
            {
              "id": "gv-real-estate",
              "text": "¿Posee usted una propiedad en los EAU con una valoración total de al menos 2 millones de AED: propiedad terminada, unidades sobre plano que cumplan los requisitos de promotores aprobados, o propiedades hipotecadas que cumplan las normas oficiales de capital propio (cartera individual o combinada, con la copropiedad conyugal sujeta a normas de valoración y de participación)?",
              "anyOf": "category",
              "note": "Según los criterios del portal oficial del gobierno de los EAU (u.ae) y del Departamento de Tierras de Dubái, los inversores inmobiliarios de la Visa Dorada cumplen los requisitos al poseer una propiedad que alcance el umbral de valoración de 2 millones de AED en las condiciones indicadas."
            },
            {
              "id": "gv-other-categories",
              "text": "¿Encaja usted en otra categoría de la Visa Dorada: inversor público o en fondos, fundador de empresa o emprendedor, o talento especializado o profesional cualificado con un contrato de empleo que cumpla los requisitos y un título académico (con los suelos financieros y salariales exactos fijados por directivas federales y de cada emirato y verificados a través de los baremos de ICP, GDRFA o DLD antes de la presentación)?",
              "anyOf": "category",
              "note": "Categorías separadas de la Visa Dorada cubren a inversores públicos y en fondos, fundadores de empresas y emprendedores, y talentos especializados o profesionales cualificados. Como los suelos financieros de las vías de fondos públicos, salario y jubilación los fijan directivas federales y de cada emirato y se ajustan periódicamente, los umbrales exactos distintos de los inmobiliarios se verifican directamente a través de los baremos de ICP, GDRFA o DLD antes de la presentación: la guía no indica cifras fijas para ellos."
            },
            {
              "id": "maintain-basis",
              "text": "¿Puede mantener la base subyacente que cumple los requisitos (propiedad, empresa o contrato de empleo) durante todo el tiempo que tenga el permiso de residencia?",
              "dependsIf": "no",
              "note": "La residencia en los EAU sigue condicionada a mantener la base que cumple los requisitos en la renovación y durante la vigencia: vender una propiedad de 2 millones de AED que cumple los requisitos sin sustituirla, disolver una empresa patrocinadora o terminar un contrato de empleo sin pasar a una nueva clase de visa hace que el estatus de residencia caduque o se enfrente a la denegación de la renovación."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la presentación con un pasaporte válido, escrituras oficiales de propiedad o cartas de capital propio del promotor/banco (para permisos vinculados a la propiedad), títulos universitarios compulsados y contratos de empleo o licencias comerciales, certificados de matrimonio y de nacimiento compulsados para el patrocinio familiar, un certificado de aptitud médica de los EAU, el registro biométrico del Emirates ID y una cobertura de seguro médico que cumpla los requisitos?",
              "dependsIf": "no",
              "note": "Los expedientes de residencia en los EAU se basan en pasaportes válidos, escrituras oficiales de propiedad o cartas de capital propio del promotor/banco, títulos universitarios compulsados y contratos de empleo o licencias comerciales, certificados de matrimonio y de nacimiento compulsados para el patrocinio familiar, certificados de aptitud médica de los EAU, registro biométrico del Emirates ID y cobertura de seguro médico que cumpla los requisitos."
            }
          ],
          "anyGroups": {
            "category": {
              "note": "La Visa Dorada exige encajar en al menos una categoría: inversión inmobiliaria valorada en 2 millones de AED o más, u otra categoría como inversor público o en fondos, fundador de empresa o emprendedor, o talento especializado o profesional cualificado. Sin una de ellas, la guía identifica solo las visas estándar de residencia por empleo, creación de empresas, vinculadas a la propiedad y de jubilación: todas son solo de residencia, nunca de ciudadanía."
            }
          }
        }
      ]
    },
    {
      "id": "ukraine",
      "name": "Ucrania",
      "guide": "ukraine.html",
      "routes": [
        {
          "id": "territorial-origin",
          "name": "Ciudadanía por origen territorial (Artículo 8)",
          "source": "Guía de Ucrania, «Ciudadanía por origen territorial y estatus dual regulado»",
          "summary": "Ciudadanía ucraniana para personas con raíces familiares o personales en territorio ucraniano antes del 24 de agosto de 1991. Desde el 16 de enero de 2026, los solicitantes adultos deben superar tres exámenes estatales en persona dentro de Ucrania.",
          "openWhy": "El Artículo 8 de la Ley de Ciudadanía de Ucrania permite a las personas con raíces territoriales familiares o personales anteriores al 24 de agosto de 1991 reclamar la ciudadanía ucraniana por origen territorial, evitando las normas estándar de residencia de varios años. En virtud de la Ley n.º 4502-IX, en vigor desde el 16 de enero de 2026, y de la Resolución n.º 1412 del Consejo de Ministros, los ciudadanos de los Estados socios enumerados, incluidos los Estados Unidos, presentan una declaración de reconocimiento en lugar de renunciar a su nacionalidad existente.",
          "questions": [
            {
              "id": "territorial-link",
              "text": "¿Usted, o un progenitor, abuelo o bisabuelo suyo, nació o residió permanentemente antes del 24 de agosto de 1991 en un territorio que pasó a ser Ucrania, o dentro de una formación estatal ucraniana histórica enumerada?",
              "failIf": "no",
              "note": "El Artículo 8 define la elegibilidad a través de vínculos territoriales históricos anteriores a la independencia de Ucrania el 24 de agosto de 1991: el solicitante, o un progenitor, abuelo, bisabuelo, hermano de padre y madre o de uno solo de ellos, hijo o nieto, debe haber nacido o residido permanentemente antes de esa fecha en un territorio que pasó a ser Ucrania o dentro de formaciones estatales ucranianas históricas enumeradas. Sin ese vínculo anterior a 1991, la vía del origen territorial no se abre."
            },
            {
              "id": "aggressor-citizenship",
              "text": "¿Tiene usted la ciudadanía de la Federación de Rusia?",
              "failIf": "yes",
              "note": "Tener la ciudadanía de un Estado agresor como la Federación de Rusia está estrictamente prohibido en el marco de la Ley n.º 4502-IX y provoca la pérdida de la nacionalidad ucraniana, por lo que impide esta vía independientemente del vínculo territorial."
            },
            {
              "id": "records",
              "text": "¿Puede documentar el vínculo territorial anterior a 1991 y su linaje con registros archivísticos o civiles de nacimiento y residencia de cada generación?",
              "dependsIf": "no",
              "note": "Los paquetes de pruebas se centran en registros archivísticos o civiles de nacimiento y residencia que acrediten el vínculo territorial anterior al 24 de agosto de 1991, registros vitales de linaje ininterrumpido que conecten al solicitante con el familiar que cumple los requisitos, los tres certificados de examen estatal y la declaración de reconocimiento cuando corresponda para ciudadanos de Estados aprobados."
            },
            {
              "id": "exams-travel",
              "text": "¿Puede viajar en persona a Ucrania para realizar los tres exámenes estatales (lengua ucraniana con un nivel mínimo B1, la Constitución de Ucrania e historia de Ucrania) en un centro de examen autorizado dentro de Ucrania?",
              "dependsIf": "no",
              "note": "Desde el 16 de enero de 2026, los reclamantes adultos del Artículo 8 deben superar exámenes estatales de lengua ucraniana (nivel mínimo B1), la Constitución de Ucrania e historia de Ucrania. Las autoridades oficiales confirman que estos exámenes por ordenador no pueden realizarse en embajadas o consulados extranjeros; los solicitantes deben viajar en persona a centros de examen autorizados dentro de Ucrania a pesar de las condiciones de guerra en curso. La presentación de la declaración de reconocimiento nunca exime de los tres exámenes obligatorios dentro de Ucrania."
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
          "name": "Ciudadanía por descendencia (Sección 2, Ley de Nacionalidad Británica de 1981)",
          "source": "Guía de Reino Unido, «Ley de Nacionalidad Británica de 1981: descendencia de la Sección 2 y Secciones 3(2) y 3(5)»",
          "summary": "La ciudadanía británica automática se transmite solo a una generación nacida fuera del Reino Unido: a través de un progenitor que sea británico por un título distinto de la descendencia. No existe una vía general de ciudadanía por abuelos, y la visa UK Ancestry es una visa solo para ciudadanos de la Commonwealth, no una vía de ciudadanía.",
          "openWhy": "En virtud de la Sección 2 de la Ley de Nacionalidad Británica de 1981, toda persona nacida fuera del Reino Unido el 1 de enero de 1983 o después se convierte en ciudadano británico por descendencia automáticamente si al menos un progenitor era británico por un título distinto de la descendencia en el momento de su nacimiento, y los adultos que cumplen los requisitos solicitan directamente un pasaporte británico utilizando registros civiles de nacimiento y pruebas del estatus del progenitor en el Reino Unido. La ley del Reino Unido permite la doble ciudadanía libremente. Más allá de esa única generación, solo operan las limitadas disposiciones de registro de menores de 18 años de las Secciones 3(2) y 3(5).",
          "questions": [
            {
              "id": "parent-otherwise-than-by-descent",
              "text": "¿Al menos uno de sus progenitores era ciudadano británico por un título distinto de la descendencia cuando usted nació, por ejemplo nacido, adoptado, naturalizado o registrado en el Reino Unido, en lugar de nacido en el extranjero de un progenitor británico?",
              "openIf": "yes",
              "note": "La Ley de Nacionalidad Británica de 1981 divide a los ciudadanos en británicos por un título distinto de la descendencia y británicos por descendencia. Solo un progenitor de la clase distinta de la descendencia transmite la ciudadanía británica automáticamente a los hijos nacidos fuera del Reino Unido en virtud de la Sección 2."
            },
            {
              "id": "parent-by-descent",
              "text": "¿Al menos uno de sus progenitores era ciudadano británico por descendencia, nacido fuera del Reino Unido de un progenitor británico?",
              "showIf": {
                "q": "parent-otherwise-than-by-descent",
                "is": "no"
              },
              "failIf": "no",
              "note": "La ciudadanía británica automática por descendencia se detiene estrictamente en una generación nacida fuera del Reino Unido, y no existe ninguna vía general de ciudadanía por abuelos: un abuelo nacido en el Reino Unido por sí solo no da a un nieto adulto ninguna reclamación automática. La visa UK Ancestry de cinco años no es una vía de ciudadanía y está restringida a ciudadanos de la Commonwealth (más los Ciudadanos Británicos de Ultramar, los BOTC, los BN(O) y los ciudadanos de Zimbabue), por lo que un ciudadano solo de los Estados Unidos no cumple los requisitos para ella a menos que también tenga un pasaporte de la Commonwealth."
            },
            {
              "id": "under-18-registration",
              "text": "¿La persona a la que esto concierne es menor de 18 años, con tres años continuos de residencia en el Reino Unido (ausencias totales de no más de 270 días): bien por el progenitor británico por descendencia, terminados antes del nacimiento del niño, con un abuelo que era británico por un título distinto de la descendencia (Sección 3(2)), o bien por el niño y ambos progenitores inmediatamente antes de la solicitud (Sección 3(5))?",
              "showIf": {
                "q": "parent-by-descent",
                "is": "yes"
              },
              "failIf": "no",
              "note": "Cuando un niño nace en el extranjero de un progenitor que es británico únicamente por descendencia, la transmisión automática termina. El registro de las Secciones 3(2) y 3(5) opera estrictamente antes de los 18 años, y ambas disposiciones exigen tres años continuos de residencia en el Reino Unido con ausencias totales limitadas a 270 días; ambas vías se cierran permanentemente a los 18 años."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con registros civiles de nacimiento y pruebas del estatus británico del progenitor en el momento pertinente?",
              "dependsIf": "no",
              "note": "Los adultos que cumplen los requisitos en virtud de la Sección 2 solicitan directamente un pasaporte británico utilizando registros civiles de nacimiento y pruebas del estatus del progenitor en el Reino Unido. El registro de la Sección 3(5) exige además el consentimiento escrito de ambos progenitores y buena conducta desde los 10 años."
            }
          ]
        }
      ]
    },
    {
      "id": "uruguay",
      "name": "Uruguay",
      "guide": "../uruguay.html",
      "routes": [
        {
          "id": "descent",
          "name": "Nacionalidad natural por descendencia (Leyes 16.021 y 19.362)",
          "source": "Guía de Uruguay, «Hijos y nietos en virtud de las Leyes 16.021 y 19.362»",
          "summary": "Nacionalidad natural irrevocable en virtud de la Ley n.º 16.021 y la Ley n.º 19.362 para hijos y nietos nacidos en el extranjero de uruguayos de nacimiento, documentada mediante la inscripción del nacimiento extranjero en el Registro Civil de Uruguay (Libro de Extranjeros): no se requiere trasladarse a Uruguay para obtener una cédula y un pasaporte, aunque votar requiere avecinamiento.",
          "openWhy": "Al interpretar el Artículo 74 de la Constitución, la Ley n.º 16.021 reconoció a los hijos nacidos en el extranjero de uruguayos de nacimiento como nacionales naturales, y la Ley n.º 19.362 (31 de diciembre de 2015) extendió el mismo estatus a los nietos de uruguayos de nacimiento. Una vez que el nacimiento extranjero se inscribe formalmente en el Registro Civil de Uruguay (Libro de Extranjeros), el descendiente puede solicitar una cédula de identidad uruguaya y un pasaporte por primera vez a la DNIC o a una oficina consular sin residir en Uruguay, y en virtud del Artículo 81 la nacionalidad natural es constitucionalmente irrevocable y nunca se pierde por naturalizarse en otro país.",
          "questions": [
            {
              "id": "parent-or-grandparent-natural-born",
              "text": "¿Al menos uno de sus progenitores o abuelos era uruguayo de nacimiento?",
              "failIf": "no",
              "note": "El alcance generacional se detiene en el nivel de los nietos: los bisnietos no adquieren el estatus automático de descendencia en virtud de la Ley n.º 19.362, y el antepasado debe ser uruguayo de nacimiento: los ciudadanos legales en virtud del Artículo 75 tienen ciudadanía legal en lugar de nacionalidad natural y no la transmiten en virtud de estas leyes."
            },
            {
              "id": "inscription",
              "text": "¿Su nacimiento extranjero ha sido inscrito formalmente en el Registro Civil de Uruguay (Libro de Extranjeros), bien dentro de Uruguay o a través de un consulado uruguayo?",
              "dependsIf": "no",
              "note": "Inscribir el nacimiento extranjero en el Libro de Extranjeros es una condición previa obligatoria antes de que la DNIC o un consulado emita una cédula o un pasaporte. Tener un pasaporte consular satisface el reconocimiento de la nacionalidad sin conceder automáticamente el sufragio: votar y la inscripción en el Registro Cívico (Credencial Cívica) requieren un Certificado de Avecinamiento de la Corte Electoral que pruebe al menos dos vínculos estatutarios de domicilio en Uruguay."
            },
            {
              "id": "records",
              "text": "¿Puede documentar la reclamación con el certificado de nacimiento uruguayo de su progenitor o abuelo uruguayo, registros de nacimiento extranjeros apostillados y traducidos al español de toda la línea familiar, y un testimonio reciente de la inscripción en el Registro Civil (emitido dentro de los 30 días para la emisión de documentos)?",
              "dependsIf": "no",
              "note": "La documentación esencial incluye el certificado de nacimiento uruguayo del progenitor o abuelo uruguayo, registros de nacimiento extranjeros apostillados y traducidos al español de toda la línea familiar, un testimonio reciente de la inscripción en el Registro Civil (emitido dentro de los 30 días para la emisión de documentos), identificación válida y, para solicitantes adultos mayores de 18 años en el extranjero, una verificación de antecedentes penales apostillada y traducida, como una verificación del FBI en los Estados Unidos. La tasa estándar del pasaporte consular es de USD $72."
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
          "name": "Nacionalidad por nacimiento en el extranjero (Artículo 32)",
          "source": "Guía de Venezuela, «Nacionalidad por nacimiento en el extranjero (Artículo 32)»",
          "summary": "Nacionalidad venezolana por nacimiento para las personas nacidas en el extranjero conforme al Artículo 32 de la Constitución de 1999: incondicional cuando ambos padres son venezolanos por nacimiento, condicionada a la residencia en Venezuela o a una declaración de voluntad cuando lo es uno de los padres, y sujeta a los plazos de edad de 18/25 cuando el padre o la madre es venezolano por naturalización.",
          "openWhy": "El Artículo 32 de la Constitución establece que una persona nacida en el extranjero es venezolana por nacimiento cuando ambos padres son venezolanos por nacimiento (Artículo 32(2)); cuando uno de los padres es venezolano por nacimiento, al establecer su residencia en Venezuela o declarar la voluntad de adoptar la nacionalidad venezolana (Artículo 32(3)); y cuando el padre o la madre es venezolano por naturalización, al establecer su residencia antes de los dieciocho años y declarar la voluntad antes de los veinticinco (Artículo 32(4)). El Artículo 34 dispone que la nacionalidad venezolana no se pierde por adquirir otra nacionalidad.",
          "questions": [
            {
              "id": "both-parents-by-birth",
              "text": "¿Eran ambos padres de usted venezolanos por nacimiento?",
              "note": "Conforme al Artículo 32(2), una persona nacida en territorio extranjero de un padre y una madre que son ambos venezolanos por nacimiento es venezolana por nacimiento sin ninguna otra condición. Cuando solo uno de los padres cumple el requisito, el Artículo 32(3) añade una condición, y el hijo de un padre o una madre naturalizado se enfrenta a los plazos de edad del Artículo 32(4)."
            },
            {
              "id": "one-parent-by-birth",
              "text": "¿Era al menos uno de sus padres venezolano por nacimiento?",
              "showIf": {
                "q": "both-parents-by-birth",
                "is": "no"
              },
              "note": "Toda categoría de nacimiento en el extranjero del Artículo 32 se define por la condición de uno de los padres. Un abuelo venezolano no transmite la nacionalidad por sí solo: el progenitor intermedio debe ser titular de la nacionalidad venezolana por nacimiento por derecho propio, incluso, cuando el Artículo 32(3) le es aplicable, haberla perfeccionado mediante la residencia o una declaración, antes de que la generación siguiente pueda reclamar por medio de él."
            },
            {
              "id": "residence-or-declaration",
              "text": "¿Ha establecido usted su residencia en Venezuela, o ha declarado formalmente su voluntad de adoptar la nacionalidad venezolana?",
              "showIf": {
                "q": "one-parent-by-birth",
                "is": "yes"
              },
              "failIf": "no",
              "failOutcome": "depends",
              "note": "El Artículo 32(3) condiciona la condición a establecer la residencia en Venezuela o a declarar la voluntad de adoptar la nacionalidad; omitir ambos actos deja el reclamo sin perfeccionar. Conforme al Artículo 10 de la Ley de Nacionalidad y Ciudadanía, la declaración se inscribe en el Registro Civil de la jurisdicción del último domicilio de los padres en Venezuela, y los consulados venezolanos registran los nacimientos en el extranjero y expiden una partida de nacimiento venezolana de forma gratuita."
            },
            {
              "id": "naturalized-parent",
              "text": "¿Era al menos uno de sus padres venezolano por naturalización?",
              "showIf": {
                "q": "one-parent-by-birth",
                "is": "no"
              },
              "failIf": "no",
              "note": "Si ninguno de los padres era venezolano por nacimiento ni por naturalización, no se aplica ninguna categoría de nacimiento en el extranjero del Artículo 32: toda categoría depende de la condición de uno de los padres, y un abuelo no transmite nada directamente. La ruta restante es la naturalización ordinaria conforme al Artículo 21 de la Ley de Nacionalidad y Ciudadanía: diez años de residencia, reducidos a cinco para los nacionales de España, Portugal, Italia y los países de América Latina y el Caribe."
            },
            {
              "id": "age-windows",
              "text": "¿Estableció usted su residencia en Venezuela antes de cumplir los dieciocho años, y declaró su voluntad de adoptar la nacionalidad venezolana antes de cumplir los veinticinco?",
              "showIf": {
                "q": "naturalized-parent",
                "is": "yes"
              },
              "failIf": "no",
              "note": "El Artículo 32(4) fija ambos plazos para el hijo de un venezolano naturalizado: la residencia en Venezuela antes de los dieciocho años y la declaración de voluntad antes de los veinticinco. Si incumple cualquiera de los dos plazos, la categoría por nacimiento se cierra, y la ruta restante es la naturalización ordinaria conforme al Artículo 21 de la Ley de Nacionalidad y Ciudadanía."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar el reclamo para el registro consular de nacimiento: su certificado de nacimiento local apostillado, la cédula de identidad, el pasaporte y la propia partida de nacimiento del padre o la madre venezolano (más la gaceta de naturalización cuando uno de los padres es naturalizado), y la dirección del último domicilio de los padres en Venezuela?",
              "dependsIf": "no",
              "note": "Los nacimientos en el extranjero se inscriben en las oficinas consulares venezolanas, que ejercen funciones de Registro Civil, y el acto de registro consular es gratuito conforme al Artículo 55 de la Ley Orgánica de Servicio Consular. El orden importa: el registro debe completarse antes de una primera cita de pasaporte ante SAIME, porque el acta de nacimiento venezolana es el requisito principal para expedir el pasaporte."
            }
          ]
        },
        {
          "id": "article-36",
          "name": "Recuperación de la nacionalidad (Artículo 36)",
          "source": "Guía de Venezuela, «Renuncia y recuperación de la nacionalidad»",
          "summary": "Recuperación de la nacionalidad venezolana por nacimiento conforme al Artículo 36 de la Constitución y al Artículo 16 de la Ley de Nacionalidad y Ciudadanía, por una persona que la renunció formalmente, tras no menos de dos años de domicilio en Venezuela y la declaración de voluntad de recuperarla.",
          "openWhy": "El Artículo 36 de la Constitución y el Artículo 16 de la Ley de Nacionalidad y Ciudadanía permiten a una persona que renunció a la nacionalidad venezolana por nacimiento recuperarla domiciliándose en el territorio de la República por un período no menor de dos años y manifestando la voluntad de hacerlo. Como el Artículo 34 dispone que la nacionalidad no se pierde por adquirir otra nacionalidad, la recuperación es pertinente solo para quienes completaron una renuncia formal.",
          "questions": [
            {
              "id": "venezuelan-by-birth",
              "text": "¿Era usted mismo venezolano por nacimiento?",
              "failIf": "no",
              "note": "La recuperación del Artículo 36 restaura la nacionalidad por nacimiento a la persona que la renunció; no es una ruta de ascendencia para alguien que nunca la tuvo. Un venezolano por naturalización que renunció recupera la nacionalidad solo si vuelve a cumplir los requisitos de naturalización del Artículo 33 de la Constitución."
            },
            {
              "id": "express-renunciation",
              "text": "¿Perdió usted esa nacionalidad mediante una renuncia expresa ante la autoridad venezolana competente: el Registro Civil, o un consulado si renunció en el extranjero?",
              "dependsIf": "no",
              "note": "La nacionalidad por nacimiento se pierde solo por renuncia expresa (Artículo 13 de la Ley), válida únicamente una vez que se posee otra nacionalidad, y una renuncia realizada en el extranjero no produce efecto en Venezuela hasta que se inscribe en el Registro Civil (Artículo 15). Los venezolanos que se naturalizaron en el extranjero sin haber renunciado nunca siguen siendo venezolanos conforme al Artículo 34 y no necesitan recuperar nada."
            },
            {
              "id": "two-years-domicile",
              "text": "¿Ha estado usted domiciliado en Venezuela durante no menos de dos años, y está listo para hacer la declaración de voluntad de recuperar la nacionalidad?",
              "dependsIf": "no",
              "note": "El Artículo 36 de la Constitución y el Artículo 16 de la Ley exigen ambos elementos: el domicilio en el territorio de la República por un período no menor de dos años, seguido de la declaración de voluntad de recuperar la nacionalidad, en la forma que establece el Reglamento. La recuperación no puede completarse desde el extranjero sin ese período de residencia."
            }
          ]
        }
      ]
    },
    {
      "id": "vietnam",
      "name": "Vietnam",
      "guide": "../vietnam.html",
      "routes": [
        {
          "id": "facilitated",
          "name": "Naturalización facilitada y restauración (Artículos 19 y 23, Law No. 79/2025/QH15)",
          "source": "Guía de Vietnam, «Rutas de ascendencia por padres y abuelos conforme a Law No. 79/2025/QH15»",
          "summary": "Naturalización facilitada conforme al Artículo 19 modificado y restauración conforme al Artículo 23 modificado de la Ley de Nacionalidad, reformados por Law No. 79/2025/QH15 (en vigor desde el 1 de julio de 2025), para los vietnamitas en el extranjero y los solicitantes con un progenitor o un abuelo biológico que es o fue ciudadano vietnamita: se exime de las pruebas de residencia de cinco años, idioma vietnamita y medios económicos, pero nunca se garantiza la conservación de un pasaporte extranjero.",
          "openWhy": "Los Artículos 19 (naturalización facilitada) y 23 (restauración) modificados abren la presentación de solicitudes de nacionalidad a los vietnamitas en el extranjero y a los solicitantes que documenten un progenitor biológico o un abuelo paterno o materno (así como un cónyuge o un hijo) que actualmente posee o poseyó anteriormente la ciudadanía vietnamita. Los descendientes que cumplen los requisitos quedan exentos de las normas estándar de residencia permanente de cinco años, dominio del idioma vietnamita y autosuficiencia económica, y pueden presentar sus expedientes en las embajadas o consulados vietnamitas en el extranjero o en los Departamentos de Justicia provinciales dentro de Vietnam.",
          "questions": [
            {
              "id": "parent-or-grandparent-citizen",
              "text": "¿Tiene usted un progenitor biológico, o un abuelo paterno o materno, que actualmente posee o poseyó anteriormente la ciudadanía vietnamita?",
              "failIf": "no",
              "note": "Las rutas facilitadas de los Artículos 19 y 23 transcurren a través de un progenitor o abuelo biológico que es o fue ciudadano vietnamita (los artículos modificados también alcanzan al cónyuge o al hijo de un ciudadano vietnamita). Sin un vínculo de ese tipo, la guía identifica solo vías exclusivamente de residencia: las visas de inversionista DT1-DT4 y las Tarjetas de Residencia Temporal confieren residencia, nunca la nacionalidad, y Vietnam no opera ningún programa de ciudadanía por inversión."
            },
            {
              "id": "dual-retention",
              "text": "Si tiene la intención de conservar una nacionalidad extranjera existente junto a la nacionalidad vietnamita, ¿permite su otro Estado la doble nacionalidad?",
              "dependsIf": "no",
              "note": "Vietnam mantiene un marco básico de nacionalidad única, y conservar un pasaporte extranjero nunca es automático: conservar la nacionalidad extranjera existente exige cumplir tres requisitos legales acumulativos: el otro Estado del solicitante debe permitir la doble nacionalidad, el solicitante no debe usar la nacionalidad extranjera para dañar la seguridad nacional, los intereses ni los derechos legales de Vietnam, y el Presidente de Vietnam debe otorgar una aprobación discrecional explícita. Dentro de Vietnam, las autoridades reconocen exclusivamente la nacionalidad vietnamita. Suponer que la doble nacionalidad está garantizada conforme a Law No. 79/2025/QH15 es uno de los modos de fracaso señalados en la guía."
            },
            {
              "id": "records",
              "text": "¿Puede usted documentar que su padre, su madre o su abuelo es o fue ciudadano vietnamita, y presentar el expediente en una embajada o consulado vietnamita en el extranjero o en un Departamento de Justicia provincial dentro de Vietnam?",
              "dependsIf": "no",
              "note": "Los descendientes que cumplen los requisitos pueden presentar sus expedientes en las embajadas o consulados vietnamitas en el extranjero o en los Departamentos de Justicia provinciales dentro de Vietnam. El reclamo depende de documentar la ciudadanía vietnamita, pasada o presente, del padre, la madre o el abuelo; qué documentos establecen esa condición en el caso de su familia es un hecho que un despacho debe verificar."
            }
          ]
        },
        {
          "id": "birth-registration",
          "name": "Nacionalidad para el hijo de una pareja de nacionalidades mixtas (Artículo 16(2))",
          "source": "Guía de Vietnam, «Rutas de ascendencia por padres y abuelos conforme a Law No. 79/2025/QH15»",
          "summary": "Nacionalidad vietnamita para un hijo nacido en el extranjero de un progenitor vietnamita y un progenitor extranjero conforme al Artículo 16(2) modificado: exige el acuerdo parental documentado que elija la ciudadanía vietnamita en el registro de nacimiento; la solución automática prevista para el caso en que los padres no están de acuerdo se aplica solo a los niños nacidos dentro de Vietnam.",
          "openWhy": "El Artículo 16(2) modificado regula a los hijos de parejas de nacionalidades mixtas (un progenitor vietnamita y un progenitor extranjero): cuando el niño nace en el extranjero, la nacionalidad vietnamita resulta cuando los padres acuerdan formalmente elegir la ciudadanía vietnamita en el registro de nacimiento.",
          "questions": [
            {
              "id": "one-vietnamese-parent",
              "text": "¿Nació el niño en el extranjero de un padre o una madre que es ciudadano vietnamita y un padre o una madre extranjero?",
              "failIf": "no",
              "note": "El Artículo 16(2) se refiere a las parejas de nacionalidades mixtas: un progenitor vietnamita y un progenitor extranjero. Los niños con un progenitor o abuelo vietnamita en otras configuraciones están contemplados, en cambio, por las rutas de naturalización facilitada y restauración conforme a los Artículos 19 y 23."
            },
            {
              "id": "parental-agreement",
              "text": "¿Acordaron formalmente ambos padres elegir la ciudadanía vietnamita para el niño en el registro de nacimiento?",
              "failIf": "no",
              "note": "Conforme al Artículo 16(2) modificado, un niño nacido fuera de Vietnam de un progenitor vietnamita y un progenitor extranjero exige el acuerdo parental registrado que seleccione la nacionalidad vietnamita en el registro de nacimiento. La solución legal automática que concede la nacionalidad vietnamita cuando los padres no están de acuerdo se aplica solo a los niños nacidos dentro del territorio vietnamita; omitir la elección parental de nacionalidad para un hijo de pareja mixta nacido en el extranjero es uno de los modos de fracaso señalados en la guía."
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
    "direct-descendant": "Descendiente en línea directa de la persona perseguida",
    "persecuted": "Antepasado perseguido por el régimen nazi",
    "residence-departure": "El antepasado vivía en Austria y salió a más tardar el 15 de mayo de 1955",
    "ancestor-status": "El antepasado tenía la ciudadanía austriaca o de un Estado sucesor, o era apátrida"
  },
  "belgium/descent": {
    "parent-belgian": "El progenitor era ciudadano belga en el momento de su nacimiento",
    "parent-born-in-belgium": "El progenitor belga nació en Bélgica, o usted nació en Bélgica",
    "attribution-declaration": "El progenitor firmó una declaración de atribución antes de su quinto cumpleaños",
    "retention-28-parent": "Conservó la nacionalidad belga después de los 28 años (paso de conservación del Artículo 22, de los 18 a los 28 años)",
    "retention-28-attribution": "Conservó la nacionalidad belga después de los 28 años (paso de conservación del Artículo 22, de los 18 a los 28 años)",
    "grandparent-belgian": "El abuelo era ciudadano belga",
    "parent-held-at-birth": "El progenitor tenía la ciudadanía belga cuando usted nació",
    "records": "Puede documentar la solicitud con extractos del registro belga y un certificado de nacimiento traducido"
  },
  "canada/descent": {
    "canadian-ancestor": "Antepasado ciudadano canadiense en la línea directa",
    "born-before-cutoff": "Nacido o adoptado fuera de Canadá antes del 15 de diciembre de 2025",
    "parent-born-in-canada": "Padre o madre canadiense nacido en Canadá",
    "presence-test": "El padre o la madre puede documentar 1,095 días en Canadá, o estaba en servicio de la Corona",
    "records": "Puede obtener registros civiles de formato largo de las oficinas originales"
  },
  "croatia/article-11": {
    "emigrant": "El antepasado abandonó permanentemente Croacia antes del 8 de octubre de 1991",
    "lineal-descendant": "Descendiente directo en línea recta de ese emigrante",
    "records": "Puede documentar cada generación con registros apostillados"
  },
  "germany/restoration": {
    "persecuted": "Antepasado perseguido por el régimen nazi, 1933-45",
    "loss": "El antepasado perdió la ciudadanía, o le fue denegada, a causa de esa persecución",
    "descendant": "Descendiente de ese antepasado perseguido",
    "records": "Puede documentar la línea con registros y certificados alemanes"
  },
  "germany/section-5": {
    "born-after-1949": "La reclamación pasa por una persona nacida después del 23 de mayo de 1949",
    "category": "La familia encaja en alguna de las situaciones de la Sección 5",
    "deadline": "Puede presentarla de modo que la declaración llegue a más tardar el 19 de agosto de 2031"
  },
  "greece/descent": {
    "descendant": "Descendiente directo de un ciudadano griego",
    "municipal-roll": "El antepasado aparece en un registro municipal griego",
    "chain-recorded": "Cada generación registrada en los registros civiles griegos, o registrable"
  },
  "ireland/descent-fbr": {
    "parent-born": "Padre o madre nacido en la isla de Irlanda",
    "grandparent-born": "Abuelo o abuela nacido en la isla de Irlanda",
    "great-grandparent-born": "Bisabuelo o bisabuela nacido en la isla de Irlanda",
    "parent-registered-first": "Su padre o su madre estaba en el Registro de Nacimientos en el Extranjero antes de su nacimiento",
    "records": "Puede documentar cada vínculo con registros civiles en formato extenso"
  },
  "italy/descent": {
    "pre-cutoff-filing": "Presentada, reservada o demandada a más tardar el 27 de marzo de 2025",
    "exclusive-parent-grandparent": "El padre o el abuelo tuvo solo la ciudadanía italiana",
    "parent-residence": "El padre italiano vivió en Italia 2 años o más antes de su nacimiento",
    "naturalization-break": "Un antepasado se naturalizó en el extranjero antes de que naciera la siguiente generación"
  },
  "lithuania/reinstatement": {
    "pre-1940-citizen": "El antepasado tuvo la ciudadanía lituana antes del 15 de jun. de 1940",
    "within-three-generations": "Dentro de las tres generaciones posteriores a ese antepasado",
    "archival-proof": "Ciudadanía anterior a 1940 confirmable en archivos lituanos",
    "dual-exception": "El antepasado fue deportado, o se marchó, antes del 11 de mar. de 1990 (excepción de doble ciudadanía)"
  },
  "luxembourg/descent": {
    "parent-luxembourgish": "El progenitor era nacional luxemburgués al nacer usted",
    "grandparent-luxembourgish": "El abuelo (o progenitor adoptivo) era nacional luxemburgués",
    "adult-vetting-signing": "18 años o más; puede firmar en persona en Luxemburgo y aportar certificados de antecedentes penales",
    "great-grandparent-luxembourgish": "El bisabuelo era nacional luxemburgués",
    "intervening-established": "El progenitor o abuelo ha establecido, o podría establecer primero, la nacionalidad luxemburguesa",
    "records": "Puede documentar cada generación y aportar certificados de antecedentes penales"
  },
  "mexico/descent": {
    "parent-national": "El progenitor tiene o tuvo la nacionalidad mexicana",
    "mexican-ancestor": "Abuelo nacido en México u otro antepasado mexicano en línea directa",
    "parent-registered": "El progenitor ya documentó su propia nacionalidad mexicana",
    "records": "Puede presentar prueba certificada de la nacionalidad del progenitor y su propia acta de nacimiento"
  },
  "netherlands/descent": {
    "parent-dutch": "El progenitor tenía la nacionalidad neerlandesa en la fecha de su nacimiento",
    "clock-reset": "Plazo de 13 años reiniciado con un pasaporte neerlandés, tarjeta de identidad o Certificado de Posesión",
    "latent-dutch": "Nacido antes del 1 de ene. de 1985 de madre neerlandesa y padre no neerlandés (neerlandés latente)",
    "former-dutch-loss": "Usted o su progenitor perdió la ciudadanía neerlandesa conforme a la regla de los 10 años o de los 13 años",
    "grandparent-dutch": "El abuelo era ciudadano neerlandés",
    "parent-held-at-birth": "El progenitor tenía la nacionalidad neerlandesa en la fecha de su nacimiento",
    "records": "Puede documentar cada generación y la condición neerlandesa del progenitor al nacer usted"
  },
  "norway/descent": {
    "parent-norwegian": "El progenitor era ciudadano noruego en el momento de su nacimiento",
    "born-after-2006": "Nacido el 1 de septiembre de 2006 o después",
    "pre-2006-transmission": "Nacimiento anterior a 2006: madre noruega, o padre noruego casado con su madre",
    "retention-after-2006": "Conservó la ciudadanía noruega después de los 22 años (mínimos de residencia o bibehold de la UDI)",
    "retention-pre-2006": "Conservó la ciudadanía noruega después de los 22 años (mínimos de residencia o bibehold de la UDI)",
    "former-citizen": "Tuvo personalmente la ciudadanía noruega y la perdió antes de 2020",
    "grandparent-norwegian": "Uno de los abuelos era ciudadano noruego",
    "parent-held-at-birth": "El progenitor tenía la ciudadanía noruega cuando usted nació",
    "records": "Puede documentar la reclamación con registros del registro de población o de pasaportes y certificados"
  },
  "philippines/ra-9225": {
    "natural-born": "Fue ciudadano de nacimiento de Filipinas",
    "lost-by-naturalization": "Perdió la ciudadanía filipina al naturalizarse en otro país",
    "records": "Puede documentar el antiguo estatus de ciudadano de nacimiento y el certificado de naturalización"
  },
  "australia/descent": {
    "parent-citizen-at-birth": "El progenitor era ciudadano australiano en el momento de su nacimiento",
    "parent-by-descent": "El progenitor era ciudadano por descendencia o conforme a las disposiciones sobre adopción",
    "parent-two-years": "El progenitor pasó un total de 2+ años presente en Australia antes de la solicitud",
    "records": "Puede documentar la solicitud con un certificado de nacimiento completo y la prueba de la ciudadanía del progenitor en el momento de su nacimiento"
  },
  "new-zealand/descent": {
    "parent-citizen": "El progenitor era ciudadano neozelandés en el momento de su nacimiento",
    "parent-otherwise-than-descent": "El progenitor era ciudadano por un título distinto de la descendencia (nacido en Nueva Zelanda o por concesión)",
    "stateless-exception": "En caso contrario sería apátrida (excepción de la Sección 7(1)(b))",
    "registration": "Descendencia registrada, o registrable, ante el Department of Internal Affairs (NZ$278)"
  },
  "sri-lanka/descent": {
    "parent-citizen": "Un progenitor era ciudadano de Sri Lanka en el momento de su nacimiento",
    "registered-within-year": "Nacimiento registrado dentro del plazo de un año en virtud de la Sección 5(2)",
    "records": "Puede documentar la solicitud con los certificados de nacimiento, de nacimiento consular y de los progenitores"
  },
  "sri-lanka/section-19": {
    "former-citizen": "Fue anteriormente ciudadano de Sri Lanka",
    "ceased-by-naturalization": "La ciudadanía cesó al adquirir voluntariamente otra ciudadanía",
    "category-a-g": "Encaja en una categoría de doble ciudadanía de la A a la G",
    "records": "Puede reunir el expediente del Formulario ‘S’ con declaración jurada, certificado de ciudadanía extranjera y antecedentes policiales"
  },
  "venezuela/descent": {
    "both-parents-by-birth": "Ambos padres venezolanos por nacimiento",
    "one-parent-by-birth": "Uno de los padres venezolano por nacimiento",
    "residence-or-declaration": "Estableció su residencia en Venezuela o declaró la voluntad de adoptar la nacionalidad",
    "naturalized-parent": "Padre o madre venezolano por naturalización",
    "age-windows": "Cumplió los plazos del Artículo 32(4) (residencia antes de los 18, declaración antes de los 25)",
    "records": "Puede documentar el reclamo para el registro consular de nacimiento"
  },
  "venezuela/article-36": {
    "venezuelan-by-birth": "Era venezolano por nacimiento",
    "express-renunciation": "La perdió por renuncia expresa ante una autoridad venezolana",
    "two-years-domicile": "Domiciliado en Venezuela durante 2 años o más y listo para declarar la voluntad de recuperarla"
  },
  "poland/descent": {
    "ancestor-post-1920": "El ancestro tenía la ciudadanía polaca el 31 de enero de 1920 o después",
    "loss-events": "El ancestro perdió la ciudadanía polaca antes de que naciera la siguiente generación",
    "records": "Puede documentar cada generación con registros civiles y archivísticos"
  },
  "finland/descent": {
    "parent-finnish": "Un progenitor era ciudadano finlandés en el momento de su nacimiento",
    "retention-kept": "Conservó la ciudadanía finlandesa más allá de los 22 años (conexión de la Sección 34 o gestión de conservación)",
    "former-citizen": "Tuvo personalmente la ciudadanía finlandesa en el pasado",
    "grandparent-finnish": "Un abuelo era ciudadano finlandés por nacimiento",
    "residence-permit": "Consideraría el permiso de residencia para descendientes de Migri"
  },
  "france/descent-cnf": {
    "parent-french": "Un progenitor tenía la nacionalidad francesa en el momento de su nacimiento",
    "direct-line": "Antepasado francés en la línea directa",
    "fifty-years": "La familia vivió de forma continua fuera de Francia durante más de 50 años",
    "possession-detat": "Usted o el progenitor transmisor tuvieron documentos franceses o inscripción consular",
    "records": "Puede documentar la cadena con extractos del estado civil francés y registros legalizados"
  },
  "hungary/simplified-naturalisation": {
    "hungarian-ancestor": "El antepasado tuvo la ciudadanía húngara",
    "unbroken-chain": "Puede ser ya ciudadano por nacimiento a través de una cadena ininterrumpida",
    "spoken-hungarian": "Puede conversar en húngaro y escribir una biografía manuscrita en húngaro",
    "records": "Puede documentar cada generación con registros y traducciones al húngaro"
  },
  "portugal/descent": {
    "parent-portuguese": "El progenitor es ciudadano portugués",
    "grandparent-portuguese": "El abuelo es ciudadano portugués de origen",
    "grandparent-kept": "El abuelo nunca perdió la nacionalidad portuguesa",
    "language-ties": "Puede acreditar conocimiento del idioma portugués / vínculos efectivos con Portugal",
    "criminal-record": "Puede aportar certificados de antecedentes penales limpios"
  },
  "romania/article-11": {
    "within-third-degree": "Dentro de los tres grados del antiguo ciudadano rumano",
    "involuntary-loss": "El antepasado perdió la ciudadanía rumana involuntariamente (p. ej., cambios territoriales de 1940)",
    "language-exempt": "Mayor de 65 años, o el propio antiguo ciudadano rumano",
    "b1-language": "Puede acreditar un nivel B1 de rumano o tres años de estudios en rumano",
    "records": "Puede documentar la línea con certificados apostillados y prueba de archivo"
  },
  "slovakia/descent": {
    "within-three-generations": "El antepasado es un progenitor, un abuelo o un bisabuelo",
    "born-in-slovakia": "El antepasado nació dentro de la actual Eslovaquia",
    "czechoslovak-citizen": "El antepasado tuvo realmente la ciudadanía checoslovaca",
    "records": "Puede probarlo con documentos de los archivos eslovacos y registros apostillados de cada generación"
  },
  "spain/descent": {
    "spanish-parent": "Un progenitor es ciudadano español",
    "parent-originally-spanish": "Un progenitor fue originariamente español y nació en España",
    "spanish-grandparent": "Un abuelo fue originariamente español",
    "dml-receipt": "Justificante de la Ley de Memoria Democrática obtenido antes del 22 de oct. de 2025",
    "one-year-residence": "Podría vivir legalmente en España durante un año continuo"
  },
  "ukraine/territorial-origin": {
    "territorial-link": "Familia nacida o residente en territorio ucraniano antes del 24 de ago. de 1991",
    "aggressor-citizenship": "Tiene ciudadanía rusa",
    "records": "Puede documentar el vínculo anterior a 1991 y el linaje con registros archivísticos",
    "exams-travel": "Puede viajar a Ucrania para los tres exámenes estatales"
  },
  "united-kingdom/descent": {
    "parent-otherwise-than-by-descent": "El progenitor era británico por un título distinto de la descendencia",
    "parent-by-descent": "El progenitor era británico por descendencia",
    "under-18-registration": "Menor de 18 años con la prueba de tres años de residencia en el Reino Unido cumplida (Sección 3(2) o 3(5))",
    "records": "Puede documentar la reclamación con registros de nacimiento y pruebas del estatus del progenitor"
  },
  "brazil/marriage": {
    "indefinite-residence": "Ha tenido residencia por plazo indefinido en Brasil durante al menos 1 año (CRNM)",
    "union-standing": "Casado con un ciudadano brasileño, o en una unión estable reconocida con él, sin separación",
    "portuguese": "Puede comunicarse en portugués, o está exento por ser nacional de un país de habla portuguesa",
    "criminal-record": "Puede presentar certificados de antecedentes penales limpios de Brasil y del país de origen"
  },
  "croatia/marriage": {
    "permanent-residence": "Tiene residencia permanente aprobada en Croacia y vive allí",
    "marriage-registered": "Matrimonio registrado en Croacia; ciudadanía croata del cónyuge documentada",
    "legal-standing": "Puede superar los controles de situación legal y de orden constitucional"
  },
  "france/marriage": {
    "married-four-years": "Casado con un ciudadano francés durante 4 años o más",
    "married-five-years": "Casado durante 5 años o más",
    "residence-or-consular": "3 años o más de residencia legal en Francia desde la boda, o el cónyuge en el registro consular en el extranjero",
    "community-of-life": "Comunidad de vida ininterrumpida; el cónyuge conservó la nacionalidad francesa en todo momento",
    "transcription-b2": "Matrimonio transcrito en los registros franceses; nivel B2 de francés acreditado"
  },
  "germany/marriage": {
    "residence-three-years": "Ha vivido legal y habitualmente en Alemania durante al menos 3 años",
    "married-two-years": "Casado o en unión registrada durante al menos 2 años",
    "b1-civic": "Requisitos de nivel B1 de alemán y examen cívico cumplidos",
    "self-support": "Hogar autosuficiente sin prestaciones sociales; sin antecedentes penales"
  },
  "greece/marriage": {
    "resident-greece": "Vive permanente y legalmente en Grecia con un permiso elegible",
    "common-child": "La pareja tiene un hijo en común",
    "residence-three-years": "Ha completado 3 años de residencia legal en Grecia",
    "residence-seven-years": "Ha completado 7 años de residencia legal continua en Grecia",
    "exams-transcription": "Matrimonio transcrito en el Registro Civil Especial; exámenes de griego B1 y educación cívica superables"
  },
  "ireland/marriage": {
    "residence-island": "3 años de residencia computable en la isla de Irlanda en los últimos 5, últimos 12 meses continuos",
    "married-three-years": "Casado o en una unión civil durante 3 años o más, viviendo juntos",
    "intention-character": "Tiene la intención de seguir residiendo en la isla; requisitos de buena conducta cumplidos"
  },
  "italy/marriage": {
    "duration": "Casado 3 años o más en el extranjero o residente 2 años o más en Italia (reducido a la mitad con hijos menores)",
    "marriage-intact": "Matrimonio legalmente intacto, sin separación, hasta el decreto",
    "b1-italian": "Italiano B1 certificado acreditado",
    "transcription-aire": "Matrimonio transcrito en Italia; registro AIRE del cónyuge vigente",
    "criminal-record": "Certificados de antecedentes penales limpios de los países de origen y residencia desde los 14 años"
  },
  "mexico/marriage": {
    "residence-two-years": "2 años continuos de residencia legal en México con una tarjeta de residente del INM",
    "marriage-household": "Matrimonio documentado desde hace 2 años o más; hogar conyugal continuo en México",
    "exams-spanish": "Mayor de edad; dominio del español y exámenes de historia y cultura de la SRE aprobables",
    "records": "Puede presentar tarjetas del INM, acta de nacimiento apostillada y traducida, copias del pasaporte"
  },
  "portugal/marriage": {
    "married-three-years": "Casado o en unión de hecho durante más de 3 años",
    "union-recognised": "Matrimonio transcrito en Portugal, o unión de hecho reconocida por un tribunal portugués",
    "ties": "Puede acreditar vínculos efectivos con la comunidad portuguesa",
    "criminal-record": "Puede aportar certificados de antecedentes penales limpios"
  },
  "spain/marriage": {
    "residence-one-year": "Tiene, o completará, 1 año de residencia legal y continua en España",
    "married-one-year": "Casado durante 1 año o más en el momento de la solicitud, sin separación legal ni de hecho",
    "registry-exams": "Matrimonio inscrito en el Registro Civil español; CCSE y DELE A2 superables",
    "criminal-record": "Puede probar su conducta cívica mediante certificados de antecedentes penales limpios"
  },
  "ecuador/marriage": {
    "two-years": "2+ años desde el matrimonio o la unión de hecho registrada",
    "domicile-ecuador": "Domicilio principal dentro de Ecuador",
    "regular-status": "Tiene una condición de residencia regular válida bajo la LOMH (no categorías de visitante o asilo)",
    "interview-records": "Puede completar la verificación y la entrevista de la Cancilleria con el expediente completo"
  },
  "israel/marriage": {
    "law-of-return": "Reúne por sí mismo los requisitos de la Ley del Retorno",
    "legally-married": "Legalmente casado con un ciudadano israelí",
    "entry-center-of-life": "Puede entrar con autorización anticipada y mantener el centro de vida en Israel (etapa B/1, después 4 años A/5)",
    "presence": "Puede cumplir las normas de presencia (3 de los 4 años A/5 en Israel, últimos 2 continuos)",
    "genuine-marriage-records": "Puede documentar una vida compartida genuina y superar las entrevistas y auditorías de PIBA"
  },
  "jamaica/marriage": {
    "spouse-jamaican": "Casado con un ciudadano jamaicano",
    "police-record": "Puede obtener un certificado de antecedentes policiales emitido en los últimos 6 meses",
    "dossier": "Puede reunir el expediente completo del Formulario R1 por duplicado"
  },
  "serbia/marriage": {
    "married-three-years": "Casado con un ciudadano serbio durante 3 años o más",
    "permanent-settlement": "Tiene un asentamiento permanente aprobado (stalno nastanjenje) en Serbia",
    "statement-records": "Puede presentar la declaración certificada de lealtad con los documentos justificativos"
  },
  "switzerland/marriage": {
    "spouse-eligible": "El cónyuge tenía la ciudadanía suiza en el momento del matrimonio y sigue vivo",
    "lives-in-switzerland": "Vive en Suiza con el cónyuge suizo",
    "union-three-years": "Casado y en unión matrimonial estable durante 3+ años (vía nacional)",
    "residence-five-years": "5 años en total de residencia en Suiza, incl. los últimos 12 meses completos",
    "integration": "Integración probada: idioma B1 oral / A2 escrito, orden público, autosuficiencia",
    "union-six-years": "Casado y en unión matrimonial durante 6+ años (vía en el extranjero)",
    "close-ties": "Puede probar vínculos estrechos con Suiza"
  },
  "albania/descent": {
    "direct-line-within-third-degree": "Antepasado albanés dentro del tercer grado (padre, abuelo, bisabuelo)",
    "ancestor-status-proof": "Los registros oficiales acreditan la ciudadanía o el origen albanés del antepasado",
    "records": "Puede documentar cada eslabón con registros apostillados y traducciones al albanés"
  },
  "antigua-and-barbuda/investment": {
    "inv-ndf": "Puede contribuir US$230,000 al Fondo Nacional de Desarrollo",
    "inv-uwi": "Puede contribuir US$260,000 al Fondo UWI (familia de 6 o más)",
    "inv-real-estate": "Puede comprar US$300,000 en bienes raíces aprobados y conservarlos 5 años",
    "inv-business": "Puede invertir US$1,500,000 en una empresa aprobada (inversor único)",
    "agent-and-diligence": "Adulto con antecedentes limpios, presenta la solicitud por medio de un agente con licencia de la CIU",
    "five-day-presence": "Pasará 5 días en Antigua y Barbuda dentro de los primeros 5 años"
  },
  "argentina/option": {
    "parent-native": "El progenitor era ciudadano argentino nativo (argentino nativo)",
    "records": "Puede acreditar el nacimiento nativo y el DNI del progenitor y la filiación con registros apostillados"
  },
  "armenia/ethnic-descent": {
    "ethnicity-document": "Tiene un registro oficial o un certificado de bautismo de una iglesia incluida en la lista que indica la etnia armenia",
    "portal-filing": "Puede presentar la solicitud a través de mcs-citizenship.am y presentar los originales en persona"
  },
  "bolivia/descent": {
    "parent-bolivian": "El progenitor era ciudadano boliviano",
    "chain-registered": "La condición boliviana del progenitor intermedio se inscribió primero en el SERECI",
    "age-track": "El solicitante tiene 12 años o menos (inscripción consular directa)",
    "records": "Puede documentar con registros de nacimiento apostillados y traducidos al español y la identificación boliviana del progenitor"
  },
  "bosnia/descent": {
    "parent-bih": "El progenitor era ciudadano de BiH en el momento de su nacimiento",
    "both-parents-or-born-in-bih": "Ambos progenitores eran ciudadanos de BiH, o usted nació en BiH",
    "age-23-registration": "Nacimiento en el extranjero con un solo progenitor: registro presentado (o presentable) antes de los 23 años",
    "records": "Puede documentar con extractos del registro municipal y de entidad y registros apostillados"
  },
  "bulgaria/descent": {
    "qualifying-link": "Encaja en un grupo del Artículo 15 (origen búlgaro, progenitor búlgaro o adopción plena)",
    "within-third-degree": "Antepasado búlgaro dentro del tercer grado en la línea directa",
    "records": "Puede acreditar la línea con registros oficiales civiles o de archivo"
  },
  "chile/descent": {
    "qualifying-ascendant": "El padre, la madre o el abuelo se hizo chileno por nacimiento en Chile, carta de naturalización o gracia",
    "chain-registered": "El nacimiento del padre o la madre intermedio inscrito primero en los registros chilenos",
    "records": "Puede documentar con registros chilenos y certificados apostillados generación por generación"
  },
  "colombia/descent": {
    "parent-colombian": "El padre o la madre era ciudadano colombiano",
    "chain-documented": "El padre o la madre intermedio tiene la ciudadanía colombiana documentada (cédula)",
    "records": "Puede completar el registro consular o el domicilio con registros apostillados"
  },
  "costa-rica/descent": {
    "parent-by-birth": "El padre o la madre era costarricense por nacimiento",
    "registered-before-25": "Nacimiento registrado ante el TSE/consulado antes de los 25 años (o todavía menor de 25)",
    "records": "Puede documentar con prueba de la condición del padre o la madre y certificado de nacimiento apostillado"
  },
  "cyprus/descent": {
    "cypriot-parent-or-ancestor": "Nacido de un padre o una madre chipriota o desciende de un antepasado chipriota calificador",
    "ancestor-registry-entry": "La inscripción exacta en el registro civil chipriota del padre, la madre o el antepasado puede confirmarse",
    "records": "Puede documentar con registros chipriotas y certificados apostillados"
  },
  "czechia/section-31": {
    "former-citizen-ancestor": "El padre, la madre o el abuelo tuvo la ciudadanía checa/checoslovaca y la perdió antes del 1 de enero de 2014",
    "disqualifiers": "Se aplica una causa de exclusión de la Sección 31 (Decretos Beneš, tratado de 1946, línea eslovaca, ciudadanía eslovaca)",
    "records": "Puede probar la ciudadanía y su pérdida anterior a 2014 con registros de archivo"
  },
  "denmark/descent": {
    "parent-danish": "El padre o la madre tenía la ciudadanía danesa al nacer usted",
    "pre-2014-father-bar": "Nacido en el extranjero antes del 1 de julio de 2014 de padre danés soltero y madre extranjera",
    "retention-22": "Conservó la ciudadanía danesa después de los 22 años (criterio de la Sección 8 o decisión de conservación)",
    "records": "Puede documentar con extractos del CPR/prueba de ciudadanía y un certificado de nacimiento completo"
  },
  "dominica/investment": {
    "inv-edf": "Puede aportar al EDF (US$200,000 individual / US$250,000 familia de 4)",
    "inv-real-estate": "Puede comprar bienes raíces aprobados de US$200,000 más tasas gubernamentales, mantenimiento de 3 años",
    "agent-and-interview": "Presentación mediante Authorised Agent de la CBIU; los solicitantes de 16+ completan la entrevista"
  },
  "dominican-republic/descent": {
    "parent-dominican": "El padre o la madre era nacional dominicano",
    "chain-documented": "La nacionalidad dominicana del padre o la madre intermedio documentada en los registros de la JCE",
    "records": "Puede completar la declaración consular o la transcripción de la JCE con registros apostillados"
  },
  "el-salvador/investment": {
    "contribution": "Puede hacer la aportación de US$1,000,000 en BTC o USDT",
    "deposit-and-thin-rules": "Puede pagar el depósito de US$999 y aceptar el proceso caso por caso (sin reglamentar)",
    "article-94-loss": "Puede evitar los supuestos de pérdida del Artículo 94 para ciudadanos naturalizados"
  },
  "estonia/descent": {
    "pre-1940-chain": "Línea ininterrumpida desde un ciudadano estonio anterior al 16 de junio de 1940",
    "dual-status": "Tiene también otra nacionalidad",
    "records": "Puede documentar con registros de los Archivos Nacionales y certificados ininterrumpidos"
  },
  "grenada/investment": {
    "inv-ntf": "Puede aportar US$235,000 al Fondo Nacional de Transformación",
    "inv-real-estate": "Puede invertir en bienes inmuebles aprobados (US$270,000 compartidos / US$350,000 exclusivos) más la tasa de US$50,000",
    "agent-and-interview": "Presentación mediante un Agente Local Autorizado de la IMA; entrevistas para solicitantes de 17 años o más"
  },
  "guatemala/descent": {
    "parent-guatemalan": "Un progenitor era ciudadano guatemalteco",
    "chain-inscribed": "El progenitor intermedio se inscribió primero en RENAP",
    "records": "Puede documentar con certificado de nacimiento extendido apostillado y la certificación/DPI de RENAP del progenitor"
  },
  "honduras/descent": {
    "parent-by-birth": "Un progenitor era hondureño por nacimiento (por nacimiento), incluida la condición acreditada conforme al Decreto 13-2001",
    "filing-jurisdiction": "El solicitante tiene menos de 21 años (presentación consular)",
    "records": "Puede documentar con registros apostillados y el certificado de nacimiento hondureño certificado del progenitor"
  },
  "india/oci": {
    "cat-former-citizen": "Antiguo ciudadano indio u origen con fecha de referencia de 1950",
    "cat-descendant": "Hijo/nieto/bisnieto de la clase con fecha de referencia de 1950, o menor que reúne los requisitos",
    "cat-spouse": "Cónyuge extranjero de un ciudadano indio/titular de OCI, matrimonio registrado de 2 años o más",
    "pakistan-bangladesh-exclusion": "Es o ha sido alguna vez ciudadano de Pakistán o Bangladés",
    "records": "Puede documentar la categoría con pasaporte, certificado de entrega, linaje o registros de matrimonio"
  },
  "kosovo/article-6": {
    "parent-kosovar": "El padre era ciudadano de Kosovo (o tenía la residencia permanente por origen) en el momento de su nacimiento",
    "under-18": "Menos de 18 años (o menos de 23 y apátrida en caso contrario)",
    "consents": "Consentimiento escrito de ambos padres (más el consentimiento del hijo entre los 14 y los 18) obtenible"
  },
  "kosovo/article-15": {
    "born-or-descendant": "Nacido en Kosovo o descendiente directo de una persona nacida en Kosovo",
    "lawful-abroad-and-ties": "Residente legal en el extranjero con vínculos familiares/económicos continuos y documentados con Kosovo",
    "records": "Puede documentar el linaje, la residencia legal en el extranjero y los antecedentes penales limpios"
  },
  "kosovo/article-31": {
    "sfrj-1998-resident": "Usted o su antepasado directo tenía la residencia permanente de la RFSY en Kosovo el 1 de enero de 1998",
    "records": "Puede documentar la residencia de 1998 y la línea directa con registros civiles"
  },
  "kyrgyzstan/parental": {
    "parent-kyrgyz": "El padre es ciudadano kirguís",
    "border-state-bar": "Posee la ciudadanía de un estado fronterizo (Kazajistán, Uzbekistán, Tayikistán, China)",
    "adult-one-year-residence": "Adulto conforme al Artículo 14(1): puede completar el período de residencia de un año",
    "records": "Puede probar la ciudadanía kirguisa del padre con registros de nacimiento/identidad"
  },
  "kyrgyzstan/kairylman": {
    "ethnicity-documented": "Los registros del registro civil indican explícitamente la nacionalidad étnica kirguisa",
    "kairylman-certificate": "Puede obtener el certificado kairylman conforme a la Ley N.º 175",
    "border-state-bar": "Posee la ciudadanía de un estado fronterizo (Kazajistán, Uzbekistán, Tayikistán, China)",
    "records": "Puede documentar con registros de etnicidad, pasaporte traducido y certificado kairylman"
  },
  "latvia/exile-descent": {
    "citizen-1940": "El antepasado tenía la ciudadanía letona el 17 de junio de 1940",
    "flight-deportation": "El antepasado huyó, fue deportado o no pudo regresar, 1940-1990",
    "records": "Puede documentarlo con registros de los Archivos Históricos Estatales y actas generacionales legalizadas"
  },
  "malta/descent": {
    "parent-born-in-malta": "El progenitor nació en Malta",
    "two-generation-foundation": "Ascendiente en línea directa nacido en Malta cuyo propio progenitor también nació en Malta",
    "living-parent-registration": "El progenitor intermedio vivo está registrado (o se registrará antes del 1 de ago. de 2028)",
    "records": "Puede documentarlo con extractos del Registro Público y certificados apostillados"
  },
  "moldova/recognition": {
    "adult": "El solicitante tiene 18 años o más",
    "ground-modern": "Progenitor, abuelo o bisabuelo nacido en la República de Moldavia",
    "ground-historical": "Línea de nacimiento/domicilio anterior al 28 de junio de 1940 en Besarabia, Bucovina del Norte, Hertsa o la RASS de Moldavia",
    "ground-deportee": "Deportado o refugiado desde territorio moldavo desde el 28 de junio de 1940 (o descendiente)",
    "language-constitution": "Puede aprobar las evaluaciones de idioma rumano y de la Constitución",
    "in-person": "Puede presentar en persona en la ASP o en un consulado moldavo (sin poder notarial)",
    "records": "Puede documentarlo con registros civiles ininterrumpidos y certificados de antecedentes penales"
  },
  "montenegro/descent": {
    "parent-montenegrin": "El progenitor era ciudadano montenegrino",
    "emigrant-ancestor": "Antepasado emigrante montenegrino dentro de los grados de parentesco de la Ley",
    "dual-position": "Tiene otra ciudadanía que tiene la intención de conservar",
    "records": "Puede documentarlo con extractos del registro montenegrino y certificados apostillados"
  },
  "morocco/descent": {
    "parent-moroccan": "El progenitor era nacional marroquí",
    "chain-documented": "Nacionalidad marroquí del progenitor intermedio documentada en registros civiles",
    "pre-2007-maternal": "Solicitud a través de una madre marroquí y nacimiento antes del 2 de abril de 2007",
    "records": "Puede documentarlo con certificados en copia íntegra, la CNIE del progenitor y prueba de filiación"
  },
  "nicaragua/descent": {
    "parent-nicaraguan": "El progenitor era nacional nicaragüense",
    "other-citizenship": "Posee también la ciudadanía estadounidense u otra ciudadanía extranjera",
    "legal-counsel": "Ha obtenido asesoría legal especializada sobre la Ley No. 1268 antes de presentar el trámite"
  },
  "north-macedonia/descent": {
    "parent-citizen": "El progenitor era ciudadano macedonio en el momento de su nacimiento",
    "emigrant-child": "Emigrante de Macedonia del Norte, o hijo del emigrante (primer grado)",
    "records": "Puede documentarlo con extractos del registro y certificados apostillados"
  },
  "panama/residency": {
    "track-qualified-investor": "Puede realizar una asignación de Inversionista Calificado y mantenerla 5 años",
    "track-friendly-nations": "Nacional de Países Amigos con vínculos de propiedad, depósito o empleo de US$200,000",
    "track-pensionado": "Jubilado con una pensión vitalicia garantizada de US$1,000 o más al mes",
    "track-reforestation": "Puede invertir B/.100,000 (provisional) o B/.350,000 (residencia permanente inmediata) en silvicultura certificada",
    "qi-property-tier": "Los bienes raíces del Inversionista Calificado cumplen el nivel correcto (US$300,000 nuevos / US$500,000 reventa)",
    "records": "Puede documentarlo con certificados policiales y médicos y pruebas específicas de cada vía"
  },
  "paraguay/descent-option": {
    "parent-paraguayan": "El progenitor era ciudadano paraguayo",
    "permanent-residence": "Ha establecido la residencia permanente (radicación permanente) en Paraguay",
    "judicial-declaration": "Adulto capaz de declarar ante un tribunal paraguayo (o de ratificar a los 18 años)",
    "records": "Puede documentarlo con el certificado de nacimiento apostillado y traducido por traductor registrado en la CSJ y los registros del progenitor"
  },
  "peru/descent": {
    "parent-by-birth": "El progenitor era peruano de nacimiento",
    "third-generation": "Linaje dentro de la tercera generación a partir de un ciudadano nacido en Perú",
    "records": "Puede completar la inscripción consular o ante RENIEC con registros apostillados y el DNI del progenitor"
  },
  "slovenia/origin": {
    "parent-slovenian": "Un progenitor era ciudadano esloveno en el momento de su nacimiento",
    "automatic-origin": "Ambos progenitores eslovenos, o usted nació en Eslovenia",
    "declaration-window": "Registrado antes de los 18 años, o puede declarar entre los 18 y los 36 años",
    "records": "Puede documentarlo con extractos del registro civil y un certificado de nacimiento legalizado"
  },
  "slovenia/article-12": {
    "within-fourth-generation": "Descendiente directo de un emigrante esloveno dentro de la cuarta generación",
    "one-year-residence": "Puede completar un año de residencia continua en Eslovenia con estatus regulado",
    "article-10-standards": "Puede cumplir los requisitos básicos de esloveno, subsistencia y antecedentes limpios",
    "records": "Puede documentar la cadena completa de linaje y el año de residencia"
  },
  "slovenia/article-13": {
    "within-second-generation": "Emigrante, descendiente dentro de la segunda generación o miembro de la minoría autóctona",
    "five-years-active-ties": "Puede documentar 5 años de participación activa en organizaciones eslovenas en el extranjero",
    "records": "Puede documentar el linaje junto con registros de 5 años de actividad organizativa"
  },
  "south-africa/descent": {
    "parent-citizen-at-birth": "Un progenitor tenía la ciudadanía sudafricana en el momento de su nacimiento (incl. ZACC 8, considerado que nunca la perdió)",
    "parent-loss-not-reversed": "Un progenitor perdió la ciudadanía por renuncia de la Sección 7, privación de la Sección 8 o antes del 6 de oct. de 1995",
    "registration-records": "Puede completar el registro DHA-24/BI-24 y BI-529 con la prueba del estatus"
  },
  "south-korea/restoration": {
    "personally-held": "Tuvo personalmente la nacionalidad coreana en el pasado y la perdió",
    "age-65-dual-exception": "65 años o más, restablece con intención de residencia permanente, puede firmar el Juramento de No Ejercicio",
    "restoration-steps": "Puede completar los pasos de Declaración de Pérdida, residencia en el país y aprobación del Ministerio de Justicia",
    "records": "Puede documentarlo con extractos del registro familiar, declaración de pérdida y certificados apostillados"
  },
  "st-kitts-and-nevis/descent": {
    "born-1983": "Nacido en el extranjero el 19 de septiembre de 1983 o después",
    "adult": "18 años o más",
    "parent-qualifies": "El progenitor es ciudadano en virtud de las ss. 90/91 de la Constitución o de un registro de la s. 3(2)",
    "grandparent-qualifies": "El abuelo llegó a ser ciudadano en la Independencia en virtud de la s. 90(a) o (b)",
    "records": "Puede reunir el expediente de linaje (certificados de nacimiento, documentos de cambio de nombre, pasaporte, fotografías, certificados de antecedentes penales)"
  },
  "st-kitts-and-nevis/investment": {
    "inv-sisc": "Puede aportar US$250,000 a la Contribución para un Estado Insular Sostenible",
    "inv-pbo": "Puede aportar US$250,000 a un Proyecto de Beneficio Público",
    "inv-real-estate": "Puede comprar bienes raíces aprobados (US$325,000 condominio/promotor o US$600,000 vivienda), tenencia de 7 años",
    "agent-interview-biometrics": "Presentación a través de un Agente Autorizado de la CIU; entrevistas (16+) y datos biométricos completados"
  },
  "sweden/descent": {
    "parent-swedish": "El progenitor tenía la ciudadanía sueca en el momento de su nacimiento",
    "pre-2015-father-bar": "Nacido en el extranjero antes del 1 de abr. de 2015 de padre sueco no casado y madre extranjera",
    "retention-22": "Conservó la ciudadanía sueca después de los 22 (residencia, afinidad, años nórdicos o solicitud de conservación)",
    "records": "Puede documentar con prueba del Registro de Población/pasaporte y un certificado de nacimiento completo"
  },
  "trinidad-and-tobago/descent": {
    "parent-or-grandparent-citizen": "El progenitor o el abuelo tenía la ciudadanía de T&T en la fecha de su nacimiento",
    "born-after-1976": "Nacido fuera de Trinidad y Tobago el 1 de ago. de 1976 o después",
    "records": "Puede documentar la línea ininterrumpida y la situación del antepasado en el momento de su nacimiento"
  },
  "tunisia/descent": {
    "parent-tunisian": "El progenitor era nacional tunecino",
    "chain-documented": "Ciudadanía tunecina del progenitor intermedio documentada y transcrita",
    "records": "Puede completar la transcripción consular con el certificado de nacimiento completo y la CIN/pasaporte del progenitor"
  },
  "turkey/descent": {
    "parent-turkish": "El progenitor era ciudadano turco en el momento de su nacimiento",
    "paternity-established": "Reclamación paterna fuera del matrimonio: paternidad legal (soy bağı) establecida",
    "records": "Puede documentar con certificado de nacimiento apostillado y traducido al turco y la Kimlik/nüfus kaydı del progenitor"
  },
  "turkey/investment": {
    "inv-real-estate": "Puede invertir US$400,000 en bienes raíces elegibles (anotación de no venta de 3 años)",
    "inv-500k": "Puede invertir US$500,000 en capital, depósito, bonos, participaciones en fondos o pensión BES",
    "inv-jobs": "Puede crear al menos 50 empleos en Turquía",
    "property-type": "La propiedad es kat mülkiyeti / kat irtifakı / urbanizable con edificio (no terreno sin edificar ni agrícola)",
    "conformity-and-discretion": "Puede obtener el Certificado de Conformidad y el permiso de residencia de inversor"
  },
  "uae/golden-visa": {
    "gv-real-estate": "Posee una propiedad en los EAU valorada en 2 millones de AED o más",
    "gv-other-categories": "Encaja en otra categoría de la Visa Dorada (inversor, fundador, talento, profesional cualificado)",
    "maintain-basis": "Puede mantener la base de propiedad, empresa o empleo que cumple los requisitos",
    "records": "Puede documentar con escrituras, registros compulsados, certificado médico y registro en el Emirates ID"
  },
  "uruguay/descent": {
    "parent-or-grandparent-natural-born": "El progenitor o el abuelo era uruguayo de nacimiento",
    "inscription": "Nacimiento extranjero inscrito en el Registro Civil (Libro de Extranjeros)",
    "records": "Puede documentar con el certificado de nacimiento uruguayo del antepasado y registros apostillados"
  },
  "vietnam/facilitated": {
    "parent-or-grandparent-citizen": "Progenitor o abuelo biológico es o fue ciudadano vietnamita",
    "dual-retention": "El otro Estado permite la doble nacionalidad (para conservar un pasaporte extranjero)",
    "records": "Puede documentar la ciudadanía vietnamita del padre, la madre o el abuelo y presentar el expediente"
  },
  "vietnam/birth-registration": {
    "one-vietnamese-parent": "Niño nacido en el extranjero de un progenitor vietnamita y un progenitor extranjero",
    "parental-agreement": "Ambos padres acordaron formalmente elegir la ciudadanía vietnamita en el registro de nacimiento"
  }
};

  function answerLabel(a) {
    return a === 'yes' ? 'Sí' : a === 'no' ? 'No' : 'No estoy seguro';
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
            val === 'yes' ? ' Sí' : val === 'no' ? ' No' : ' No estoy seguro'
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
        ? 'Según la guía, esta ruta parece abierta en su caso'
        : result.state === 'closed'
          ? 'Con estos datos, esta ruta parece cerrada'
          : 'Depende de datos que un despacho debe comprobar';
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
      guideLink.textContent = 'Lea la guía completa de ' + country.name;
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
      cta.textContent = 'Pregunte por ' + country.name + ': envíe una consulta';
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
