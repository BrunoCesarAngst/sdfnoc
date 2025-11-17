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
  red: "bg-danger-600",
  yellow: "bg-warning-600",
  green: "bg-success-600",
  blue: "bg-primary-600",
};
</script>

<template>
  <div
    :class="['rounded-full', sizeClasses[props.size], colorClasses[props.color], 'shrink-0']"
    :aria-label="`Status: ${props.color}`"
    data-testid="opportunity-status-dot"
  />
</template>
