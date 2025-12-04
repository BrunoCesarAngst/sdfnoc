export interface BreadcrumbItem {
  id?: string | number;
  key?: string | number;
  label: string;
  icon?: string;
  isHome?: boolean;
  node?: unknown; // referência opcional a um nó de árvore
  to?:
    | string
    | {
        name?: string;
        path?: string;
        params?: Record<string, unknown>;
        query?: Record<string, unknown>;
      }; // rota para navegação automática
}

export interface TorqBreadcrumbProps {
  items: readonly BreadcrumbItem[];
  separator?: string;
  itemLabel?: string; // chave do label no item, default: 'label'
  itemIcon?: string; // chave do ícone no item, default: 'icon'
  maxItems?: number; // quantidade máxima de itens visíveis antes de colapsar
  showIcon?: boolean;
  iconSize?: number;
  dense?: boolean;
  ariaLabel?: string;
}
