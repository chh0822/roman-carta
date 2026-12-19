/* ==========================================================================
   ROMÁN HAMBURGUESERÍA · DATOS DE LA CARTA
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitás editar para cambiar la carta.
   index.html lo lee y arma todo solo (categorías, buscador, pedido).

   CÓMO AGREGAR UN PRODUCTO
   1. Copiá un bloque { ... } de la lista PRODUCTOS (desde la llave { hasta la },)
   2. Pegalo debajo, cambiale el id (sin espacios ni tildes) y los textos.
   3. Poné en "categoria" el id de una de las CATEGORIAS.
   4. Guardá y recargá la página.

   CAMPOS DE UN PRODUCTO
   id          texto único, ej. 'lomito-especial'
   categoria   id de la categoría, ej. 'sandwiches'
   nombre      lo que se ve en la carta
   descripcion texto corto (1–2 líneas)
   precio      número SIN puntos. 0 = "A consultar"
   foto        ruta a la imagen, ej. './img/lomito.jpg'
               (si lo dejás vacío '' se muestra un dibujo con el color de la categoría)
   etiqueta    opcional: 'Más pedido', 'Nuevo', 'Promo'… ('' = sin etiqueta)
   destacado   true = aparece en "Lo más pedido" arriba de todo
   agotado     true = se ve en la carta pero no se puede pedir
   opciones    opcional, lista de grupos (ver abajo)

   GRUPOS DE OPCIONES
   { titulo:'Tamaño', tipo:'unico', items:[ {nombre:'Chica', precio:0}, ... ] }
       → el cliente elige UNO. "precio" se SUMA al precio del producto.
   { titulo:'Extras', tipo:'multiple', max:3, items:[ {nombre:'Cheddar', precio:5000} ] }
       → el cliente puede marcar varios (opcional). Sin "max" = todos los que quiera.
   SALSAS
       → escribí SALSAS dentro de opciones para ofrecer las salsas de la casa.
   ========================================================================== */

const TIENDA = {
  nombre: 'Román',
  bajada: 'Hamburguesería · Pilar, Paraguay',
  whatsapp: '595973983121',          // sin + ni espacios
  instagram: 'https://www.instagram.com/romanburgers/',
  logo: './img/logo.jpg',
  portada: './img/roman.jpg',
  direccion: 'Terraza de D Helados, Calle 8 de Diciembre casi Avda. Irala, Pilar',
  mapa: 'https://www.google.com/maps/search/?api=1&query=D+Helados+8+de+Diciembre+Pilar+Paraguay',
  moneda: 'Gs.',

  // Horario por día: 0 = domingo, 1 = lunes … 6 = sábado. null = cerrado ese día.
  horario: {
    0: ['18:00', '22:00'],
    1: null,
    2: null,
    3: ['18:00', '23:00'],
    4: ['18:00', '23:00'],
    5: ['18:00', '23:00'],
    6: ['18:00', '23:00']
  },

  delivery: {
    activo: true,
    costo: 0,                          // 0 = no se suma al total
    texto: 'El costo del delivery se confirma por WhatsApp según tu zona.'
  },

  pagos: ['Efectivo', 'Transferencia bancaria', 'Pago con QR']
};

/* Listas para elegir con chips (no se usan por ahora, quedan por si hacen falta). */
const SABORES = {};

const AGOTADOS = [];

/* Categorías en el orden en que aparecen.
   tono:  yel · org · red · cream
   icono: burger · sandwich · papas · pizza · combo · extra
   nota:  texto opcional debajo del título */
const CATEGORIAS = [
  { id: 'combos',       nombre: 'Super combos',     tono: 'org',   icono: 'combo',    nota: 'Válidos de miércoles a domingo.' },
  { id: 'hamburguesas', nombre: 'Hamburguesas',     tono: 'yel',   icono: 'burger'   },
  { id: 'sandwiches',   nombre: 'Sandwiches',       tono: 'cream', icono: 'sandwich' },
  { id: 'pizzas',       nombre: 'Pizzas',           tono: 'red',   icono: 'pizza'    },
  { id: 'acompanar',    nombre: 'Para acompañar',   tono: 'yel',   icono: 'papas'    }
];

