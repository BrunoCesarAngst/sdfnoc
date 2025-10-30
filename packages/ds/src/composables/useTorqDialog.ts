import { watch, onMounted, onUnmounted } from 'vue';

export interface UseTorqDialogProps {
  modelValue: boolean;
  titulo?: string;
  maxWidth?: string;
  persistent?: boolean;
  teleportTo?: string;
}

export interface UseTorqDialogEmits {
  (e: 'update:modelValue', v: boolean): void;
  (e: 'close'): void;
}

export function useTorqDialog(
  props: UseTorqDialogProps,
  emit: (event: string, ...args: unknown[]) => void
) {
  function close(): void {
    if (props.persistent) return;
    emit('update:modelValue', false);
    emit('close');
  }

  function handleOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      close();
    }
  }

  function handleEscapeKey(event: KeyboardEvent): void {
    if (event.key === 'Escape' && props.modelValue) {
      close();
    }
  }

  watch(
    () => props.modelValue,
    (isOpen) => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    }
  );

  onMounted(() => {
    document.addEventListener('keydown', handleEscapeKey);
  });

  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscapeKey);
    document.body.style.overflow = '';
  });

  return {
    close,
    handleOverlayClick,
    handleEscapeKey,
  };
}


