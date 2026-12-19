export interface ReleaseNoteSection {
  title: string;
  items: string[];
}

const RELEASE_NOTES: Record<string, ReleaseNoteSection[]> = {
  "1.4.0": [
    {
      title: "Anulaciones",
      items: [
        "Acciones rápidas agrupa Venta y Robo en un botón Anular con el mismo estilo Liquid Glass.",
        "Anular por robo registra la pérdida al costo y excluye la venta, sin devolver unidades ni descontar stock dos veces.",
        "La anulación y la pérdida se guardan juntas; los avisos repetidos de esa venta de Tiendanube no vuelven a descontar unidades.",
        "El reembolso al cliente y la cancelación de la orden en Tiendanube se gestionan manualmente.",
      ],
    },
    {
      title: "Go Cuotas y reportes",
      items: [
        "Nueva venta permite seleccionar Go Cuotas desde Otro.",
        "Go Cuotas tiene subtotal propio, separado de Otros, en el resumen diario, registro mensual y exportación.",
        "Reportes incluye al final ventas por tipo de pago con unidades e importes del mes seleccionado.",
        "Las ventas importadas de Tiendanube se identifican como Tiendanube, sin atribuir un medio de cobro no registrado.",
      ],
    },
    {
      title: "Notas de actualización",
      items: [
        "La ventana de actualización y sus notas usan fondo sólido y texto con mayor contraste en los temas claro, noche y gris.",
      ],
    },
  ],
  "1.3.1": [
    {
      title: "Gastos",
      items: [
        "Exportar CSV abre la ventana para elegir dónde guardar el archivo y confirma el resultado.",
        "Los gastos y respaldos existentes se conservan sin cambios.",
      ],
    },
    {
      title: "Catálogo",
      items: [
        "El buscador muestra primero las coincidencias exactas de nombre o SKU, antes de las coincidencias de marca.",
        "No se modifican el stock ni la sincronización con Tiendanube.",
      ],
    },
  ],
  "1.3.0": [
    {
      title: "Reportes de ventas",
      items: [
        "Nueva ventana Reportes con ventas y unidades diarias, mensuales y anuales.",
        "Compara el mes elegido con el mismo mes del año anterior y muestra los productos más vendidos.",
        "Separa las ventas del programa y Tiendanube, además de Yves d'Orgeval, Árabes / demás marcas y Decant.",
      ],
    },
    {
      title: "Respaldo de gastos",
      items: [
        "Los gastos se guardan ahora en la base SQLite y quedan incluidos en los nuevos respaldos .db.",
        "Al abrir Gastos o crear un respaldo, se importan una sola vez los registros anteriores del almacenamiento local.",
        "Los respaldos creados con versiones anteriores no contienen gastos; antes de actualizar se recomienda exportarlos a CSV como copia adicional.",
      ],
    },
  ],
  "1.2.11": [
    {
      title: "Catalogo",
      items: [
        "Nueva vista Retirados para localizar variantes ocultas del catalogo.",
        "Permite restaurar una variante retirada sin modificar su stock, historial ni identificador de Tiendanube.",
        "Muestra los identificadores local y de Tiendanube para distinguir variantes similares antes de restaurarlas.",
      ],
    },
  ],
  "1.2.10": [
    {
      title: "Variantes y catalogo",
      items: [
        "Eliminar una variante con historial la retira del catalogo y conserva sus ventas y movimientos.",
        "Las variantes vinculadas a Tiendanube conservan su identificador para evitar que la sincronizacion las importe nuevamente como nuevas.",
        "Una variante retirada deja de aparecer en busquedas, escaner, ventas y movimientos locales.",
        "El resumen de inventario y las alertas de stock excluyen las variantes retiradas.",
      ],
    },
  ],
  "1.2.9": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Se evita que una venta registrada en el programa deje avisos pendientes de stock cuando Tiendanube ya recibio correctamente el descuento.",
        "La revision de sincronizacion descarta automaticamente diferencias viejas de stock o precio si el programa y Tiendanube ya coinciden.",
        "Las ventas reales de Tiendanube y los cambios de datos, imagenes, productos o variantes siguen apareciendo para revision cuando corresponde.",
      ],
    },
    {
      title: "Vista general y registros",
      items: [
        "Vista general suma el panel Facturacion para cargar Tarjeta y Transferencia manualmente y sumar ventas de Tiendanube por mes.",
        "Las columnas de referencia y notas en tablas largas se recortan visualmente para evitar que rompan la pantalla en notebooks.",
      ],
    },
    {
      title: "Actualizaciones",
      items: [
        "La ventana flotante de nueva actualizacion usa fondo solido para mejorar la lectura de las notas.",
      ],
    },
  ],
  "1.2.3": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Se evita que una venta repetida de Tiendanube se registre dos veces en Kardex, Registro de ventas o Ventas del dia.",
        "Si Tiendanube reenvia el mismo aviso de venta, el programa lo reconoce por operacion y omite el duplicado sin volver a descontar stock.",
        "Los movimientos anulados dejan de aparecer en los historiales operativos normales.",
      ],
    },
    {
      title: "Movimientos y visual",
      items: [
        "La ventana Movimientos reorganiza el registro en una tarjeta centrada y mas clara.",
        "Las cantidades de movimientos se muestran en verde para entradas o ajustes positivos y en rojo para salidas o ajustes negativos.",
        "Se corrige el login para mostrar un solo boton de ver u ocultar contrasena.",
      ],
    },
  ],
  "1.2.2": [
    {
      title: "Registro de ventas",
      items: [
        "El Registro de ventas suma una division comercial entre Yves d'Orgeval nacional y Arabes / demas marcas.",
        "La exportacion Excel incluye marca y clasificacion comercial por cada venta.",
        "Ventas del dia y Registro de ventas muestran solo ventas reales: no incluyen fallas, roturas, vencidos, regalos, sorteos ni otros movimientos de salida.",
      ],
    },
    {
      title: "Anulacion y visual",
      items: [
        "El panel Anular ventas aclara que trabaja solo con ventas confirmadas.",
        "Se ajustan textos para diferenciar ventas manuales de otros movimientos de stock.",
        "La ventana de notas de actualizacion mejora contraste en tema claro, gris y oscuro para que el texto sea legible.",
      ],
    },
  ],
  "1.2.1": [
    {
      title: "Anulacion de ventas",
      items: [
        "Vista general suma el boton Anular venta dentro de Acciones rapidas.",
        "El panel muestra ventas del mes del programa, movimientos de venta y ventas confirmadas de Tiendanube.",
        "Al anular una venta se devuelve el stock local, se registra la devolucion en Kardex y se actualizan los historiales.",
        "Despues de anular, el programa intenta subir el stock actualizado a Tiendanube.",
      ],
    },
  ],
  "1.2.0": [
    {
      title: "Interfaz visual",
      items: [
        "Se aplica el estilo Liquid Glass en botones, tarjetas, campos, tablas, barra lateral y paneles principales.",
        "Se mejora la legibilidad en tema claro, gris y oscuro para evitar textos blancos sobre fondos claros.",
        "Se ajusta el login, el boton de mostrar contraseña y el boton Ingresar.",
        "Acciones rapidas ya no muestra Venta rapida local.",
      ],
    },
    {
      title: "Respaldo y configuracion",
      items: [
        "La tarjeta Backup local ahora muestra mejor el estado del respaldo y la restauracion.",
        "Configuracion suma mas perfiles de resolucion: Netbook, HD, HD+, 1600x900, Full HD y 2K/4K.",
      ],
    },
    {
      title: "Ventas y horarios",
      items: [
        "Se corrige la visualizacion de hora en movimientos, Kardex, Ventas del dia y Registro de ventas cuando la base guarda timestamps en UTC.",
        "Ventas del dia ahora suma ventas confirmadas de Tiendanube y salidas manuales registradas como venta, igual que el Registro de ventas.",
        "El Registro de ventas muestra solo movimientos de venta reales para evitar contar ajustes negativos de sincronizacion como ventas.",
      ],
    },
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Las ordenes pendientes, rechazadas o canceladas no generan descuento de stock local ni cambios aplicables como venta.",
        "Cuando Tiendanube trae una reposicion pendiente y luego una venta pagada, el programa registra primero el ajuste remoto y despues la venta para no saltar unidades.",
        "La venta Tiendanube se reconoce por orden pagada asociada, no solo por diferencia exacta de stock.",
        "Los cambios entrantes quedan en una cola local pendiente para que un aviso nuevo no reemplace uno anterior del mismo producto.",
        "Si hay varios avisos del mismo producto o variante, el programa obliga a resolver primero los mas antiguos.",
      ],
    },
  ],
  "1.1.6": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "La revision de cambios ahora detecta productos locales sin imagen cuando Tiendanube tiene una imagen principal disponible.",
        "Al aplicar el cambio Imagen, el programa completa solo la URL remota sin tocar stock, precio ni datos generales del producto.",
        "La pantalla Sincronizacion muestra el nuevo tipo Imagen para que el cliente elija que productos completar.",
      ],
    },
  ],
  "1.1.5": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Se corrige la revision de Datos para no mostrar diferencias antiguas o locales como cambios entrantes de Tiendanube.",
        "Al enviar datos locales a Tiendanube, el programa verifica con una lectura posterior que Tiendanube confirme nombre, descripcion, marca, SEO, visibilidad y categoria.",
        "Si Tiendanube responde OK pero no aplica algun dato, ahora se muestra el campo no confirmado en el registro de operaciones.",
      ],
    },
    {
      title: "Detalle de producto",
      items: [
        "La descripcion comercial respeta parrafos, saltos de linea, listas y formato basico importado desde Tiendanube.",
      ],
    },
  ],
  "1.1.2": [
    {
      title: "Operacion de caja",
      items: [
        "Se corrige el error al confirmar Nueva venta: cannot start a transaction within a transaction.",
        "La venta multiple ya no abre una transaccion manual incompatible con el pool SQLite de Tauri.",
        "Se mantiene el registro de venta, detalle, Kardex, descuento de stock y envio posterior de stock a Tiendanube.",
      ],
    },
  ],
  "1.1.1": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Los cambios hechos desde el programa hacia Tiendanube se tratan como salida automatica y no requieren aprobacion manual.",
        "Se preserva la imagen remota de Tiendanube al editar productos desde el programa.",
        "El programa actualiza el puente local con la imagen remota devuelta por Tiendanube cuando sincroniza un producto.",
      ],
    },
    {
      title: "Apariencia",
      items: [
        "Nueva opcion Apariencia y resolucion en Configuracion para ajustar texto, botones y espacios segun la pantalla del cliente.",
        "Se agregan modos Pantalla chica, Estandar y Pantalla grande con preferencia guardada en esta computadora.",
      ],
    },
  ],  "1.1.0": [
    {
      title: "Sincronizacion Tiendanube",
      items: [
        "Nueva ventana Sincronizacion para revisar cambios antes de aplicarlos al stock local.",
        "Deteccion de productos nuevos, variantes nuevas, diferencias de stock, precio, datos y visibilidad.",
        "Lectura de ventas recientes de Tiendanube para identificar bajas de stock como Venta Tiendanube cuando hay una orden asociada.",
        "Aplicacion seleccionada: el cliente decide que cambios tomar desde Tiendanube.",
        "Bridge de webhooks: Tiendanube puede avisar ventas, productos y modificaciones mientras el programa esta abierto.",
        "Los eventos del bridge se verifican contra la API antes de mostrar cambios para reducir falsos positivos.",
      ],
    },
    {
      title: "Conexion y avisos",
      items: [
        "Validacion real del token contra la API de Tiendanube para evitar estado conectado falso.",
        "Aviso superior cuando hay cambios pendientes, sin repetir el mismo aviso si el operador lo cierra.",
        "Aviso de revinculacion solo cuando Tiendanube rechaza la autorizacion; los fallos temporales de internet se reintentan antes de alertar.",
        "La deteccion automatica no modifica stock por detras: solo avisa y dirige a Sincronizacion.",
        "La deteccion automatica ahora compara el catalogo completo para detectar cambios manuales de stock aunque Tiendanube no envie webhook de producto.",
        "Boton Reparar avisos automaticos para registrar nuevamente los webhooks si la tienda fue revinculada o cambio la autorizacion.",
      ],
    },
    {
      title: "Permisos",
      items: [
        "Se agrega permiso write_orders para leer ventas y registrar avisos de pedidos de Tiendanube. Las tiendas vinculadas con versiones anteriores deben desvincular y volver a vincular una vez.",
        "El bridge en Vercel requiere TIENDANUBE_CLIENT_SECRET, KV_REST_API_URL y KV_REST_API_TOKEN configurados para guardar eventos pendientes.",
      ],
    },
  ],
  "1.0.12": [
    {
      title: "Actualizaciones",
      items: [
        "Nueva ventana flotante que informa la version disponible antes de instalar.",
        "Detalle de mejoras, parches y cambios importantes dentro del programa.",
        "Boton para instalar la actualizacion y opcion para recordar mas tarde.",
        "Barra de progreso durante la descarga e instalacion.",
      ],
    },
    {
      title: "Kardex y Tiendanube",
      items: [
        "Cuando Tiendanube cambia el stock local, ahora queda registrado como Ajuste por Tiendanube.",
        "El historial muestra la diferencia de stock con signo positivo o negativo y referencia de origen.",
        "Los movimientos se ordenan por fecha e id para evitar lecturas confusas en operaciones cercanas.",
        "La columna de stock ahora se muestra como Stock despues para explicar mejor el resultado del movimiento.",
      ],
    },
    {
      title: "Validacion",
      items: [
        "Se agregaron pruebas para las notas de actualizacion y para el ajuste de stock importado desde Tiendanube.",
      ],
    },
  ],
  "1.0.11": [
    {
      title: "Ventas y caja",
      items: [
        "Nueva ventana de venta para agregar varios productos por nombre, SKU o lector de codigo de barras.",
        "Registro de medio de pago: efectivo, transferencia, tarjeta u otro.",
        "Descuento de stock en una sola operacion con detalle por producto y cantidad.",
        "Resumen de ventas del dia en Vista general con tabla, unidades, medios de pago y total.",
      ],
    },
    {
      title: "Stock y sincronizacion",
      items: [
        "Cada venta registra movimientos de salida por venta para mantener el resumen mensual.",
        "Luego de confirmar la venta se intenta enviar el stock actualizado a Tiendanube sin cancelar la venta local si falla la red.",
      ],
    },
    {
      title: "Visual y usabilidad",
      items: [
        "Foto de perfil ampliada con efecto Liquid Glass.",
        "Mejora visual del recuadro Ventas del dia para no romper la estetica del dashboard.",
      ],
    },
  ],
};

export function getReleaseNotesForVersion(version: string): ReleaseNoteSection[] {
  const normalized = version.trim().replace(/^v/i, "");
  return RELEASE_NOTES[normalized] ?? [];
}

export function parseReleaseBody(body: string | null): ReleaseNoteSection[] {
  if (!body?.trim()) return [];

  const sections: ReleaseNoteSection[] = [];
  let current: ReleaseNoteSection | null = null;

  for (const rawLine of body.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const heading = line.match(/^#{1,3}\s+(.+)$/);
    if (heading) {
      current = { title: heading[1].trim(), items: [] };
      sections.push(current);
      continue;
    }

    const bullet = line.match(/^[-*]\s+(.+)$/);
    if (bullet) {
      if (!current) {
        current = { title: "Cambios incluidos", items: [] };
        sections.push(current);
      }
      current.items.push(bullet[1].trim());
      continue;
    }

    if (!current) {
      current = { title: "Detalle de la actualizacion", items: [] };
      sections.push(current);
    }
    current.items.push(line.replace(/^\d+\.\s+/, ""));
  }

  return sections.filter((section) => section.items.length > 0);
}
