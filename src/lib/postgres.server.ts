import { Pool } from "pg";

/**
 * Postgres se configura por petición. En Cloudflare Workers, process.env está
 * disponible dentro del handler, no debe capturarse en el ámbito del módulo.
 */
function cadenaConexion(): string {
  return process.env.POSTGRES_URL ?? process.env.DATABASE_URL ?? "";
}

export function hayBaseDeDatos(): boolean {
  return Boolean(cadenaConexion());
}

function esLocal(cadena: string): boolean {
  if (/[?&]host=(%2F|\\/)/i.test(cadena)) return true;
  return /@(localhost|127\\.0\\.0\\.1|\\[::1\\])[:/]/i.test(cadena);
}

function sinSslmode(cadena: string): string {
  try {
    const u = new URL(cadena);
    u.searchParams.delete("sslmode");
    u.searchParams.delete("ssl");
    return u.toString();
  } catch {
    return cadena;
  }
}

let pool: Pool | null = null;

export function conexion(): Pool {
  const cadena = cadenaConexion();
  if (!cadena) throw new Error("No hay base de datos configurada: falta POSTGRES_URL.");
  if (!pool) {
    pool = new Pool({
      connectionString: sinSslmode(cadena),
      ssl: esLocal(cadena) ? false : { rejectUnauthorized: false },
      max: 3,
    });
  }
  return pool;
}
