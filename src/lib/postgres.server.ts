import { Pool } from "pg";
import { getEnv } from "./runtimeEnv.server";

/** La configuración se lee dentro de la petición, no al cargar el Worker. */
function cadenaConexion(): string {
  return getEnv("POSTGRES_URL") || getEnv("DATABASE_URL");
}

export function hayBaseDeDatos(): boolean {
  return Boolean(cadenaConexion());
}

function esLocal(cadena: string): boolean {
  const lower = cadena.toLowerCase();
  if (lower.includes("host=%2f") || lower.includes("host=/")) return true;
  return ["@localhost:", "@localhost/", "@127.0.0.1:", "@127.0.0.1/", "@[::1]:", "@[::1]/"]
    .some((parte) => lower.includes(parte));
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
