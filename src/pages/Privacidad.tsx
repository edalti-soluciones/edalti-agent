import LegalPage, { LegalSection } from "@/components/site/LegalPage";

const sections: LegalSection[] = [
  {
    title: "1. Responsable del tratamiento y roles",
    blocks: [
      "Edalti Solutions, con correo de contacto **info@edalti.com** y domicilio en Cali, Colombia, es responsable del tratamiento de los datos personales que recopila directamente a través de este sitio web (por ejemplo, datos de contacto de visitantes y prospectos).",
      "Es importante distinguir dos roles según el tipo de dato:",
      {
        list: [
          "**Datos recopilados por Edalti directamente** (visitantes del sitio, prospectos que agendan una demo, clientes que contratan el servicio): Edalti actúa como **Responsable** del tratamiento.",
          "**Datos de los usuarios finales de nuestros clientes** (por ejemplo, pacientes que interactúan por WhatsApp con un negocio que usa nuestra plataforma): nuestros clientes son los **Responsables** de esos datos, y **Edalti actúa como Encargado**, tratándolos por cuenta y bajo las instrucciones de dichos clientes, únicamente para prestar el servicio contratado.",
        ],
      },
    ],
  },
  {
    title: "2. Información que recopilamos",
    blocks: [
      "Podemos recopilar los siguientes tipos de información:",
      {
        list: [
          "**Datos de contacto:** nombre, número de teléfono y dirección de correo electrónico cuando te comunicas con nosotros o contratas nuestros servicios.",
          "**Datos de uso del servicio:** mensajes e interacciones procesadas a través de nuestro agente de IA (Sofi) con el fin de prestar el servicio contratado.",
          "**Datos técnicos:** información del dispositivo y del navegador recopilada automáticamente al visitar este sitio (dirección IP, tipo de navegador, páginas visitadas).",
        ],
      },
    ],
  },
  {
    title: "3. Datos sensibles y datos de salud",
    blocks: [
      "Algunos de nuestros clientes son negocios del sector salud (consultorios, clínicas y centros de estética). En el marco de la prestación del servicio de agendamiento, la plataforma puede procesar **datos personales sensibles**, incluidos datos relacionados con la salud, cuando los usuarios finales de nuestros clientes los suministran a través de la conversación (por ejemplo, al agendar una cita).",
      "Respecto de estos datos:",
      {
        list: [
          "Edalti los trata **exclusivamente como Encargado**, por cuenta del cliente Responsable, y solo para ejecutar la función de agendamiento y gestión de citas.",
          "El cliente (Responsable) es quien debe **obtener la autorización previa, expresa e informada** del titular para el tratamiento de datos sensibles, conforme a la Ley 1581.",
          "Edalti aplica medidas de seguridad reforzadas para este tipo de datos y no los utiliza para finalidades distintas a las contratadas.",
        ],
      },
    ],
  },
  {
    title: "4. Finalidades del tratamiento",
    blocks: [
      "Utilizamos la información para:",
      {
        list: [
          "Prestar y mejorar nuestros servicios de automatización.",
          "Responder consultas y solicitudes de soporte.",
          "Enviar comunicaciones comerciales cuando hayas dado tu consentimiento.",
          "Cumplir con obligaciones legales aplicables.",
        ],
      },
    ],
  },
  {
    title: "5. Base legal y autorización",
    blocks: [
      "El tratamiento de tus datos se basa en: (i) la ejecución del contrato de servicios; (ii) tu **autorización** cuando sea requerida; y (iii) el cumplimiento de obligaciones legales.",
      "La autorización del titular se solicita al momento de la recolección de los datos y se conserva como evidencia del consentimiento otorgado. Para los datos de usuarios finales tratados por cuenta de nuestros clientes, la obtención y conservación de la autorización corresponde al cliente Responsable.",
    ],
  },
  {
    title: "6. Compartición de datos",
    blocks: [
      "No vendemos ni compartimos tus datos personales con terceros, salvo cuando sea necesario para prestar el servicio (por ejemplo, proveedores de infraestructura tecnológica) o cuando lo exija la ley. Cualquier proveedor con acceso a datos está obligado contractualmente a protegerlos y a tratarlos únicamente conforme a nuestras instrucciones.",
    ],
  },
  {
    title: "7. Integración con WhatsApp (Meta)",
    blocks: [
      "Nuestra plataforma utiliza la API oficial de WhatsApp Business proporcionada por Meta Platforms, Inc. para permitir la comunicación entre empresas y sus clientes.",
      "Procesamos mensajes de WhatsApp en nombre de nuestros clientes, quienes son responsables del contenido de las comunicaciones y de obtener el consentimiento necesario de sus usuarios finales.",
    ],
  },
  {
    title: "8. Retención de datos",
    blocks: [
      "Conservamos los datos durante el tiempo necesario para cumplir las finalidades descritas en esta política o según lo exijan las obligaciones legales vigentes, y los eliminamos de forma segura una vez que ya no son necesarios.",
    ],
  },
  {
    title: "9. Tus derechos como titular (habeas data)",
    blocks: [
      "De acuerdo con la Ley 1581 de 2012, como titular tienes derecho a:",
      {
        list: [
          "Conocer, actualizar y rectificar tus datos personales.",
          "Solicitar prueba de la autorización otorgada.",
          "Ser informado sobre el uso que se ha dado a tus datos.",
          "Presentar quejas ante la Superintendencia de Industria y Comercio por infracciones a la ley.",
          "Revocar la autorización y/o solicitar la supresión de tus datos cuando proceda.",
          "Acceder de forma gratuita a tus datos personales.",
        ],
      },
      "**Cómo ejercer tus derechos y plazos de respuesta:**",
      "Puedes ejercer estos derechos escribiendo a **info@edalti.com**.",
      {
        list: [
          "**Consultas:** serán atendidas en un término máximo de **diez (10) días hábiles** contados desde su recibo. Cuando no sea posible atenderlas en ese plazo, te informaremos los motivos y la fecha en que se atenderá, la cual no superará **cinco (5) días hábiles** siguientes al vencimiento del primer término.",
          "**Reclamos:** serán atendidos en un término máximo de **quince (15) días hábiles** contados desde el día siguiente a su recibo. Cuando no sea posible atenderlos en ese plazo, te informaremos los motivos y la fecha en que se atenderá, la cual no superará **ocho (8) días hábiles** siguientes al vencimiento del primer término.",
        ],
      },
      "Cuando actuemos como Encargado (datos de usuarios finales de nuestros clientes), canalizaremos la solicitud hacia el cliente Responsable o la atenderemos siguiendo sus instrucciones.",
    ],
  },
  {
    title: "10. Seguridad",
    blocks: [
      "Adoptamos medidas técnicas y organizativas razonables para proteger los datos frente a accesos no autorizados, pérdida o divulgación. Sin embargo, ninguna transmisión por Internet es completamente segura, por lo que no podemos garantizar la seguridad absoluta.",
    ],
  },
  {
    title: "11. Cookies",
    blocks: [
      "Este sitio utiliza las siguientes categorías de cookies y tecnologías similares:",
      {
        list: [
          "**Técnicas (necesarias):** permiten que el sitio funcione y recuerdan tu elección sobre cookies (se guarda en el almacenamiento local de tu navegador). No requieren consentimiento.",
          "**Funcionales del chat de soporte (Chatwoot, servicio alojado por Edalti en chat.edalti.com):** guardan un identificador de tu conversación para que no se pierda al navegar entre páginas. Solo sirven para prestarte la atención que solicitas por el chat.",
          "**Analíticas (Google Analytics 4, de Google LLC):** cookies como _ga y _ga_*, con una duración de hasta 2 años, que nos ayudan a entender cómo se usa el sitio (páginas visitadas, clics en botones). **Solo se instalan si las aceptas** en el aviso de cookies. Google puede tratar esta información fuera de Colombia, de acuerdo con su propia política de privacidad.",
        ],
      },
      "No utilizamos cookies publicitarias ni de seguimiento con fines de publicidad.",
      "La primera vez que visitas el sitio te mostramos un aviso para que aceptes o rechaces las cookies analíticas. Si las rechazas, el sitio funciona igual. Puedes cambiar tu elección en cualquier momento desde el enlace **Configurar cookies** del pie de página, y también puedes borrar o bloquear las cookies desde la configuración de tu navegador.",
    ],
  },
  {
    title: "12. Cambios en esta política",
    blocks: [
      "Podemos actualizar esta política ocasionalmente. Publicaremos la versión revisada en esta página con la fecha de última actualización. Te recomendamos revisarla periódicamente.",
    ],
  },
  {
    title: "13. Contacto",
    blocks: [
      "Si tienes preguntas sobre esta política o el tratamiento de tus datos, contáctanos:",
      {
        list: ["**Email:** info@edalti.com", "**Ubicación:** Cali, Colombia"],
      },
    ],
  },
];

const Privacidad = () => (
  <LegalPage title="Política de Privacidad" lastUpdated="diciembre de 2026" sections={sections} />
);

export default Privacidad;
