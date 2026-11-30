import type { InternationalGuide } from "../../international-content";

// Spanish twins of internationalGuides (same order, slugs and structure).
// Parity audit 2026-11-30: docs/audits/locale-parity-es.md.
export const esGuides: InternationalGuide[] = [
  {
    slug: "website-project-brief",
    title: "Prepara el brief de tu proyecto web",
    description:
      "Plantilla práctica de brief web para fundadores y equipos pequeños: oferta, público, conversión, pruebas, contenidos, límites y lanzamiento antes de pedir presupuesto.",
    eyebrow: "Guía para planificar una web",
    h1: "Cómo preparar el brief de un proyecto web antes de contratar a un desarrollador",
    lead: "Un buen brief no impone una maqueta. Da al desarrollador suficiente contexto de producto para recomendar la estructura de página adecuada, detectar la información que falta y presupuestar un resultado definido.",
    summary:
      "Usa esta plantilla para convertir un encargo web abierto en un brief listo para decidir, sin diseñar la solución por adelantado.",
    sections: [
      {
        title: "Empieza por la decisión de negocio",
        body: "La página existe para ayudar a un visitante concreto a tomar una siguiente decisión concreta. Define esa decisión antes de enumerar secciones, animaciones o preferencias técnicas.",
        items: [
          {
            title: "Elige un único público",
            body: "Describe al comprador o usuario en términos operativos: su situación, su urgencia y lo que ya entiende.",
          },
          {
            title: "Elige una única acción principal",
            body: "Escoge la acción que la web debe facilitar: hacer una consulta, reservar, presentar una solicitud, comprar, apuntarse a una lista de espera o entender una oferta compleja.",
          },
          {
            title: "Define la decisión de lanzamiento",
            body: "Indica qué tiene que demostrar la primera versión; por ejemplo, si la oferta se entiende lo bastante bien como para generar consultas cualificadas.",
          },
        ],
      },
      {
        title: "Separa la información de partida de las decisiones de diseño",
        body: "Aporta las pruebas y las limitaciones que solo tú conoces. Deja abiertas la arquitectura de la información, la elección de componentes y el comportamiento adaptable para que las resuelva el equipo que hace el trabajo.",
        items: [
          {
            title: "Lo que aportas tú",
            body: "Los detalles de la oferta, el conocimiento del público, las pruebas, los requisitos legales, los recursos de marca, los accesos, los plazos y la persona que aprueba el trabajo.",
          },
          {
            title: "Decisiones que se toman juntos",
            body: "Número de páginas, orden de los contenidos, modelo de interacción, necesidades de CMS, eventos de analítica, stack técnico y el alcance de lanzamiento más pequeño que resulte creíble.",
          },
          {
            title: "Incógnitas que hay que sacar a la luz",
            body: "Marca los supuestos de forma explícita. Una incógnita es más segura en el brief que escondida dentro de un presupuesto como una expectativa sin comprobar.",
          },
        ],
      },
    ],
    worksheetTitle: "Plantilla del brief web",
    worksheetIntro:
      "Escribe una o dos frases concretas en cada fila. Si no sabes qué poner en una fila, márcala como pregunta abierta en lugar de rellenarla con una suposición.",
    worksheet: [
      {
        label: "Oferta",
        prompt: "¿Qué se ofrece, a quién y por qué lo elegiría ahora?",
      },
      {
        label: "Visitante principal",
        prompt:
          "¿Qué situación trae a esta persona a la web y qué necesita entender primero?",
      },
      {
        label: "Acción principal",
        prompt:
          "¿Qué acción, una sola, debería resultar más fácil después de leer la página?",
      },
      {
        label: "Pruebas",
        prompt:
          "¿Qué ejemplos públicos, resultados, credenciales, detalles del proceso o pruebas del producto pueden respaldar lo que se afirma?",
      },
      {
        label: "Contenidos de partida",
        prompt:
          "¿Qué textos, imágenes, recursos de marca, textos legales e información de producto existen ya?",
      },
      {
        label: "Limitaciones",
        prompt:
          "Anota el plazo real, los idiomas, las integraciones, el proceso de aprobación, las necesidades de accesibilidad y el rango de presupuesto.",
      },
      {
        label: "Test de lanzamiento",
        prompt:
          "¿Qué resultado observable te dirá que la primera versión es lo bastante útil como para mantenerla o ampliarla?",
      },
    ],
    decisionTitle: "Elige la forma más probable de la web",
    decisions: [
      {
        signal: "Un público, una oferta y una acción principal",
        action:
          "Empieza por comprobar si una landing page enfocada basta para sostener la decisión.",
      },
      {
        signal:
          "Varios servicios distintos o recorridos para públicos distintos",
        action:
          "Planifica una web compacta de varias páginas, con una página clara para cada intención de búsqueda y de compra.",
      },
      {
        signal: "El contenido cambia a menudo y en muchas entradas",
        action:
          "Trata el CMS y el modelo de contenidos como parte del alcance, no como un detalle de implementación de última hora.",
      },
    ],
    relatedService: {
      href: "/services/websites",
      label: "Conoce el servicio de desarrollo web",
    },
  },
  {
    slug: "automation-priority-scorecard",
    title: "Puntúa una oportunidad de automatización",
    description:
      "Tabla de puntuación práctica para elegir qué proceso repetitivo de tu negocio automatizar primero: preparación, riesgo, excepciones, datos y aprobación humana.",
    eyebrow: "Guía para decidir qué automatizar",
    h1: "¿Qué proceso de tu negocio deberías automatizar primero?",
    lead: "La mejor primera automatización no suele ser la tarea que más molesta. Es un proceso repetible con un disparador claro, entradas utilizables, resultados observables y modos de fallo que se pueden controlar.",
    summary:
      "Puntúa un proceso real antes de elegir herramientas. La tabla pone a la vista el valor, la preparación y el riesgo operativo en una misma decisión.",
    sections: [
      {
        title: "Cómo usar la tabla de puntuación",
        body: "Elige un proceso con un inicio y un final definidos. Puntúa cada dimensión de 0 a 2 con casos representativos y después analiza el patrón, en lugar de tomar el total como una aprobación automática.",
        items: [
          {
            title: "0 — no está listo",
            body: "El proceso no está claro, es poco frecuente, es muy variable o depende de entradas con las que no se puede contar de forma fiable.",
          },
          {
            title: "1 — listo en parte",
            body: "El camino habitual se ve, pero las reglas, los accesos, los datos de muestra o la gestión de excepciones aún requieren análisis.",
          },
          {
            title: "2 — buen candidato",
            body: "El disparador, las entradas, las reglas, el resultado, el responsable y los puntos de revisión se pueden describir y probar con ejemplos reales.",
          },
        ],
      },
      {
        title: "El valor y la seguridad se evalúan juntos",
        body: "Un volumen alto, por sí solo, no hace segura una automatización. Una primera versión útil mantiene visibles las decisiones de riesgo, registra lo que ha pasado y da a una persona una forma clara de revisar o recuperar los casos fallidos.",
        items: [
          {
            title: "Automatiza el movimiento antes que el criterio",
            body: "Recopilar, validar, asignar, redactar borradores y preparar informes suele ser más fácil de controlar que una decisión irreversible.",
          },
          {
            title: "Diseña el camino de las excepciones",
            body: "Define qué pasa cuando faltan datos, falla una integración, la confianza es baja o un caso no encaja en las reglas normales.",
          },
          {
            title: "Mantén a una persona responsable",
            body: "Indica quién revisa las alertas, aprueba los resultados delicados y decide cuándo un cambio en el proceso obliga a actualizar la automatización.",
          },
        ],
      },
    ],
    worksheetTitle: "Tabla de prioridades de automatización",
    worksheetIntro:
      "Puntúa cada dimensión con 0, 1 o 2. Añade una nota con las pruebas que justifican la puntuación; al definir el alcance del flujo, la nota es más útil que el número.",
    worksheet: [
      {
        label: "Frecuencia y volumen",
        prompt:
          "¿Con qué frecuencia se ejecuta el mismo flujo y cuánto trabajo repetido genera?",
      },
      {
        label: "Disparador y resultado",
        prompt:
          "¿Puedes nombrar el evento que inicia el proceso y el resultado observable que lo termina?",
      },
      {
        label: "Claridad de las reglas",
        prompt:
          "¿Se pueden escribir las decisiones normales como reglas explícitas en lugar de dejarlas al criterio de cada persona?",
      },
      {
        label: "Calidad de las entradas",
        prompt:
          "¿Están siempre disponibles los campos, documentos, permisos y ejemplos representativos necesarios?",
      },
      {
        label: "Tasa de excepciones",
        prompt:
          "¿Cuántos casos se salen del camino normal y se pueden detectar y derivar a una persona?",
      },
      {
        label: "Reversibilidad de los errores",
        prompt:
          "¿Se puede detener, revisar, corregir y volver a ejecutar un resultado erróneo antes de que cause un daño importante?",
      },
      {
        label: "Responsabilidad",
        prompt:
          "¿Hay una persona responsable del proceso, sus reglas, sus alertas y los cambios tras el lanzamiento?",
      },
    ],
    decisionTitle: "Interpreta el resultado",
    decisions: [
      {
        signal: "Sobre todo 2, con errores reversibles y un responsable claro",
        action:
          "Un prototipo con casos representativos es un siguiente paso sensato.",
      },
      {
        signal:
          "Mucho valor, pero reglas poco claras o datos de muestra pobres",
        action:
          "Acota primero una fase de análisis: mapea el proceso y reúne los casos límite antes de elegir la implementación.",
      },
      {
        signal:
          "Un error sale caro y no hay un punto fiable de aprobación o recuperación",
        action:
          "No automatices todavía la decisión final; automatiza la preparación y mantén un punto de control humano.",
      },
      {
        signal: "Baja frecuencia y muchas excepciones únicas",
        action:
          "Mejora el flujo manual o las plantillas antes de invertir en una automatización a medida.",
      },
    ],
    relatedService: {
      href: "/services/workflow-automation",
      label: "Conoce el servicio de automatización de procesos",
    },
  },
  {
    slug: "mvp-scope-one-user-journey",
    title: "Define tu MVP en torno a un único recorrido",
    description:
      "Plantilla práctica para fundadores que acotan un MVP: un recorrido principal, criterios de aceptación, límites, dependencias operativas y datos para la próxima versión.",
    eyebrow: "Guía para definir el alcance de un MVP",
    h1: "Cómo definir el alcance de un MVP en torno a un recorrido de usuario completo",
    lead: "Un MVP creíble es un camino completo a través de un problema importante, no una muestra superficial de todas las funciones futuras. El usuario debe poder llegar a un resultado con sentido sin que el producto finja estar terminado en todas partes.",
    summary:
      "Usa esta plantilla para definir la versión de producción más pequeña que complete un recorrido valioso y aporte datos para la siguiente decisión de producto.",
    sections: [
      {
        title: "Escribe el recorrido antes de la lista de funciones",
        body: "Describe en una frase el usuario, la situación de partida, la acción y el resultado conseguido. Una función entra en la versión solo cuando el recorrido no puede funcionar sin ella.",
        items: [
          {
            title: "Condición de partida",
            body: "Indica qué es cierto cuando el usuario empieza: su rol, su necesidad, sus accesos y la información que aporta.",
          },
          {
            title: "Camino crítico",
            body: "Enumera solo las decisiones y las respuestas del sistema necesarias para pasar de ese punto de partida al resultado previsto.",
          },
          {
            title: "Resultado conseguido",
            body: "Define qué puede hacer, ver, recibir o entregar ahora el usuario que no era posible antes del recorrido.",
          },
        ],
      },
      {
        title: "Protege los límites de la primera versión",
        body: "Cada capacidad que se pida debe clasificarse como necesaria para el recorrido, necesaria para operar con seguridad o aplazada. Así la versión se mantiene pequeña sin esconder el trabajo operativo.",
        items: [
          {
            title: "Necesaria para aportar valor",
            body: "Sin esta capacidad, el recorrido no puede producir su resultado.",
          },
          {
            title: "Necesaria para operar",
            body: "El producto la necesita para poder darle soporte o ser seguro: control de acceso, validación, registros, copias de seguridad, moderación o una vía de administración.",
          },
          {
            title: "Aplazada según los datos",
            body: "La capacidad puede importar más adelante, pero la primera versión puede poner a prueba la hipótesis central sin ella.",
          },
        ],
      },
    ],
    worksheetTitle: "Plantilla de MVP de un solo recorrido",
    worksheetIntro:
      "Completa las filas en orden. Si no puedes nombrar qué demostrará el éxito, vuelve al planteamiento del problema antes de presupuestar el desarrollo.",
    worksheet: [
      {
        label: "Usuario principal",
        prompt:
          "¿Quién vive el problema y tiene permiso para completar el recorrido?",
      },
      {
        label: "Momento del problema",
        prompt:
          "¿Qué evento o situación hace que el usuario empiece este recorrido ahora?",
      },
      {
        label: "Enunciado del recorrido",
        prompt:
          "Como este usuario, puedo pasar de la situación de partida a un resultado útil y concreto en un flujo coherente.",
      },
      {
        label: "Criterios de aceptación",
        prompt:
          "¿Qué comportamientos observables demuestran que funcionan el camino normal y sus estados de error importantes?",
      },
      {
        label: "Operativa interna",
        prompt:
          "¿Quién se ocupa, detrás de la interfaz, del soporte, las aprobaciones, los procesos fallidos, el contenido, los reembolsos o las correcciones de datos?",
      },
      {
        label: "Límites de la versión",
        prompt:
          "¿Qué roles, plataformas, integraciones y recorridos secundarios quedan explícitamente fuera de la primera versión?",
      },
      {
        label: "Datos para decidir",
        prompt:
          "¿Qué datos de uso, finalización, consultas, retención u operación decidirán la siguiente iteración?",
      },
    ],
    decisionTitle: "Pon a prueba el alcance",
    decisions: [
      {
        signal:
          "La versión incluye varios usuarios principales sin relación entre sí",
        action:
          "Elige primero el usuario cuyo resultado conseguido pone a prueba la hipótesis más importante.",
      },
      {
        signal:
          "Una función no cambia el recorrido principal ni la operación segura",
        action:
          "Pásala a una lista de versiones posteriores, junto con los datos que justificarían recuperarla.",
      },
      {
        signal:
          "El caso ideal solo funciona gracias a una intervención manual oculta",
        action:
          "Documenta esa operación de forma explícita y decide si es un proceso aceptable para la primera versión.",
      },
      {
        signal: "El éxito se describe solo como lanzar el producto",
        action:
          "Define qué datos de usuario o de negocio debe producir la versión.",
      },
    ],
    relatedService: {
      href: "/services/mvp-development",
      label: "Conoce el servicio de desarrollo de MVP",
    },
  },
];
