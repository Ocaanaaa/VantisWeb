import type { SolicitudEntrante } from "./solicitudes";
import { getEnv } from "./runtimeEnv.server";

/** Aviso por correo después de guardar el encargo. Nunca debe hacer fallar el registro. */
export function hayCorreo(): boolean {
  return Boolean(getEnv("RESEND_API_KEY") && getEnv("NOTIFY_EMAIL"));
}

export async function avisarEncargo(ref: string, s: SolicitudEntrante): Promise<boolean> {
  const CLAVE = getEnv("RESEND_API_KEY");
  const DESTINO = getEnv("NOTIFY_EMAIL");
  const REMITENTE = getEnv("NOTIFY_FROM") || "Vantis Motors <onboarding@resend.dev>";
  if (!CLAVE || !DESTINO) return false;

  const cuerpo = [
    `Encargo ${ref}`,
    "",
    `Contacto:     ${s.contacto}`,
    `Presupuesto:  ${s.presupuesto || "(sin indicar)"}`,
    `Plazo:        ${s.plazo || "(sin indicar)"}`,
    s.unidad ? `Sobre unidad: ${s.unidad}` : null,
    s.origen ? `Desde:        ${s.origen}` : null,
    "",
    "Descripción:",
    s.descripcion,
    "",
    "— Se ve también en /interno/solicitudes",
  ].filter((l) => l !== null).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${CLAVE}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: REMITENTE,
        to: DESTINO.split(",").map((d) => d.trim()).filter(Boolean),
        subject: `Encargo ${ref} — ${s.contacto}`,
        text: cuerpo,
        reply_to: /\S+@\S+\.\S+/.test(s.contacto)
          ? s.contacto.match(/\S+@\S+\.\S+/)![0]
          : undefined,
      }),
    });
    if (!res.ok) {
      console.error("Resend respondió", res.status, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("No se ha podido avisar por correo:", e);
    return false;
  }
}
