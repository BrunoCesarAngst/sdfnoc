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

  // Suprimir erros de tipo conhecidos em templates Vue
  namespace NodeJS {
    interface ProcessEnv {
      readonly VITE_APP_TITLE: string;
    }
  }
}

// Suprimir avisos de tipos não encontrados em templates
declare module '@vue/runtime-core' {
  export interface ComponentCustomProperties {
    // Propriedades customizadas podem ser adicionadas aqui
  }
}
