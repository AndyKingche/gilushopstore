// Content for /privacy-policy and /terms-services.
// Written for Gilú Shop (Ecuador). Review it with a lawyer before relying on it,
// and fill in `LEGAL_OWNER.businessName` / `LEGAL_OWNER.ruc` once confirmed.

export type LegalDocKey = 'privacy' | 'terms';

export interface LegalItem {
  /** Short bold lead, e.g. "Pagos" */
  term?: string;
  text: string;
}

export interface LegalBlock {
  p?: string;
  list?: LegalItem[];
  /** Highlighted note inside a section */
  note?: string;
}

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export interface LegalDoc {
  key: LegalDocKey;
  path: string;
  /** Title split so one word carries the brand gradient */
  titleLead: string;
  titleAccent: string;
  navLabel: string;
  lead: string;
  updated: string;
  summaryTitle: string;
  summary: string[];
  sections: LegalSection[];
  seo: { title: string; description: string };
}

export const LEGAL_OWNER = {
  brand: 'Gilú Shop',
  /** Razón social and RUC: shown only when filled in */
  businessName: '',
  ruc: '',
  address: 'Av. Quito y Atahualpa, Otavalo – Imbabura, Ecuador',
  email: 'customers@gilu-shop.com',
  whatsapp: '+593 98 290 1603',
  whatsappUrl: 'https://wa.me/593982901603',
  site: 'https://gilu-shop.com'
};

const UPDATED = '4 de diciembre de 2026';

