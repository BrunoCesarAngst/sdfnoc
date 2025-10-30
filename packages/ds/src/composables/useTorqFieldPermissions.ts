import { ref, watchEffect } from 'vue';

export function useTorqFieldPermissions(visualizar?: string, editar?: string) {
  const visible = ref<boolean>(true);
  const editable = ref<boolean>(false);

  function computeVisible(): boolean {
    if (!visualizar?.trim()) return true;
    const p = localStorage.getItem('permissions');
    if (!p) return false;
    const perfis = p.split(',').map((v) => v.trim());
    const permitidos = visualizar.split(',').map((v) => v.trim());
    return permitidos.some((v) => perfis.includes(v));
  }

  function computeEditable(): boolean {
    if (!editar?.trim()) return true;
    const p = localStorage.getItem('permissions');
    if (!p) return false;
    const perfis = p.split(',').map((v) => v.trim());
    const permitidos = editar.split(',').map((v) => v.trim());
    return permitidos.some((v) => perfis.includes(v));
  }

  watchEffect(() => {
    visible.value = computeVisible();
    editable.value = computeEditable();
  });

  return { visible, editable } as const;
}


