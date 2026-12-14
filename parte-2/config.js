/* Profe+ · conexión con TU propio Supabase (cada maestro o plantel tiene el suyo).
   Si llenas estos dos valores, todos tus dispositivos se conectan solos (solo tendrás que iniciar sesión).
   Si los dejas vacíos, los capturas en la app: Ajustes → Sincronización.
   La "anon/publishable key" es pública por diseño; tus datos los protege tu contraseña + las reglas RLS de schema.sql. */
window.PROFEPLUS_CONFIG = {
  supabaseUrl: "https://iazzaoovdyrxvgyfynkw.supabase.co",
  supabaseAnonKey: "sb_publishable_T7IU0dTMVnoVd8UV-HR8dw_z64_kVCK",
  // Venta (v1.9.0): lo que ven los maestros en Ajustes → Mi cuenta. Llénalo con tus datos.
  venta: {
    contacto: "",        // p. ej. "WhatsApp 477 000 0000" o tu correo
    datosPago: "",       // p. ej. "Transferencia a CLABE 000000000000000000 (Banco X, a nombre de …) y manda tu comprobante"
    precioMaestro: "",   // p. ej. "$99 al mes"
    precioPlantel: "",   // p. ej. "$79 al mes por maestro (5 o más)"
    pruebaDias: 30,      // días de prueba en un aparato sin cuenta
    mercadoPago: false   // v1.10.0: ponlo en true cuando ya instalaste las funciones mp-pago y mp-webhook (manual de la Etapa 11)
  }
};
