<template>
  <!-- overflow-x is clip, not hidden. `hidden` computes overflow-y to auto and
       turns this wrapper into a scroll container that traps mobile swipes. -->
  <div
    ref="root"
    class="lip-landing relative min-h-screen text-slate-300 antialiased overflow-x-clip selection:bg-brand-500 selection:text-white"
  >
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div class="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand-600/20 rounded-full blur-[120px] animate-float"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-float-delayed"></div>
    </div>

    <AcademyNav />

    <main>
      <section class="hero relative z-10 pt-24 md:pt-40 pb-8 md:pb-16 px-4 sm:px-6">
        <div class="max-w-3xl mx-auto text-center">
          <div class="reveal inline-flex items-center justify-center gap-2 max-w-full px-4 py-2 rounded-full glass border border-brand-500/20 bg-brand-500/5 text-brand-300 text-xs sm:text-sm font-medium text-center mb-5 md:mb-8">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Lip Academy FAQ
          </div>

          <h1 class="reveal text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08] mb-4 md:mb-6" style="transition-delay: 100ms">
            Questions students and <span class="text-gradient">businesses ask</span>
          </h1>

          <p class="reveal text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-6 md:mb-10 leading-snug" style="transition-delay: 200ms">
            Straight answers about Lip Academy, our courses in Port Harcourt and online, registration, career support, and how companies can partner with Lip.
          </p>

          <div class="reveal flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4" style="transition-delay: 300ms">
            <router-link :to="APPLY_URL" class="cta cta-primary">
              Register for a cohort
              <ArrowRight class="w-5 h-5" aria-hidden="true" />
            </router-link>
            <a
              :href="CONTACT.whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="cta cta-ghost"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section class="relative z-10 pb-16 md:pb-24 px-4 sm:px-6" aria-labelledby="faq-heading">
        <div class="max-w-3xl mx-auto">
          <h2 id="faq-heading" class="sr-only">Frequently asked questions</h2>

          <!-- Native details/summary keeps every answer in the HTML DOM, even
               when collapsed, so crawlers and assistive tech can read the Q&As. -->
          <div class="space-y-4">
            <details
              v-for="(item, i) in FAQ_ITEMS"
              :key="item.id"
              class="faq-item glass-card rounded-2xl overflow-hidden reveal"
              :open="i === 0"
              :style="i ? { transitionDelay: `${Math.min(i, 4) * 80}ms` } : null"
            >
              <summary
                class="w-full px-4 sm:px-6 py-4 sm:py-5 gap-4 text-left flex justify-between items-center text-white font-semibold hover:bg-white/5 transition-colors cursor-pointer"
              >
                <span>{{ item.q }}</span>
                <ChevronDown class="faq-chevron w-5 h-5 shrink-0 transition-transform duration-300" aria-hidden="true" />
              </summary>
              <div class="px-4 sm:px-6 pb-5 text-slate-400 text-sm sm:text-base leading-relaxed border-t border-white/5 pt-4">
                <p>{{ item.a }}</p>
                <p v-if="item.links?.length" class="faq-links mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  <template v-for="link in item.links" :key="link.label">
                    <a
                      v-if="link.href"
                      :href="link.href"
                      :target="link.external ? '_blank' : undefined"
                      :rel="link.external ? 'noopener noreferrer' : undefined"
                      class="faq-inline-link"
                    >
                      {{ link.label }}
                    </a>
                    <router-link v-else :to="link.to" class="faq-inline-link">
                      {{ link.label }}
                    </router-link>
                  </template>
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section class="relative z-10 py-16 md:py-24 px-4 sm:px-6 text-center border-t border-white/5">
        <div class="absolute inset-0 bg-gradient-to-t from-brand-900/20 to-transparent pointer-events-none"></div>
        <div class="max-w-3xl mx-auto reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Ready to join the next cohort?</h2>
          <p class="text-base sm:text-xl text-slate-400 mb-6 md:mb-10 leading-snug">
            Apply on the registration page, or message Lip Academy if you still have a question.
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <router-link :to="APPLY_URL" class="cta cta-primary">
              Go to registration
              <ArrowRight class="w-5 h-5" aria-hidden="true" />
            </router-link>
            <router-link to="/services" class="cta cta-ghost">See Lip services</router-link>
          </div>
        </div>
      </section>
    </main>

    <footer class="relative z-10 border-t border-white/5 py-10 md:py-12 px-4 sm:px-6 text-center text-slate-500 text-sm">
      <p class="mb-3">Lip Academy · Learning Intelligence Platform · Port Harcourt, Nigeria</p>
      <nav class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2" aria-label="Footer">
        <router-link to="/" class="hover:text-white transition-colors">Home</router-link>
        <router-link to="/faq" class="hover:text-white transition-colors">FAQ</router-link>
        <router-link to="/registration" class="hover:text-white transition-colors">Registration</router-link>
        <router-link to="/services" class="hover:text-white transition-colors">Services</router-link>
        <router-link to="/job-offer" class="hover:text-white transition-colors">Job offers</router-link>
        <a :href="`mailto:${CONTACT.email}`" class="hover:text-white transition-colors">{{ CONTACT.email }}</a>
      </nav>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { ArrowRight, ChevronDown } from "lucide-vue-next";
