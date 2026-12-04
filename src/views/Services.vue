<template>
  <!-- overflow-x is clip, not hidden. `hidden` computes overflow-y to auto and
       turns this wrapper into a scroll container. On a phone the touch is
       captured by that container, which has nothing left to scroll, so the
       page feels locked. clip still cuts sideways bleed without a scrollport. -->
  <div
    ref="root"
    class="lip-landing relative min-h-screen text-slate-300 antialiased overflow-x-clip selection:bg-brand-500 selection:text-white"
  >
    <!-- Floating background orbs -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <div class="absolute top-[-10%] left-[-10%] w-96 h-96 bg-brand-600/20 rounded-full blur-[120px] animate-float"></div>
      <div class="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-float-delayed"></div>
    </div>

    <!-- Site nav (shared across the Academy pages) -->
    <AcademyNav />

    <main>
      <!-- Hero -->
      <section class="relative z-10 pt-28 md:pt-40 pb-12 md:pb-20 px-4 sm:px-6">
        <div class="max-w-5xl mx-auto text-center">
          <div class="reveal inline-flex items-center justify-center gap-2 max-w-full px-4 py-2 rounded-full glass border border-brand-500/20 bg-brand-500/5 text-brand-300 text-xs sm:text-sm font-medium text-center mb-6 md:mb-8">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Lip Services
          </div>

          <h1 class="reveal text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto" style="transition-delay: 100ms">
            We build your project, protect your website, and <span class="text-gradient">train tech talent.</span>
          </h1>

          <p class="reveal text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-6 md:mb-10 leading-relaxed" style="transition-delay: 200ms">
            Lip (Learning Intelligence Platform) helps companies and students in three ways. We turn business ideas into real websites and products. Through Lip Security, we protect existing websites and digital footprints, only with written authorisation. Through Lip Academy, we train students in tech skills and help place them in rewarded internships.
          </p>

          <div class="reveal flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4" style="transition-delay: 300ms">
            <template v-for="action in actions" :key="action.label">
              <a
                v-if="action.href"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
                class="cta"
                :class="action.primary ? 'cta-primary' : 'cta-ghost'"
                :aria-label="`${action.label} on WhatsApp`"
              >
                {{ action.label }}
                <ArrowRight v-if="action.primary" class="w-5 h-5" aria-hidden="true" />
              </a>
              <router-link
                v-else
                :to="action.to"
                class="cta cta-ghost"
              >
                {{ action.label }}
              </router-link>
            </template>
          </div>
        </div>
      </section>

      <!-- Three pillars -->
      <section class="relative z-10 py-12 md:py-20 px-4 sm:px-6">
        <div class="max-w-6xl mx-auto">
          <div class="text-center mb-10 md:mb-16 reveal">
            <h2 class="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4">Three ways to work with Lip</h2>
            <p class="text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Tell us whether you need something new built, an existing site protected, training, or a mix, and we'll guide you to the next step.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <article
              v-for="(pillar, i) in pillars"
              :key="pillar.title"
              class="reveal glass-card rounded-3xl p-6 sm:p-8 flex flex-col"
              :style="i ? { transitionDelay: `${i * 100}ms` } : null"
            >
              <div class="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center mb-5">
                <component :is="pillar.icon" class="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 class="text-xl sm:text-2xl font-bold text-white mb-4 leading-snug">{{ pillar.title }}</h3>
              <p class="text-slate-400 leading-relaxed mb-5">{{ pillar.body }}</p>
              <ul v-if="pillar.points.length" class="space-y-3 mb-5">
                <li v-for="item in pillar.points" :key="item" class="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                  <Check class="w-4 h-4 mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
                  <span>{{ item }}</span>
                </li>
              </ul>
              <p v-if="pillar.note" class="text-sm text-slate-300 leading-relaxed border-l-2 border-brand-400/70 pl-3 mb-6">
                {{ pillar.note }}
              </p>
              <p v-else-if="pillar.tracks" class="text-sm text-slate-300 leading-relaxed mb-6">
                {{ pillar.tracks }}
              </p>
              <a
                v-if="pillar.action.href"
                :href="pillar.action.href"
                target="_blank"
                rel="noopener noreferrer"
                class="cta cta-block mt-auto"
                :class="pillar.action.primary ? 'cta-primary' : 'cta-ghost'"
                :aria-label="`${pillar.action.label} on WhatsApp`"
              >
                {{ pillar.action.label }}
              </a>
              <router-link
                v-else
                :to="pillar.action.to"
                class="cta cta-block cta-ghost mt-auto"
              >
                {{ pillar.action.label }}
              </router-link>
            </article>
          </div>
        </div>
      </section>

      <!-- How it works -->
      <section class="relative z-10 py-16 md:py-24 px-4 sm:px-6 border-y border-white/5 bg-white/[0.01]">
        <div class="max-w-6xl mx-auto">
          <h2 class="reveal text-2xl sm:text-3xl md:text-5xl font-bold text-white text-center mb-10 md:mb-16">How it works</h2>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <article
              v-for="(process, i) in processes"
              :key="process.title"
              class="reveal glass-card rounded-3xl p-6 sm:p-8"
              :style="i ? { transitionDelay: `${i * 100}ms` } : null"
            >
              <h3 class="text-xl font-bold text-white mb-5">{{ process.title }}</h3>
              <ol class="steps">
                <li v-for="step in process.steps" :key="step">{{ step }}</li>
              </ol>
            </article>
          </div>
        </div>
      </section>

      <!-- Why Lip -->
      <section class="relative z-10 py-16 md:py-24 px-4 sm:px-6">
        <div class="max-w-3xl mx-auto">
          <h2 class="reveal text-2xl sm:text-3xl md:text-5xl font-bold text-white text-center mb-8 md:mb-12">Why Lip</h2>
          <ul class="reveal glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <li v-for="reason in reasons" :key="reason" class="flex items-start gap-3 text-slate-300 leading-relaxed">
              <Check class="w-5 h-5 mt-0.5 shrink-0 text-brand-400" aria-hidden="true" />
              <span>{{ reason }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- FAQ -->
      <section id="faq" class="relative z-10 py-16 md:py-24 px-4 sm:px-6 border-t border-white/5">
        <div class="max-w-3xl mx-auto">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-8 md:mb-12 reveal">Frequently asked questions</h2>

          <div class="space-y-4 reveal">
            <div v-for="(item, i) in faqs" :key="item.q" class="glass-card faq-item rounded-2xl overflow-hidden">
              <button
                type="button"
                class="w-full px-4 sm:px-6 py-4 sm:py-5 gap-4 text-left flex justify-between items-center text-white font-semibold hover:bg-white/5 transition-colors"
                :aria-expanded="openFaq === i"
                @click="toggleFaq(i)"
              >
                {{ item.q }}
                <ChevronDown
                  class="w-5 h-5 shrink-0 transition-transform duration-300"
                  :style="{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }"
                />
              </button>
              <div v-show="openFaq === i" class="px-4 sm:px-6 pb-5 text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                <p>{{ item.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Final CTA -->
      <section class="relative z-10 py-20 md:py-32 px-4 sm:px-6 text-center">
        <div class="absolute inset-0 bg-gradient-to-t from-brand-900/20 to-transparent pointer-events-none"></div>
        <div class="max-w-3xl mx-auto reveal">
          <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">Ready to build, protect, or train?</h2>
          <p class="text-base sm:text-xl text-slate-400 mb-8 md:mb-10 leading-relaxed">
            Send a short message about your idea, your website, or the track you want to join, and we'll reply with the next step. No pressure, no jargon.
          </p>
          <div class="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
            <template v-for="action in actions" :key="`close-${action.label}`">
              <a
                v-if="action.href"
                :href="action.href"
                target="_blank"
                rel="noopener noreferrer"
                class="cta"
                :class="action.primary ? 'cta-primary' : 'cta-ghost'"
                :aria-label="`${action.label} on WhatsApp`"
              >
                {{ action.label }}
                <ArrowRight v-if="action.primary" class="w-5 h-5" aria-hidden="true" />
              </a>
              <router-link
                v-else
                :to="action.to"
                class="cta cta-ghost"
              >
                {{ action.label }}
              </router-link>
            </template>
          </div>
        </div>
      </section>
    </main>

    <footer class="relative z-10 border-t border-white/5 py-10 md:py-12 px-4 sm:px-6 text-center text-slate-500 text-sm">
      <p>Lip, Learning Intelligence Platform. Build. Protect. Train.</p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ArrowRight, Check, ChevronDown, Code2, GraduationCap, Shield } from 'lucide-vue-next'
