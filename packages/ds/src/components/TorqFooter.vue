<script setup lang="ts">
import { computed, useSlots } from "vue";
import TorqIcon from "./TorqIcon.vue";

defineOptions({
  name: "TorqFooter",
});

export interface TorqFooterLink {
  id: string;
  label: string;
  href?: string;
  to?: string | { path: string };
  icon?: string;
  external?: boolean;
}

export interface TorqFooterSection {
  id: string;
  title: string;
  links: TorqFooterLink[];
}

interface Props {
  appName?: string;
  copyright?: string;
  year?: number;
  sections?: TorqFooterSection[];
  showSocialLinks?: boolean;
  socialLinks?: TorqFooterLink[];
  showBackToTop?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  appName: "Torq Design System",
  copyright: "",
  year: new Date().getFullYear(),
  sections: () => [],
  showSocialLinks: false,
  socialLinks: () => [],
  showBackToTop: true,
});

const emit = defineEmits<{
  (event: "link-click", link: TorqFooterLink): void;
  (event: "back-to-top"): void;
}>();

const slots = useSlots();

const currentYear = computed(() => props.year || new Date().getFullYear());

const copyrightText = computed(() => {
  if (props.copyright) return props.copyright;
  return `© ${currentYear.value} ${props.appName}. Todos os direitos reservados.`;
});

function handleLinkClick(link: TorqFooterLink) {
  emit("link-click", link);
}

function handleBackToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  emit("back-to-top");
}
</script>

<template>
  <footer
    class="torq-footer-base"
    data-component="torq-footer"
    role="contentinfo"
    aria-label="Rodapé"
  >
    <div class="torq-footer-container">
      <!-- Conteúdo Principal -->
      <div class="torq-footer-content">
        <!-- Seções de Links -->
        <div
          v-if="sections.length > 0 || slots.sections"
          class="torq-footer-sections"
        >
          <slot name="sections">
            <div
              v-for="section in sections"
              :key="section.id"
              class="torq-footer-section"
            >
              <h3 class="torq-footer-section-title">
                {{ section.title }}
              </h3>
              <ul class="torq-footer-links">
                <li
                  v-for="link in section.links"
                  :key="link.id"
                >
                  <a
                    v-if="link.href || link.external"
                    :href="link.href || link.to"
                    :target="link.external ? '_blank' : undefined"
                    :rel="link.external ? 'noopener noreferrer' : undefined"
                    class="torq-footer-link"
                    @click="handleLinkClick(link)"
                  >
                    <TorqIcon
                      v-if="link.icon"
                      :icon="link.icon"
                      size="16"
                      class="torq-footer-link-icon"
                    />
                    <span>{{ link.label }}</span>
                  </a>
                  <button
                    v-else
                    class="torq-footer-link"
                    @click="handleLinkClick(link)"
                  >
                    <TorqIcon
                      v-if="link.icon"
                      :icon="link.icon"
                      size="16"
                      class="torq-footer-link-icon"
                    />
                    <span>{{ link.label }}</span>
                  </button>
                </li>
              </ul>
            </div>
          </slot>
        </div>

        <!-- Slot para conteúdo customizado -->
        <div
          v-if="slots.default"
          class="torq-footer-custom"
        >
          <slot />
        </div>
      </div>

      <!-- Rodapé Inferior: Copyright e Links Sociais -->
      <div class="torq-footer-bottom">
        <div class="torq-footer-bottom-content">
          <!-- Copyright -->
          <div class="torq-footer-copyright">
            <slot name="copyright">
              <p class="torq-footer-copyright-text">
                {{ copyrightText }}
              </p>
            </slot>
          </div>

          <!-- Links Sociais -->
          <div
            v-if="showSocialLinks && socialLinks.length > 0"
            class="torq-footer-social"
          >
            <slot name="social">
              <a
                v-for="link in socialLinks"
                :key="link.id"
                :href="link.href || link.to"
                :target="link.external !== false ? '_blank' : undefined"
                :rel="link.external !== false ? 'noopener noreferrer' : undefined"
                class="torq-footer-social-link"
                :aria-label="link.label"
                @click="handleLinkClick(link)"
              >
                <TorqIcon
                  v-if="link.icon"
                  :icon="link.icon"
                  size="20"
                />
                <span v-else>{{ link.label }}</span>
              </a>
            </slot>
          </div>
        </div>

        <!-- Botão Voltar ao Topo -->
        <button
          v-if="showBackToTop"
          class="torq-footer-back-to-top"
          aria-label="Voltar ao topo"
          @click="handleBackToTop"
        >
          <TorqIcon
            icon="mdi:arrow-up"
            size="20"
          />
        </button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Footer base styles */
