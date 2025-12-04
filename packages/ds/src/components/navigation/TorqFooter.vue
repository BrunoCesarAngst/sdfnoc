<script setup lang="ts">
import { computed, useSlots } from "vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { footerRecipe } from "@/recipes/navigation/footer";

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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => footerRecipe());
const footerClasses = computed(() => recipe.value.footer.join(" "));
const containerClasses = computed(() => recipe.value.container.join(" "));
const contentClasses = computed(() => recipe.value.content.join(" "));
const sectionsClasses = computed(() => recipe.value.sections.join(" "));
const sectionClasses = computed(() => recipe.value.section.join(" "));
const sectionTitleClasses = computed(() => recipe.value.sectionTitle.join(" "));
const linksClasses = computed(() => recipe.value.links.join(" "));
const linkClasses = computed(() => recipe.value.link.join(" "));
const linkIconClasses = computed(() => recipe.value.linkIcon.join(" "));
const customClasses = computed(() => recipe.value.custom.join(" "));
const bottomClasses = computed(() => recipe.value.bottom.join(" "));
const bottomContentClasses = computed(() => recipe.value.bottomContent.join(" "));
const copyrightClasses = computed(() => recipe.value.copyright.join(" "));
const copyrightTextClasses = computed(() => recipe.value.copyrightText.join(" "));
const socialClasses = computed(() => recipe.value.social.join(" "));
const socialLinkClasses = computed(() => recipe.value.socialLink.join(" "));
const backToTopClasses = computed(() => recipe.value.backToTop.join(" "));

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
    :class="footerClasses"
    data-component="torq-footer"
    role="contentinfo"
    aria-label="Rodapé"
  >
    <div :class="containerClasses">
      <!-- Conteúdo Principal -->
      <div :class="contentClasses">
        <!-- Seções de Links -->
        <div
          v-if="sections.length > 0 || slots.sections"
          :class="sectionsClasses"
        >
          <slot name="sections">
            <div
              v-for="section in sections"
              :key="section.id"
              :class="sectionClasses"
            >
              <h3 :class="sectionTitleClasses">
                {{ section.title }}
              </h3>
              <ul :class="linksClasses">
                <li
                  v-for="link in section.links"
                  :key="link.id"
                >
                  <a
                    v-if="link.href || link.external"
                    :href="link.href || (typeof link.to === 'string' ? link.to : link.to?.path)"
                    :target="link.external ? '_blank' : undefined"
                    :rel="link.external ? 'noopener noreferrer' : undefined"
                    :class="linkClasses"
                    @click="handleLinkClick(link)"
                  >
                    <TorqIcon
                      v-if="link.icon"
                      :icon="link.icon"
                      size="16"
                      :class="linkIconClasses"
                    />
                    <span>{{ link.label }}</span>
                  </a>
                  <a
                    v-else-if="link.to"
                    :href="typeof link.to === 'string' ? link.to : link.to?.path || '#'"
                    :class="linkClasses"
                    @click.prevent="handleLinkClick(link)"
                  >
                    <TorqIcon
                      v-if="link.icon"
                      :icon="link.icon"
                      size="16"
                      :class="linkIconClasses"
                    />
                    <span>{{ link.label }}</span>
                  </a>
                  <button
                    v-else
                    :class="linkClasses"
                    @click="handleLinkClick(link)"
                  >
                    <TorqIcon
                      v-if="link.icon"
                      :icon="link.icon"
                      size="16"
                      :class="linkIconClasses"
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
          :class="customClasses"
        >
          <slot />
        </div>
      </div>

      <!-- Rodapé Inferior: Copyright e Links Sociais -->
      <div :class="bottomClasses">
        <div :class="bottomContentClasses">
          <!-- Copyright -->
          <div :class="copyrightClasses">
            <slot name="copyright">
              <p :class="copyrightTextClasses">
                {{ copyrightText }}
              </p>
            </slot>
          </div>

          <!-- Links Sociais -->
          <div
            v-if="showSocialLinks && socialLinks.length > 0"
            :class="socialClasses"
          >
            <slot name="social">
              <a
                v-for="link in socialLinks"
                :key="link.id"
                :href="link.href || (typeof link.to === 'string' ? link.to : link.to?.path) || '#'"
                :target="link.external !== false ? '_blank' : undefined"
                :rel="link.external !== false ? 'noopener noreferrer' : undefined"
                :class="socialLinkClasses"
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
          :class="backToTopClasses"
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
/*
 * Estilos responsivos que não podem ser expressos via classes Tailwind
 * A maioria dos estilos vem do recipe via tokens semânticos
 */
@media (max-width: 768px) {
  /* Seções empilhadas em mobile */
  .sections-mobile {
    grid-template-columns: 1fr !important;
  }

  /* Bottom em coluna no mobile */
  .bottom-mobile {
    flex-direction: column;
    align-items: flex-start;
  }

  .bottom-content-mobile {
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

  .copyright-mobile {
    width: 100%;
  }

  .social-mobile {
    width: 100%;
    justify-content: flex-start;
  }

  .back-to-top-mobile {
    align-self: flex-end;
  }
}
</style>
