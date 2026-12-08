/* Profe+ · conexión con TU propio Supabase (cada maestro o plantel tiene el suyo).
   Si llenas estos dos valores, todos tus dispositivos se conectan solos (solo tendrás que iniciar sesión).
   Si los dejas vacíos, los capturas en la app: Ajustes → Sincronización.
   La "anon/publishable key" es pública por diseño; tus datos los protege tu contraseña + las reglas RLS de schema.sql. */
window.PROFEPLUS_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};
