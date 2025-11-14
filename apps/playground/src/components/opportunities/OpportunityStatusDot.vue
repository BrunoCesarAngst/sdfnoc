<script setup lang="ts">
import type { OpportunityStatusColor, OpportunityDotSize } from "../../types/opportunities";

defineOptions({
  name: "OpportunityStatusDot",
});

interface Props {
  color: OpportunityStatusColor;
  size?: OpportunityDotSize;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
});

const sizeClasses = {
  sm: "w-2 h-2",
  md: "w-3 h-3",
  lg: "w-4 h-4",
};

const colorClasses = {
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
};
</script>

<template>
  <div
    :class="[
      'rounded-full',
      sizeClasses[props.size],
      colorClasses[props.color],
      'shrink-0',
    ]"
    :aria-label="`Status: ${props.color}`"
    data-testid="opportunity-status-dot"
  />
</template>

