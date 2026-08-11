"use client";

import { useGame } from "@/lib/store";

/**
 * Sistema de notificaciones toast (esquina inferior derecha).
 * Muestra mensajes efímeros con icono, estilo Minecraft.
 */
export function ToastContainer() {
  const toasts = useGame((s) => s.toasts);
  const dismiss = useGame((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div className="mc-toast-container" aria-live="polite">
      {toasts.map((tt) => (
        <div key={tt.id} className="mc-toast" onClick={() => dismiss(tt.id)}>
          {tt.icon && <span className="mc-toast-icon">{tt.icon}</span>}
          <span className="mc-toast-message">{tt.message}</span>
        </div>
      ))}
    </div>
  );
}