import AcademyNav from '../components/AcademyNav.vue'
import { APPLY_URL } from '../constants/academy'

/* ---------------- WhatsApp ---------------- */
// 08076789825 in international format (Nigeria +234, leading 0 dropped).
const WHATSAPP_NUMBER = '2348076789825'
const whatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

const projectAction = {
  label: 'Start a project',
  href: whatsappLink("Hi, I'd like to start a project with Lip."),
  primary: true,
}
const securityAction = {
  label: 'Request a security assessment',
  href: whatsappLink("Hi, I'd like to request a security assessment from Lip Security."),
  primary: false,
}
const academyAction = {
  label: 'Apply to Lip Academy',
  to: APPLY_URL,
  primary: false,
}
const actions = [projectAction, securityAction, academyAction]

const pillars = [
  {
    icon: Code2,
    title: 'Build. Turn an idea into a real project.',
    body: "You have a business idea, a product to launch, or a website that doesn't exist yet. We design and build it with you, so the idea becomes something customers can actually use.",
    points: [
      'Websites and web applications',
      'Digital products and tools for your business',
      'New features on something you already run',
    ],
    note: "We build with security in mind from day one, so you're not patching basics after launch.",
    action: projectAction,
  },
  {
    icon: Shield,
    title: 'Secure. Protect the website you already have.',
    body: 'Lip Security helps you find and fix weaknesses in your website and digital footprint.',
    points: [
      'Website and web app security assessment, within a scope you approve in writing',
      'Digital footprint review: what anyone outside can see about your business',
      'A plain-language report ranked by what to fix first, then a re-test after fixes',
    ],
    note: 'We never test anything without your written permission.',
    action: securityAction,
  },
  {
    icon: GraduationCap,
    title: 'Train. Learn the skill, then step into real work.',
    body: 'Lip Academy trains students in in-demand tech skills and connects them with rewarded internships through partner companies. You learn by building projects you can show, then take the next step into real work.',
    points: [],
    tracks: 'Tracks: Frontend, Backend, Data, Product Design, AI Engineering, Mobile, Cloud / DevOps, Cybersecurity, and Business & Communication.',
    action: academyAction,
  },
]

