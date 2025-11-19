/// <reference types="vite/client" />
/// <reference types="vue/jsx" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }

  namespace NodeJS {
    interface ProcessEnv {
      readonly VITE_APP_TITLE: string;
    }
  }
}

// Melhorar suporte para script setup e templates Vue
declare module "@vue/runtime-core" {
  export interface ComponentCustomProperties {
    // Propriedades customizadas podem ser adicionadas aqui
  }

  // Garantir que o TypeScript reconheça variáveis do script setup
  export interface SetupContext {
    // Contexto do setup para melhor inferência de tipos
  }
}
