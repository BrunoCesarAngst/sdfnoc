/**
 * Store/Composable para o Configurador Genérico
 */

import { reactive, watch } from "vue";
import type { ProductSchema, ConfigState } from "@/types/configurator";
import {
  initEmptyState,
  applyRules,
  validateConstraints,
  restore,
  persist,
} from "@/utils/configurator-engine";

export function useConfigurator(schema: ProductSchema) {
  const restored = restore(schema.id);
  const state = reactive<ConfigState>(
    restored ?? initEmptyState(schema)
  );

  function recompute() {
    state.errors = [];
    applyRules(schema, state);
    validateConstraints(schema, state);
  }

  // recompute sempre que valores mudarem
  watch(
    () => ({ ...state.values }),
    () => {
      recompute();
      persist(schema.id, state);
    },
    { deep: true, immediate: true }
  );

  return { state, recompute };
}