const processes = [
  {
    title: 'Build',
    steps: [
      'Tell us the idea and what success looks like.',
      'We agree the scope, timeline and approach in writing.',
      'We design and build, and you review as we go.',
      'We refine, then hand over a working project.',
    ],
  },
  {
    title: 'Secure',
    steps: [
      'A conversation about your business and what you want protected.',
      'Scope and written authorisation. We never test without this.',
      'Assessment, carried out carefully, without disrupting your business.',
      'A clear report and a walkthrough of what to fix first.',
      'Fix support and a re-test to confirm the gaps are closed.',
    ],
  },
  {
    title: 'Train',
    steps: [
      'Choose a track, or talk to us if you are unsure.',
      'Learn by building real projects, not just theory.',
      'Finish with work you can show an employer.',
      'Step into a rewarded internship through our partner companies where a match is available.',
    ],
  },
]

const reasons = [
  "One team for build, security and training, so you're not starting from zero with a new vendor for each need.",
  "Security work that's authorised and ethical: written permission first, always, and reports in plain language.",
  'Projects built with security in mind from day one.',
  'Training aimed at real work: skills, a portfolio, and a path toward internships.',
  'We work with businesses and students across Nigeria, including Lagos, and remote teams.',
]

const faqs = [
  {
    q: 'What does Lip do?',
    a: 'Lip is the Learning Intelligence Platform. We build digital projects for businesses, protect existing websites through Lip Security, and train students at Lip Academy for rewarded internships.',
  },
  {
    q: 'Do you need my permission before testing my website?',
    a: 'Yes. Lip Security only tests systems you own or are authorised to test, and only after the scope is agreed in writing.',
  },
  {
    q: 'Can you build a new site and secure one I already have?',
    a: "Yes. Tell us what you need, a new project, protection for an existing site, or both, and we'll propose the next step.",
  },
  {
    q: 'Who is Lip Academy for?',
    a: 'Beginners, graduates and career switchers who want practical tech skills and a path toward real internship experience.',
  },
  {
    q: 'Where is Lip based?',
    a: 'We work with businesses and students in Nigeria, including Lagos, and we can work with remote teams.',
  },
]

