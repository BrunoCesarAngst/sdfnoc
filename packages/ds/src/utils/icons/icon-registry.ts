/**
 * icon-registry.ts
 *
 * Registro de ícones para casos específicos/customizados
 *
 * Este registry é usado para ícones que:
 * - São específicos do projeto
 * - Precisam de customização especial
 * - Não estão disponíveis no Iconify
 *
 * Para ícones padrão, use Iconify diretamente no TorqIcon:
 * <TorqIcon icon="mdi:folder" /> ou <TorqIcon icon="heroicons:home" />
 *
 * O TorqIcon busca primeiro neste registry, depois no Iconify automaticamente.
 */

// tipo para armazenar caminhos SVG
type IconMap = Map<string, string>;

// registro de ícones
class IconRegistry {
  private icons: IconMap = new Map();

  /**
   * Registra um novo ícone customizado no registry.
   * Ícones registrados aqui têm prioridade sobre ícones do Iconify.
   *
   * @param name - Nome único do ícone
   * @param path - Caminho SVG do ícone (path do elemento SVG)
   *
   * @example
   * ```ts
   * iconRegistry.register("custom-icon", "M12 2L2 7l10 5 10-5-10-5z");
   * ```
   */
  register(name: string, path: string): void {
    this.icons.set(name, path);
  }

  /**
   * Busca o caminho SVG de um ícone registrado.
   *
   * @param name - Nome do ícone a ser buscado
   * @returns Caminho SVG do ícone ou `undefined` se não encontrado
   *
   * @example
   * ```ts
   * const path = iconRegistry.getPath("folder");
   * if (path) {
   *   // usar o path SVG
   * }
   * ```
   */
  getPath(name: string): string | undefined {
    return this.icons.get(name);
  }

  /**
   * Verifica se um ícone está registrado no registry.
   *
   * @param name - Nome do ícone a ser verificado
   * @returns `true` se o ícone está registrado, `false` caso contrário
   *
   * @example
   * ```ts
   * if (iconRegistry.has("custom-icon")) {
   *   // ícone está disponível
   * }
   * ```
   */
  has(name: string): boolean {
    return this.icons.has(name);
  }

  /**
   * Retorna todos os ícones registrados como um objeto.
   *
   * @returns Objeto com todos os ícones registrados (nome -> path SVG)
   *
   * @example
   * ```ts
   * const allIcons = iconRegistry.getAll();
   * console.log(Object.keys(allIcons)); // ['folder', 'file', ...]
   * ```
   */
  getAll(): Record<string, string> {
    const result: Record<string, string> = {};
    this.icons.forEach((path, name) => {
      result[name] = path;
    });
    return result;
  }
}

// Instância singleton
export const iconRegistry = new IconRegistry();

// registrar alguns ícones comuns do material design icons
// Você pode expandir esta lista conforme necessário

// arquivos e pastas
iconRegistry.register(
  "folder",
  "M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z",
);
iconRegistry.register(
  "folderOpen",
  "M19 20H4c-1.11 0-2-.9-2-2V6c0-1.11.89-2 2-2h6l2 2h7c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2zm0-12h-7l-2-2H5v12h14V8z",
);
iconRegistry.register(
  "file",
  "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
);
iconRegistry.register(
  "fileDocument",
  "M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z",
);
iconRegistry.register(
  "image",
  "M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",
);

// Ações
iconRegistry.register("check", "M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z");
iconRegistry.register(
  "copy",
  "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z",
);
iconRegistry.register(
  "close",
  "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
);
iconRegistry.register(
  "delete",
  "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
);
iconRegistry.register(
  "edit",
  "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z",
);
iconRegistry.register(
  "save",
  "M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z",
);
iconRegistry.register(
  "search",
  "M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z",
);
iconRegistry.register("add", "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z");
iconRegistry.register("remove", "M19 13H5v-2h14v2z");
iconRegistry.register(
  "addCircle",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z",
);

