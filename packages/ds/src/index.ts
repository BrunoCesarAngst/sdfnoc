// CSS auto-injetado - side effect intencional
import "./style.css";

// Export components
export { default as TorqBtn } from "./components/TorqBtn.vue";
export { default as TorqInput } from "./components/TorqInput.vue";
export { default as TorqTextField } from "./components/TorqTextField.vue";
export { default as TorqComboField } from "./components/TorqComboField.vue";
export { default as TorqAlert } from "./components/TorqAlert.vue";
export { default as TorqCard } from "./components/TorqCard.vue";
export { default as TorqHeader } from "./components/TorqHeader.vue";
export { default as TorqSection } from "./components/TorqSection.vue";
export { default as TorqBadge } from "./components/TorqBadge.vue";
export { default as TorqAvatar } from "./components/TorqAvatar.vue";
export { default as TorqIcon } from "./components/TorqIcon.vue";

// Export composables
export { useDarkMode } from "./composables/useDarkMode";
export { useTorqBtn } from "./composables/useTorqBtn";
export { useTorqInput } from "./composables/useTorqInput";
export { useTorqTextField } from "./composables/useTorqTextField";
export { useTorqComboField } from "./composables/useTorqComboField";

// Export utilities
export { iconRegistry } from "./utils/icon-registry";

// i18n - Composables e Tipos
export { useI18n, initI18n } from "./i18n";
export { useIntl } from "./useIntl";
export type {
  Locale,
  MessageKey,
  Messages,
  I18nConfig,
  NumberFormatOptions,
  DateFormatOptions,
  CurrencyFormatOptions,
} from "./types";
export { ptBR, enUS } from "./messages";