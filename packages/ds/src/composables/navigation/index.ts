/**
 * Composables de navegação do Design System
 * Composables para navegação e estruturação de páginas
 */

export { useTorqBreadcrumb } from "@/composables/navigation/useTorqBreadcrumb";
export { useTorqHeader } from "@/composables/navigation/useTorqHeader";
export type {
  UseTorqHeaderProps,
  TorqHeaderLogo,
  TorqHeaderNavigationItem,
} from "@/composables/navigation/useTorqHeader";
export { useTorqTabs } from "@/composables/navigation/useTorqTabs";
export type { TabItem } from "@/composables/navigation/useTorqTabs";
export { useTorqStepper } from "@/composables/navigation/useTorqStepper";
export type {
  StepperStep,
  UseTorqStepperProps,
  UseTorqStepperReturn,
} from "@/composables/navigation/useTorqStepper";