export const PRIVACY_DOC: LegalDoc = {
  key: 'privacy',
  path: '/privacy-policy',
  titleLead: 'Política de',
  titleAccent: 'privacidad',
  navLabel: 'Privacidad',
  lead: 'Te contamos qué datos tuyos usamos, para qué y cómo puedes controlarlos. Sin letra pequeña escondida.',
  updated: UPDATED,
  summaryTitle: 'Lo esencial',
  summary: [
    'Solo pedimos los datos necesarios para crear tu cuenta, preparar tu pedido y entregártelo.',
    'No vendemos ni alquilamos tus datos personales a nadie.',
    'Los datos de tu tarjeta los procesa Payphone: Gilú nunca los ve ni los guarda.',
    'Puedes pedirnos ver, corregir o eliminar tus datos cuando quieras.'
  ],
  sections: [
    {
      id: 'responsable',
      title: 'Quién cuida tus datos',
      blocks: [
        { p: 'Gilú Shop es una tienda de maquillaje y belleza con local en Av. Quito y Atahualpa, Otavalo – Imbabura, Ecuador, y venta en línea en gilu-shop.com. Somos responsables del tratamiento de los datos personales que recibimos a través de este sitio.' },
        { p: 'Tratamos tus datos conforme a la Ley Orgánica de Protección de Datos Personales del Ecuador y su reglamento.' }
      ]
    },
    {
      id: 'datos',
      title: 'Qué datos recogemos',
      blocks: [
        { p: 'Recogemos únicamente lo que nos das o lo que se genera cuando usas la tienda:' },
        {
          list: [
            { term: 'Tu cuenta', text: 'email, nombre, apellido, género, número de cédula, RUC (opcional) y tu contraseña.' },
            { term: 'Inicio de sesión con Google', text: 'si eliges «Continuar con Google», Google nos comparte tu nombre, tu email y tu foto de perfil. No accedemos a tus contactos, correos, archivos ni a ningún otro dato de tu cuenta de Google.' },
            { term: 'Tus pedidos', text: 'nombre completo, cédula o RUC, número de celular, provincia, ciudad, dirección y referencia de entrega, y los productos que compras.' },
            { term: 'Pagos', text: 'cuando pagas con tarjeta, Payphone procesa el pago. Nosotros solo recibimos la confirmación: si el pago fue aprobado, el monto y su número de referencia.' },
            { term: 'Mensajes', text: 'si nos escribes por el formulario de contacto (nombre, email y mensaje) o por WhatsApp.' },
            { term: 'En tu navegador', text: 'guardamos tu carrito y tu sesión en el almacenamiento local de tu navegador para que no se pierdan al recargar la página.' }
          ]
        },
        { note: 'No usamos cookies de publicidad ni herramientas de rastreo de terceros para mostrarte anuncios.' }
      ]
    },
    {
      id: 'uso',
      title: 'Para qué los usamos',
      blocks: [
        {
          list: [
            { text: 'Crear y mantener tu cuenta, y permitirte iniciar sesión.' },
            { text: 'Preparar, cobrar, facturar y enviar tus pedidos.' },
            { text: 'Mostrarte el historial y el estado de tus pedidos.' },
            { text: 'Responder tus preguntas y coordinar contigo por WhatsApp o email.' },
            { text: 'Proteger la tienda frente a fraudes o usos indebidos.' },
            { text: 'Cumplir nuestras obligaciones legales y tributarias.' }
          ]
        },
        { p: 'Si algún día quisiéramos enviarte promociones, te pediremos tu autorización primero y podrás darte de baja cuando quieras.' }
      ]
    },
    {
      id: 'base-legal',
      title: 'Por qué podemos usarlos',
      blocks: [
        {
          list: [
            { term: 'Tu consentimiento', text: 'al crear tu cuenta o al iniciar sesión con Google.' },
            { term: 'Tu compra', text: 'necesitamos tus datos para cumplir el pedido que nos haces.' },
            { term: 'La ley', text: 'por ejemplo, para emitir facturas y conservarlas como exige la normativa tributaria.' }
          ]
        }
      ]
    },
    {
      id: 'compartir',
      title: 'Con quién los compartimos',
      blocks: [
        { p: 'Solo compartimos lo necesario, con quienes nos ayudan a que tu pedido llegue:' },
        {
          list: [
            { term: 'Payphone', text: 'para procesar pagos con tarjeta de forma segura.' },
            { term: 'Empresas de envío', text: 'como Servientrega o cooperativas de transporte, que reciben tu nombre, celular y dirección para entregarte el paquete.' },
            { term: 'Google', text: 'cuando eliges iniciar sesión con tu cuenta de Google.' },
            { term: 'WhatsApp', text: 'cuando decides confirmar tu pedido o escribirnos por esa vía.' },
            { term: 'Proveedores técnicos', text: 'que alojan nuestro sitio y envían los mensajes del formulario de contacto.' },
            { term: 'Autoridades', text: 'únicamente cuando una ley o una orden judicial nos lo exija.' }
          ]
        },
        { note: 'Nunca vendemos, alquilamos ni cedemos tus datos personales con fines comerciales.' }
      ]
    },
    {
      id: 'google',
      title: 'Uso de los datos de Google',
      blocks: [
        { p: 'El uso que Gilú Shop hace de la información recibida de las APIs de Google cumple con la Política de datos de usuario de los servicios de API de Google, incluidos los requisitos de uso limitado.' },
        { p: 'Usamos tu nombre, email y foto de perfil solo para crear tu cuenta e identificarte al iniciar sesión. No los usamos para publicidad ni los compartimos con terceros.' },
        { p: 'Puedes quitar el acceso de Gilú Shop a tu cuenta en cualquier momento desde la configuración de seguridad de tu cuenta de Google.' }
      ]
    },
    {
      id: 'conservacion',
      title: 'Cuánto tiempo los guardamos',
      blocks: [
        { p: 'Conservamos los datos de tu cuenta mientras la mantengas activa. Si nos pides eliminarla, borramos tus datos, salvo los que debamos guardar por ley (por ejemplo, las facturas emitidas), que conservamos solo durante el plazo que exige la normativa ecuatoriana.' }
      ]
    },
    {
      id: 'seguridad',
      title: 'Cómo los protegemos',
      blocks: [
        { p: 'El sitio funciona con conexión cifrada (HTTPS), el acceso a la información de clientes está limitado al personal que la necesita para atender tu pedido, y los pagos con tarjeta se hacen directamente en la plataforma de Payphone.' },
        { p: 'Ningún sistema es infalible. Si llegáramos a detectar un incidente que afecte tus datos, te avisaremos y lo comunicaremos a la autoridad, como indica la ley.' }
      ]
    },
    {
      id: 'derechos',
      title: 'Tus derechos',
      blocks: [
        { p: 'Sobre tus datos personales puedes, en cualquier momento:' },
        {
          list: [
            { term: 'Acceder', text: 'saber qué datos tenemos tuyos.' },
            { term: 'Corregir', text: 'actualizar datos incompletos o equivocados.' },
            { term: 'Eliminar', text: 'pedir que borremos tu cuenta y tus datos.' },
            { term: 'Oponerte', text: 'a un uso determinado de tus datos.' },
            { term: 'Portabilidad', text: 'recibir tus datos en un formato que puedas llevar a otro servicio.' },
            { term: 'Retirar tu consentimiento', text: 'sin que eso afecte lo que ya hicimos con él.' }
          ]
        },
        { p: 'Escríbenos a customers@gilu-shop.com desde el email de tu cuenta, indicando qué necesitas. Te responderemos dentro de los plazos que establece la ley. Si no estás conforme con nuestra respuesta, puedes acudir a la Superintendencia de Protección de Datos Personales.' }
      ]
    },
    {
      id: 'menores',
      title: 'Menores de edad',
      blocks: [
        { p: 'Nuestra tienda está dirigida a personas mayores de 18 años. Si eres menor de edad, crea tu cuenta y haz tus compras con la autorización y el acompañamiento de tu madre, padre o representante legal.' }
      ]
    },
    {
      id: 'cambios',
      title: 'Cambios a esta política',
      blocks: [
        { p: 'Podemos actualizar esta política cuando cambie la tienda o la ley. Publicaremos la nueva versión en esta página con su fecha de actualización y, si el cambio es importante, te lo avisaremos.' }
      ]
    }
  ],
  seo: {
    title: 'Política de Privacidad | Gilú Shop',
    description: 'Cómo Gilú Shop recoge, usa y protege tus datos personales: cuenta, inicio de sesión con Google, pedidos, pagos con Payphone y tus derechos según la ley ecuatoriana.'
  }
};