.torq-footer-base {
  background-color: var(--color-bg-surface-elevated);
  border-top: 1px solid var(--color-border-subtle);
  width: 100%;
  margin-top: auto;
}

.torq-footer-container {
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--spacing-4);
  padding-right: var(--spacing-4);
}

/* Conteúdo principal */
.torq-footer-content {
  padding-top: var(--spacing-4);
  padding-bottom: var(--spacing-4);
}

.torq-footer-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-4);
}

.torq-footer-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.torq-footer-section-title {
  color: var(--color-fg-strong);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-semibold);
  margin: 0;
  line-height: var(--line-height-tight);
}

.torq-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
}

.torq-footer-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  color: var(--color-fg-secondary); /* WCAG AAA: contraste 7:1 com --color-bg-surface-elevated */
  font-size: var(--text-sm);
  text-decoration: none;
  background: transparent;
  border: none;
  padding: var(--spacing-1_5) 0;
  cursor: pointer;
  transition: color 0.2s ease-in-out;
  text-align: left;
  border-radius: var(--radius-md);
}

.torq-footer-link:hover {
  color: var(--color-fg-strong);
}

.torq-footer-link:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  box-shadow: var(--shadow-focus-ring);
}

.torq-footer-link-icon {
  flex-shrink: 0;
  color: var(--color-fg-secondary); /* WCAG AAA: contraste 7:1 com --color-bg-surface-elevated */
}

.torq-footer-link:hover .torq-footer-link-icon {
  color: var(--color-fg-strong);
}

.torq-footer-custom {
  margin-top: var(--spacing-4);
}

/* Rodapé inferior */
.torq-footer-bottom {
  border-top: 1px solid var(--color-border-subtle);
  padding-top: var(--spacing-3);
  padding-bottom: var(--spacing-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex-wrap: wrap;
}

.torq-footer-bottom-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex: 1;
  flex-wrap: wrap;
}

.torq-footer-copyright {
  flex: 1;
  min-width: 200px;
}

.torq-footer-copyright-text {
  color: var(--color-fg-secondary); /* WCAG AAA: contraste 7:1 com --color-bg-surface-elevated */
  font-size: var(--text-xs);
  margin: 0;
  line-height: var(--line-height-normal);
}

.torq-footer-social {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
}

.torq-footer-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  color: var(--color-fg-secondary); /* WCAG AAA: contraste 7:1 com --color-bg-surface-elevated */
  border-radius: var(--radius-md);
  transition: all 0.2s ease-in-out;
  text-decoration: none;
}

.torq-footer-social-link:hover {
  color: var(--color-fg-strong);
  background-color: var(--color-bg-hover);
}

.torq-footer-social-link:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  box-shadow: var(--shadow-focus-ring);
}

/* Botão voltar ao topo */
.torq-footer-back-to-top {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: var(--color-fg-secondary); /* WCAG AAA: contraste 7:1 com --color-bg-subtle */
  background-color: var(--color-bg-subtle);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  flex-shrink: 0;
}

.torq-footer-back-to-top:hover {
  color: var(--color-fg-strong);
  background-color: var(--color-bg-hover);
  border-color: var(--color-border-strong);
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.torq-footer-back-to-top:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  box-shadow: var(--shadow-focus-ring);
}

.torq-footer-back-to-top:active {
  transform: translateY(0);
}

/* Responsividade */
@media (max-width: 768px) {
  .torq-footer-sections {
    grid-template-columns: 1fr;
    gap: var(--spacing-4);
  }

  .torq-footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }

  .torq-footer-bottom-content {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

  .torq-footer-copyright {
    width: 100%;
  }

  .torq-footer-social {
    width: 100%;
    justify-content: flex-start;
  }

  .torq-footer-back-to-top {
    align-self: flex-end;
  }
}
</style>
