/**
 * Composables de configuração do Design System
 * Composables para configuração de produtos e sistemas
 */

export { useTorqProductConfigurator } from "@/composables/configurator/useTorqProductConfigurator";
export type {
  UseTorqProductConfiguratorOptions,
  UseTorqProductConfiguratorReturn,
} from "@/composables/configurator/useTorqProductConfigurator";
export { useTorqPricing } from "@/composables/configurator/useTorqPricing";
export type {
  PricingData,
  UseTorqPricingOptions,
  UseTorqPricingReturn,
} from "@/composables/configurator/useTorqPricing";
export { useTorqAllocation } from "@/composables/configurator/useTorqAllocation";
export type {
  AllocationError,
  AllocationOptions,
  UseTorqAllocationReturn,
} from "@/composables/configurator/useTorqAllocation";
export { useTorqEnvironment } from "@/composables/configurator/useTorqEnvironment";
export type {
  UseTorqEnvironmentOptions,
  UseTorqEnvironmentReturn,
} from "@/composables/configurator/useTorqEnvironment";