// Navegação
iconRegistry.register("chevronLeft", "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z");
iconRegistry.register("chevronRight", "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z");
iconRegistry.register("chevronUp", "M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z");
iconRegistry.register("chevronDown", "M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z");
iconRegistry.register(
  "chevronDownMdi",
  "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
);
iconRegistry.register("arrowLeft", "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z");
iconRegistry.register("arrowRight", "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z");
iconRegistry.register("arrowUp", "M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6 1.41-1.41z");
iconRegistry.register("arrowDown", "M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z");
iconRegistry.register("home", "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z");
iconRegistry.register("menu", "M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z");

// Usuário e autenticação
iconRegistry.register(
  "account",
  "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
);
iconRegistry.register(
  "accountCircle",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z",
);
iconRegistry.register(
  "lock",
  "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z",
);
iconRegistry.register(
  "lockOpen",
  "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V9c0-1.1.9-2 2-2h6.5c.55 0 1-.45 1-1V3c0-1.1.9-2 2-2H18c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2V10h2v6h12V10c0-1.1-.9-2-2-2z",
);
iconRegistry.register(
  "login",
  "M11 7L9.6 8.4l2.6 2.6H2v2h10.2l-2.6 2.6L11 17l5-5-5-5zm9 12h-8v-2h8V5H9V3h11c1.1 0 2 .9 2 2v14c0 1.1-.9 2-2 2z",
);
iconRegistry.register(
  "logout",
  "M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z",
);

// Informação e notificações
iconRegistry.register(
  "info",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z",
);
iconRegistry.register("warning", "M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z");
iconRegistry.register(
  "error",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z",
);
iconRegistry.register(
  "notifications",
  "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
);
iconRegistry.register(
  "notificationsNone",
  "M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z",
);
iconRegistry.register(
  "notificationsOff",
  "M20 18.69L7.84 6.14 5.27 3.49 4 4.76l2.8 2.8v.01c-.52.99-.8 2.16-.8 3.42v5l-2 2v1h13.73l2 2L21 19.72l-1-1.03zM12 22c1.11 0 2-.89 2-2h-4c0 1.11.89 2 2 2zm6-7.32V11c0-3.08-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68c-.15.03-.29.08-.42.12-.13.05-.25.09-.38.14-.12.05-.24.1-.35.16-.11.06-.22.12-.32.18-.1.06-.19.13-.28.19-.09.06-.18.12-.26.2-.08.08-.15.15-.22.23-.07.08-.13.16-.19.25-.06.09-.11.18-.15.27-.04.1-.08.2-.11.3-.03.1-.05.2-.07.3-.02.1-.03.2-.03.31v5.01z",
);

// Mídia
iconRegistry.register("play", "M8 5v14l11-7z");
iconRegistry.register("pause", "M6 19h4V5H6v14zm8-14v14h4V5h-4z");
iconRegistry.register("stop", "M6 6h12v12H6z");
iconRegistry.register(
  "volumeUp",
  "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
);
iconRegistry.register(
  "volumeDown",
  "M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z",
);
iconRegistry.register(
  "volumeOff",
  "M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z",
);

// Comunicação
iconRegistry.register(
  "email",
  "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
);
iconRegistry.register(
  "phone",
  "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
);
iconRegistry.register(
  "chat",
  "M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z",
);
iconRegistry.register(
  "share",
  "M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z",
);

// Aliases (nomes alternativos para os ícones)
iconRegistry.register(
  "user",
  "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z",
);
iconRegistry.register(
  "userCircle",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z",
);
iconRegistry.register(
  "x",
  "M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
);
iconRegistry.register(
  "circle",
  "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
);

// modo escuro/claro
iconRegistry.register(
  "moon",
  "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z",
);
iconRegistry.register(
  "sun",
  "M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z",
);

// exportar tipos úteis
export type IconName = string;
export type IconPath = string;