/* Salsas de la casa (Gs. 2.000 cada una). Se suman a cualquier producto que tenga  SALSAS  en sus opciones. */
const SALSAS = {
  titulo: 'Salsas', tipo: 'multiple',
  items: [
    { nombre: 'Salsa de choclo',  precio: 2000 },
    { nombre: 'Salsa de ajo',     precio: 2000 },
    { nombre: 'Salsa picante 🌶️', precio: 2000 },
    { nombre: 'Mayonesa casera extra', precio: 2000 }
  ]
};

const PIZZAS = [
  { nombre: 'Muzzarella', precio: 0 },
  { nombre: 'Pepperoni',  precio: 0 },
  { nombre: 'Napolitana', precio: 0 },
  { nombre: 'Fugazzeta',  precio: 0 },
  { nombre: 'Mitad y mitad (aclarar abajo)', precio: 0 }
];

const PRODUCTOS = [
  /* ---------- SUPER COMBOS ---------- */
  {
    id: 'combo-simple',
    categoria: 'combos',
    nombre: 'Combo Simple',
    descripcion: '1 hamburguesa simple con papas fritas y una gaseosa personal.',
    precio: 20000,
    foto: './img/simple.jpg',
    destacado: true
  },
  {
    id: 'combo-personal',
    categoria: 'combos',
    nombre: 'Combo Personal',
    descripcion: '1 lomito en pan largo acompañado de papas fritas.',
    precio: 35000,
    foto: './img/personal.jpg'
  },
  {
    id: 'combo-duo',
    categoria: 'combos',
    nombre: 'Combo Dúo',
    descripcion: '1 lomito en pan largo y 1 hamburguesa, acompañados de papas fritas.',
    precio: 50000,
    foto: './img/duo.jpg'
  },
  {
    id: 'combo-doble-triple',
    categoria: 'combos',
    nombre: 'Combo Doble Triple',
    descripcion: '2 triples tostados de verduras acompañados de papas fritas.',
    precio: 55000,
    foto: './img/doble-triple.jpg'
  },
  {
    id: 'combo-amigos',
    categoria: 'combos',
    nombre: 'Combo Amigos',
    descripcion: '4 hamburguesas simples acompañadas de papas con cheddar.',
    precio: 60000,
    foto: './img/amigos.jpg',
    etiqueta: 'Para compartir'
  },
  {
    id: 'combo-mbarete',
    categoria: 'combos',
    nombre: 'Combo Mbarete',
    descripcion: '1 triple tostado de lomito con papas fritas y una gaseosa de 500 ml.',
    precio: 60000,
    foto: './img/mbarete.jpg',
    destacado: true
  },
  {
    id: 'combo-familiar',
    categoria: 'combos',
    nombre: 'Combo Familiar',
    descripcion: '2 pizzas del sabor que quieras, o combinadas a elección.',
    precio: 70000,
    foto: './img/familiar.jpg',
    destacado: true,
    opciones: [
      { titulo: 'Pizza 1', tipo: 'unico', items: PIZZAS },
      { titulo: 'Pizza 2', tipo: 'unico', items: PIZZAS }
    ]
  },

  /* ---------- HAMBURGUESAS ---------- */
  {
    id: 'hamburguesa-clasica',
    categoria: 'hamburguesas',
    nombre: 'Clásica',
    descripcion: 'Carne, jamón, queso, huevo, lechuga, tomate y mayonesa casera.',
    precio: 20000,
    foto: './img/clasica.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'hamburguesa-roman',
    categoria: 'hamburguesas',
    nombre: 'Román',
    descripcion: 'La de la casa: doble carne, mucho cheddar, cebolla caramelizada (o panceta) y mayonesa casera.',
    precio: 40000,
    foto: './img/roman.jpg',
    etiqueta: 'La de la casa',
    destacado: true,
    opciones: [
      { titulo: '¿Cebolla o panceta?', tipo: 'unico', items: [
        { nombre: 'Con cebolla caramelizada', precio: 0 },
        { nombre: 'Con panceta (sin cebolla)', precio: 0 }
      ]},
      SALSAS
    ]
  },

  /* ---------- SANDWICHES ---------- */
  {
    id: 'lomito',
    categoria: 'sandwiches',
    nombre: 'Lomito en pan largo',
    descripcion: 'Carne de lomito, jamón, queso, huevo, lechuga, tomate y mayonesa casera.',
    precio: 30000,
    foto: './img/lomito.jpg',
    etiqueta: 'Más pedido',
    destacado: true,
    opciones: [SALSAS]
  },
  {
    id: 'triple-verduras',
    categoria: 'sandwiches',
    nombre: 'Triple de verduras',
    descripcion: 'Triple tostado con lechuga, tomate, mayonesa casera, jamón y queso.',
    precio: 30000,
    foto: './img/triple-verduras.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'triple-lomito',
    categoria: 'sandwiches',
    nombre: 'Triple de lomito',
    descripcion: 'Triple tostado con carne de lomito, jamón, queso, lechuga, tomate y mayonesa casera.',
    precio: 45000,
    foto: './img/triple-lomito.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'carlito-carne',
    categoria: 'sandwiches',
    nombre: 'Carlito con carne',
    descripcion: 'Jamón, queso, mayonesa casera, lomito y huevo.',
    precio: 35000,
    foto: './img/carlito-carne.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'carlito',
    categoria: 'sandwiches',
    nombre: 'Carlito sin carne',
    descripcion: 'Jamón, queso y mayonesa casera.',
    precio: 15000,
    foto: '',
    opciones: [SALSAS]
  },

  /* ---------- PIZZAS ---------- */
  {
    id: 'pizza-muzzarella',
    categoria: 'pizzas',
    nombre: 'Muzzarella',
    descripcion: 'Salsa de tomate, queso muzzarella, orégano y aceitunas.',
    precio: 40000,
    foto: './img/muzzarella.jpg'
  },
  {
    id: 'pizza-pepperoni',
    categoria: 'pizzas',
    nombre: 'Pepperoni',
    descripcion: 'Salsa de tomate, queso muzzarella, pepperoni, orégano y aceitunas.',
    precio: 50000,
    foto: './img/pepperoni.jpg'
  },
  {
    id: 'pizza-napolitana',
    categoria: 'pizzas',
    nombre: 'Napolitana',
    descripcion: 'Salsa de tomate, queso muzzarella, tomates en rodajas, pesto, orégano y aceitunas.',
    precio: 45000,
    foto: './img/napolitana.jpg'
  },
  {
    id: 'pizza-fugazzeta',
    categoria: 'pizzas',
    nombre: 'Fugazzeta',
    descripcion: 'Salsa de tomate, queso muzzarella, cebolla morada, orégano y aceitunas.',
    precio: 45000,
    foto: './img/fugazzeta.jpg'
  },

  /* ---------- PARA ACOMPAÑAR ---------- */
  {
    id: 'papas-clasicas',
    categoria: 'acompanar',
    nombre: 'Papas fritas clásicas',
    descripcion: 'Porción de papas fritas crocantes.',
    precio: 15000,
    foto: './img/papas.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'papas-gratinadas',
    categoria: 'acompanar',
    nombre: 'Papas fritas gratinadas',
    descripcion: 'Papas fritas gratinadas con queso.',
    precio: 20000,
    foto: './img/papas-gratinadas.jpg',
    opciones: [SALSAS]
  },
  {
    id: 'papas-cerveceras',
    categoria: 'acompanar',
    nombre: 'Papas fritas cerveceras',
    descripcion: 'Papas fritas cerveceras, ideales para compartir.',
    precio: 25000,
    foto: './img/papas-cerveceras.jpg',
    opciones: [SALSAS]
  }
];
