<template>
  <div class="course-detail">
    <AcademyNav />

    <main v-if="course" class="detail-main">
      <p class="detail-back">
        <router-link to="/#courses">Back to all courses</router-link>
      </p>

      <header class="detail-hero">
        <p class="detail-kicker">Lip Academy course</p>
        <h1>{{ course.name }}</h1>
        <p class="detail-summary">{{ course.summary }}</p>
        <div class="detail-price-row">
          <div>
            <p class="detail-price">{{ formatNaira(course.price) }}</p>
            <p class="detail-price-note">
              Suggested tuition
              <span v-if="course.priceNote">. {{ course.priceNote }}</span>
            </p>
            <p class="detail-fee">Registration fee {{ formatNaira(course.registrationFee) }}, paid separately.</p>
          </div>
          <router-link :to="course.enrollTo" class="detail-enroll">Enroll</router-link>
        </div>
        <ul class="detail-facts">
          <li><strong>Duration</strong> {{ course.durationLabel }}</li>
          <li><strong>Level</strong> {{ course.level }}</li>
          <li><strong>Mode</strong> {{ course.mode }}</li>
        </ul>
      </header>

      <section class="detail-block">
        <h2>Overview</h2>
        <p>{{ course.overview }}</p>
      </section>

      <section class="detail-block">
        <h2>Who it is for</h2>
        <p>{{ course.audience }}</p>
      </section>

      <section class="detail-block">
        <h2>What you will learn</h2>
        <ul>
          <li v-for="item in course.outcomes" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section class="detail-block">
        <h2>Curriculum by week</h2>
        <ol class="detail-weeks">
          <li v-for="item in course.curriculum" :key="item.week">
            <p class="week-label">Week {{ item.week }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.topics }}</p>
          </li>
        </ol>
      </section>

      <section class="detail-block">
        <h2>Tools</h2>
        <ul class="tool-list">
          <li v-for="tool in course.tools" :key="tool">{{ tool }}</li>
        </ul>
      </section>

      <section class="detail-block">
        <h2>Outcomes and certificate</h2>
        <p>{{ course.certificate }}</p>
        <ul>
          <li v-for="item in course.outcomes" :key="'out-' + item">{{ item }}</li>
        </ul>
      </section>

      <section class="detail-cta">
        <p>Ready to join {{ course.name }}?</p>
        <router-link :to="course.enrollTo" class="detail-enroll">Enroll in this course</router-link>
      </section>
    </main>

    <main v-else class="detail-main">
      <h1>Course not found</h1>
      <p>That course is not in the Lip Academy catalog.</p>
      <router-link to="/#courses">See all courses</router-link>
    </main>
  </div>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import AcademyNav from '../components/AcademyNav.vue'
import { formatNaira, getCourseBySlug } from '../constants/courseCatalog'

const route = useRoute()
const course = computed(() => getCourseBySlug(route.params.slug))

watch(
  course,
  (value) => {
    if (!value) {
      document.title = 'Course not found | Lip Academy'
      return
    }
    document.title = value.name + ' | Lip Academy'
  },
  { immediate: true },
)
</script>

<style scoped>
.course-detail {
  min-height: 100vh;
  overflow-x: clip;
  background: #0E1C14;
  color: #F6F4EC;
  font-family: Inter, sans-serif;
}
.detail-main {
  max-width: 860px;
  margin: 0 auto;
  padding: 108px 20px 120px;
}
.detail-back a,
.detail-main a {
  color: #F0D488;
}
.detail-kicker {
  margin: 18px 0 8px;
  color: #D2A63B;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-size: 12px;
}
.detail-hero h1 {
  margin: 0 0 12px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(32px, 6vw, 52px);
  line-height: 1.1;
}
.detail-summary {
  margin: 0 0 22px;
  color: rgba(246, 244, 236, 0.82);
  line-height: 1.65;
  font-size: 18px;
}
.detail-price-row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 18px;
  border: 1px solid rgba(210, 166, 59, 0.35);
  border-radius: 18px;
  background: rgba(7, 20, 13, 0.7);
}
.detail-price {
  margin: 0;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 36px;
  color: #D2A63B;
  font-weight: 700;
}
.detail-price-note,
.detail-fee {
  margin: 4px 0 0;
  color: rgba(246, 244, 236, 0.75);
  font-size: 14px;
}
.detail-enroll {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #D2A63B;
  color: #0E1C14 !important;
  text-decoration: none;
  border-radius: 999px;
  padding: 12px 22px;
  font-weight: 700;
  white-space: nowrap;
}
.detail-facts {
  list-style: none;
  padding: 0;
  margin: 18px 0 0;
  display: grid;
  gap: 8px;
}
.detail-facts li {
  color: rgba(246, 244, 236, 0.86);
  line-height: 1.5;
}
.detail-block {
  margin-top: 36px;
}
.detail-block h2 {
  margin: 0 0 10px;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 24px;
}
.detail-block p,
.detail-block li {
  color: rgba(246, 244, 236, 0.82);
  line-height: 1.65;
}
.detail-weeks {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 12px;
}
.detail-weeks li {
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(246, 244, 236, 0.04);
  border: 1px solid rgba(246, 244, 236, 0.08);
}
.week-label {
  margin: 0 0 4px;
  color: #D2A63B !important;
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.detail-weeks h3 {
  margin: 0 0 6px;
  font-size: 18px;
}
.detail-weeks p:last-child { margin: 0; }
.tool-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  padding: 0;
}
.tool-list li {
  padding: 8px 12px;
  border-radius: 999px;
  border: 1px solid rgba(210, 166, 59, 0.3);
}
.detail-cta {
  margin-top: 40px;
  padding: 22px;
  border-radius: 18px;
  background: rgba(210, 166, 59, 0.1);
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
}
@media (max-width: 780px) {
  .detail-main { padding: 96px 16px calc(120px + env(safe-area-inset-bottom)); }
  .detail-price-row,
  .detail-cta {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
