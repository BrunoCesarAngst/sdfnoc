import { computed, type ComputedRef } from "vue";

export interface UseTorqFieldPermissionsReturn {
  visible: ComputedRef<boolean>;
  editable: ComputedRef<boolean>;
}

export function useTorqFieldPermissions(
  visualizar?: string,
  editar?: string,
): UseTorqFieldPermissionsReturn {
  function computeVisible(): boolean {
    if (!visualizar?.trim()) return true;
    const p = localStorage.getItem("permissions");
    if (!p) return false;
    const perfis = p.split(",").map((v) => v.trim());
    const permitidos = visualizar.split(",").map((v) => v.trim());
    return permitidos.some((v) => perfis.includes(v));
  }

  function computeEditable(): boolean {
    if (!editar?.trim()) return true;
    const p = localStorage.getItem("permissions");
    if (!p) return false;
    const perfis = p.split(",").map((v) => v.trim());
    const permitidos = editar.split(",").map((v) => v.trim());
    return permitidos.some((v) => perfis.includes(v));
  }

  // ===== estado controlado (stateless pattern) =====
  // Permissões são computed puros baseados em localStorage
  const visible = computed(() => computeVisible());
  const editable = computed(() => computeEditable());

  return { visible, editable };
}