export const TERMS_DOC: LegalDoc = {
  key: 'terms',
  path: '/terms-services',
  titleLead: 'Términos y',
  titleAccent: 'condiciones',
  navLabel: 'Términos',
  lead: 'Las reglas claras para comprar en Gilú: pedidos, pagos, envíos y qué hacer si algo no sale como esperabas.',
  updated: UPDATED,
  summaryTitle: 'Lo esencial',
  summary: [
    'Todos nuestros productos son originales de marcas internacionales.',
    'Los precios están en dólares y ya incluyen IVA.',
    'Pagas con tarjeta por Payphone, o con efectivo o transferencia coordinando por WhatsApp.',
    'Enviamos a todo Ecuador, a agencia o a domicilio.',
    'Por higiene, no aceptamos cambios ni devoluciones una vez entregado el pedido.'
  ],
  sections: [
    {
      id: 'aceptacion',
      title: 'Sobre estos términos',
      blocks: [
        { p: 'Estos términos regulan el uso de gilu-shop.com y las compras que hagas en Gilú Shop, tienda de maquillaje y belleza con local en Av. Quito y Atahualpa, Otavalo – Imbabura, Ecuador.' },
        { p: 'Al navegar el sitio, crear una cuenta o hacer un pedido, aceptas estos términos y nuestra Política de Privacidad. Si no estás de acuerdo con ellos, por favor no uses el sitio.' }
      ]
    },
    {
      id: 'cuenta',
      title: 'Tu cuenta',
      blocks: [
        {
          list: [
            { text: 'Puedes crear tu cuenta con tu email o iniciar sesión con tu cuenta de Google.' },
            { text: 'Los datos que registres deben ser reales y estar actualizados, porque los usamos para facturar y entregar tus pedidos.' },
            { text: 'Cuida tu contraseña: eres responsable de lo que se haga desde tu cuenta. Si notas un acceso extraño, escríbenos.' },
            { text: 'Podemos suspender cuentas que se usen para fraudes o que incumplan estos términos.' }
          ]
        }
      ]
    },
    {
      id: 'productos',
      title: 'Productos',
      blocks: [
        {
          list: [
            { term: 'Originales', text: 'vendemos solo productos originales de marcas internacionales.' },
            { term: 'Fotos', text: 'las imágenes son referenciales. El tono de un producto puede verse distinto según la pantalla de tu dispositivo.' },
            { term: 'Información', text: 'las descripciones e ingredientes provienen de cada fabricante. Revisa siempre el empaque antes de usar el producto.' },
            { term: 'Disponibilidad', text: 'el stock cambia a diario. Si un producto se agota después de tu pedido, te ofreceremos otro producto, esperar la reposición o la devolución de tu dinero.' }
          ]
        }
      ]
    },
    {
      id: 'precios',
      title: 'Precios',
      blocks: [
        { p: 'Los precios están en dólares de los Estados Unidos (USD) y ya incluyen IVA. Pueden cambiar sin previo aviso, pero siempre respetamos el precio que tenía el producto cuando confirmaste tu pedido.' },
        { p: 'Si por un error evidente un producto aparece con un precio equivocado, te avisaremos antes de procesar el pedido para que decidas si lo mantienes con el precio correcto o lo cancelas sin costo.' }
      ]
    },
    {
      id: 'pedidos',
      title: 'Pedidos y pagos',
      blocks: [
        { p: 'Arma tu carrito y elige cómo pagar:' },
        {
          list: [
            { term: 'Tarjeta', text: 'pagas en línea a través de Payphone. Tu pedido queda confirmado cuando Payphone aprueba el pago.' },
            { term: 'Efectivo o transferencia', text: 'confirmas tu pedido por WhatsApp y te indicamos cómo pagar. Lo despachamos cuando verificamos tu pago.' },
            { term: 'Planes acumulativos', text: 'puedes separar tus productos con un abono del 50% y completar el pago dentro de un mes. Las condiciones de cada plan se acuerdan por WhatsApp.' }
          ]
        },
        { p: 'Emitimos la factura con los datos que nos des al hacer el pedido. Podemos rechazar o cancelar un pedido si detectamos datos falsos, un posible fraude o un problema con el pago; en ese caso te devolvemos lo que hayas pagado.' }
      ]
    },
    {
      id: 'envios',
      title: 'Envíos',
      blocks: [
        {
          list: [
            { text: 'Enviamos a todo Ecuador, a agencia o a domicilio, por Servientrega o cooperativas de transporte.' },
            { text: 'El costo y el tiempo de entrega dependen de tu ciudad y del método de envío. Te los confirmamos al coordinar tu pedido.' },
            { text: 'Revisa que tu dirección, referencia y celular estén correctos: un dato equivocado puede retrasar o impedir la entrega.' },
            { text: 'Al despachar te compartimos los datos de la guía para que sigas tu paquete.' }
          ]
        }
      ]
    },
    {
      id: 'devoluciones',
      title: 'Cambios y devoluciones',
      blocks: [
        { p: 'Por tratarse de maquillaje y productos de cuidado personal, y para garantizar que cada cliente reciba un producto nuevo, sellado y sin manipular, Gilú Shop no acepta cambios ni devoluciones una vez entregado el pedido.' },
        {
          list: [
            { term: 'Antes de comprar', text: 'revisa con calma el producto, el tono, el tamaño y la descripción. Si tienes dudas, escríbenos por WhatsApp y te asesoramos antes de que confirmes tu pedido.' },
            { term: 'Al recibir tu pedido', text: 'verifica que el paquete llegue cerrado y en buen estado y que los productos correspondan a tu compra.' },
            { term: 'Si hay un error nuestro', text: 'si recibes un producto distinto al que pediste o llega dañado por el transporte, escríbenos por WhatsApp dentro de las 48 horas siguientes a la entrega, con fotos del producto y del empaque, para revisar tu caso.' }
          ]
        },
        { note: 'No aceptamos cambios ni devoluciones por cambio de opinión, por el tono elegido ni por productos que hayan sido abiertos, probados o usados.' }
      ]
    },
    {
      id: 'cajitas',
      title: 'Cajitas emprendedoras',
      blocks: [
        { p: 'Las cajitas emprendedoras son selecciones de productos pensadas para quienes quieren revender maquillaje. Su contenido puede variar según la disponibilidad de stock, manteniendo la cantidad de productos indicada.' },
        { p: 'El precio de reventa y la ganancia de tu emprendimiento dependen de ti: Gilú Shop no garantiza resultados comerciales.' }
      ]
    },
    {
      id: 'uso-responsable',
      title: 'Uso de los productos',
      blocks: [
        { p: 'Antes de usar un cosmético, lee sus instrucciones y advertencias, y si tienes piel sensible haz una prueba en una zona pequeña. Si presentas una reacción, deja de usarlo y consulta a un profesional de la salud.' },
        { p: 'Gilú Shop comercializa los productos pero no los fabrica. Los reclamos sobre la composición o el desempeño de un producto los canalizamos con la marca correspondiente.' }
      ]
    },
    {
      id: 'propiedad',
      title: 'Propiedad intelectual',
      blocks: [
        { p: 'El nombre, el logo y el contenido propio de Gilú Shop (textos, diseño y fotografías propias) nos pertenecen. Las marcas y logos de los productos que vendemos pertenecen a sus respectivos dueños.' },
        { p: 'No puedes copiar, modificar ni usar este contenido con fines comerciales sin nuestra autorización escrita.' }
      ]
    },
    {
      id: 'uso-sitio',
      title: 'Uso del sitio',
      blocks: [
        { p: 'Te pedimos usar el sitio de buena fe: no intentes acceder a cuentas ajenas, alterar el funcionamiento de la tienda, extraer información de forma automatizada ni hacer pedidos falsos.' },
        { p: 'Hacemos lo posible para que el sitio esté disponible y sin errores, pero puede haber interrupciones por mantenimiento o causas ajenas a nosotros.' }
      ]
    },
    {
      id: 'cambios',
      title: 'Cambios a estos términos',
      blocks: [
        { p: 'Podemos actualizar estos términos. La nueva versión se publica en esta página con su fecha de actualización y se aplica a los pedidos hechos desde ese momento.' }
      ]
    },
    {
      id: 'ley',
      title: 'Ley aplicable',
      blocks: [
        { p: 'Estos términos se rigen por las leyes de la República del Ecuador, en particular la Ley Orgánica de Defensa del Consumidor. Antes de cualquier reclamo formal, escríbenos: casi todo se resuelve conversando.' }
      ]
    }
  ],
  seo: {
    title: 'Términos y Condiciones | Gilú Shop',
    description: 'Condiciones para comprar en Gilú Shop: cuenta, productos originales, precios con IVA, pagos con Payphone o WhatsApp, envíos a todo Ecuador y política de no cambios ni devoluciones.'
  }
};

export const LEGAL_DOCS: Record<LegalDocKey, LegalDoc> = {
  privacy: PRIVACY_DOC,
  terms: TERMS_DOC
};