/* ---------------- Behaviour ---------------- */
const root = ref(null)
const openFaq = ref(null)
const toggleFaq = (i) => { openFaq.value = openFaq.value === i ? null : i }

// Scroll-reveal: add .active the first time an element enters the viewport.
let observer = null
onMounted(() => {
  const els = root.value ? root.value.querySelectorAll('.reveal') : []
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('active'))
    return
  }
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 },
  )
  els.forEach((el) => observer.observe(el))
})
onBeforeUnmount(() => observer && observer.disconnect())
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
</style>

<style scoped>
/* The shared AcademyNav reads these tokens from an ancestor (.boi-page /
   .boi-academy normally provide them), so this page supplies the same set. */
.lip-landing {
  --ink: #0E1C14;
  --gold: #D2A63B;
  --paper: #F6F4EC;
  --paper-dim: rgba(246, 244, 236, 0.78);
  --ease-calm: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);

  font-family: 'Plus Jakarta Sans', sans-serif;
  background-color: #020617;
  background-image:
    radial-gradient(at 0% 0%, rgba(244, 63, 94, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 0%, rgba(236, 72, 153, 0.15) 0px, transparent 50%),
    radial-gradient(at 100% 100%, rgba(244, 63, 94, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(236, 72, 153, 0.1) 0px, transparent 50%);
}
/* Preflight/global rules shouldn't recolour links inside the page. */
.lip-landing a { color: inherit; text-decoration: none; }

/* The floating mobile bar covers the last screenful. Clear it so the footer
   line stays readable; desktop has no bottom bar. */
@media (max-width: 780px) {
  .lip-landing {
    padding-bottom: calc(96px + env(safe-area-inset-bottom));
  }
}

/* Scroll reveal */
.reveal {
  opacity: 0;
  transform: translateY(40px);
  transition: all 0.9s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.active {
  opacity: 1;
  transform: translateY(0);
}

/* Gradient headline text */
.text-gradient {
  background: linear-gradient(135deg, #ffffff 0%, #fda4af 50%, #f43f5e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glass surfaces */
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
@media (hover: hover) {
  .glass-card:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(244, 63, 94, 0.4);
    transform: translateY(-8px);
    box-shadow: 0 25px 50px -12px rgba(244, 63, 94, 0.15);
  }
  /* An open accordion should not jump upward when the pointer is over it. */
  .faq-item.glass-card:hover {
    transform: none;
  }
}

/* Shared call-to-action buttons. Primary keeps the shimmer treatment. */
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
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}
@media (min-width: 640px) {
  .cta { width: auto; }
  .cta-block { width: 100%; }
}
.cta-primary {
  color: #fff;
  box-shadow: 0 0 40px -10px rgba(244, 63, 94, 0.5);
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
/* .lip-landing a { color: inherit } outranks a single class, so set the
   button colour on the combined selector or the label stays slate. */
.lip-landing a.cta-primary,
.lip-landing a.cta-ghost {
  color: #fff;
}
@media (max-width: 639px) {
  .cta { padding: 12px 18px; }
}
.lip-landing a:focus-visible,
.lip-landing button:focus-visible {
  outline: 2px solid #fda4af;
  outline-offset: 3px;
}

/* Shimmer button */
.btn-shimmer,
.cta-primary {
  background: linear-gradient(90deg, #e11d48 0%, #f43f5e 50%, #e11d48 100%);
  background-size: 200% 100%;
  animation: shimmer 3s linear infinite;
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* Numbered process steps. The global reset clears list padding, so the
   counter lives on the item rather than the browser's default marker. */
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  counter-reset: step;
}
.steps li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  color: #cbd5e1;
  font-size: 0.95rem;
  line-height: 1.55;
}
.steps li::before {
  counter-increment: step;
  content: counter(step);
  flex: none;
  width: 1.65rem;
  height: 1.65rem;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-size: 12px;
  font-weight: 700;
  color: #fda4af;
  background: rgba(244, 63, 94, 0.12);
}

@media (prefers-reduced-motion: reduce) {
  .reveal { transition: none; }
  .btn-shimmer, .cta-primary { animation: none; }
}
</style>