import AcademyNav from "../components/AcademyNav.vue";
import { APPLY_URL } from "../constants/academy";
import {
  CONTACT,
  FAQ_ITEMS,
  educationalOrganizationJsonLd,
  faqPageJsonLd,
} from "../constants/faq";

const JSON_LD_ID = "lip-faq-jsonld";

function upsertJsonLd() {
  let el = document.getElementById(JSON_LD_ID);
  if (!el) {
    el = document.createElement("script");
    el.id = JSON_LD_ID;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify([
    educationalOrganizationJsonLd(),
    faqPageJsonLd(),
  ]);
}

function removeJsonLd() {
  document.getElementById(JSON_LD_ID)?.remove();
}

const root = ref(null);
let observer = null;

onMounted(() => {
  upsertJsonLd();

  const els = root.value ? root.value.querySelectorAll(".reveal") : [];
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("active"));
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  els.forEach((el) => observer.observe(el));
});

onBeforeUnmount(() => {
  observer && observer.disconnect();
  removeJsonLd();
});
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap");
</style>

<style scoped>
.lip-landing {
  --ink: #0e1c14;
  --gold: #d2a63b;
  --paper: #f6f4ec;
  --paper-dim: rgba(246, 244, 236, 0.78);
  --ease-calm: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  font-family: "Plus Jakarta Sans", sans-serif;
  background-color: #020617;
  background-image:
    radial-gradient(at 0% 0%, rgba(244, 63, 94, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 0%, rgba(236, 72, 153, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(244, 63, 94, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(236, 72, 153, 0.1) 0px, transparent 50%);
}
.lip-landing a {
  color: inherit;
  text-decoration: none;
}

@media (max-width: 780px) {
  .lip-landing {
    padding-bottom: calc(96px + env(safe-area-inset-bottom));
  }
}

.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

.text-gradient {
  background: linear-gradient(135deg, #ffffff 0%, #fda4af 50%, #f43f5e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.06);
}
.glass-card {
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.faq-item summary {
  list-style: none;
}
.faq-item summary::-webkit-details-marker {
  display: none;
}
.faq-item[open] .faq-chevron {
  transform: rotate(180deg);
}

.faq-inline-link {
  color: #fda4af;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.faq-inline-link:hover {
  color: #fff;
}

.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 15px;
  line-height: 1.3;
  text-align: center;
  transition:
    transform 0.2s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.2s ease,
    background 0.2s ease,
    border-color 0.2s ease;
}
@media (min-width: 640px) {
  .cta {
    width: auto;
  }
}
.cta-primary {
  color: #fff;
  box-shadow: 0 0 40px -10px rgba(244, 63, 94, 0.5);
  background: linear-gradient(90deg, #e11d48 0%, #f43f5e 50%, #e11d48 100%);
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}
.cta-primary:hover {
  transform: scale(1.03);
  box-shadow: 0 0 60px -10px rgba(244, 63, 94, 0.7);
}
.cta-ghost {
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #fff;
  background: rgba(255, 255, 255, 0.03);
}
.cta-ghost:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.28);
}
.lip-landing a.cta-primary,
.lip-landing a.cta-ghost {
  color: #fff;
}
@media (max-width: 639px) {
  .cta {
    padding: 12px 18px;
  }
}
.lip-landing a:focus-visible,
.lip-landing button:focus-visible,
.lip-landing summary:focus-visible {
  outline: 2px solid #fda4af;
  outline-offset: 3px;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    transition: none;
  }
  .cta-primary {
    animation: none;
  }
}
</style>
