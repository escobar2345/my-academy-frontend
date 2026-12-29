import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Process from "../views/MainView.vue";
import SimulationView from "../views/SimulationView.vue";
import SimulationRunView from "../views/SimulationRunView.vue";
import ReportView from "../views/ReportView.vue";
import InteractionView from "../views/InteractionView.vue";
import BoiRsuPage from "../views/BoiRsuPage.vue";
import BoiAcademy from "../views/BoiAcademy.vue";
import CourseDetail from "../views/CourseDetail.vue";
import Classroom from "../views/Classroom.vue";
import Workspace from "../views/Workspace.vue";
import JobOffer from "../views/JobOffer.vue";
import Internet from "../views/Internet.vue";
import Membership from "../views/Membership.vue";
import Partners from "../views/Partners.vue";
import Services from "../views/Services.vue";
import Faq from "../views/Faq.vue";
import Login from "../views/Login.vue";
import StudentDashboard from "../../boi-school/studentdashboard.vue";
import RoadmapPage from "../../boi-school/roadmap.vue";
import Registration from "../../boi-school/registration.vue";
import AdminGate from "../views/school-portal/AdminGate.vue";
import TeacherPage from "../views/school-portal/TeacherPage.vue";
import TeacherClassroomGate from "../views/school-portal/TeacherClassroomGate.vue";
import PartnerPage from "../views/school-portal/PartnerPage.vue";

const routes = [
  {
    path: "/",
    name: "BoiAcademy",
    component: BoiAcademy,
    // The tour answers to several paths. They are aliases (not separate named
    // routes) on purpose: an alias keeps route.name === 'BoiAcademy', which is
    // how AcademyNav knows "you are already on the tour" no matter which URL
    // you arrived by. TOUR_URL in constants/academy.js points at /academy.
    alias: ["/academy", "/BoiAcademy", "/boiacademy", "/boi-academy"],
    meta: {
      title: "Lip Academy | Protect, Build, and Train",
      description:
        "Lip Academy protects businesses with cybersecurity, builds digital products in 24 hours, and trains tech talent. See every course, description, and Naira tuition.",
    },
  },
  {
    path: "/courses/:slug",
    name: "CourseDetail",
    component: CourseDetail,
    meta: {
      title: "Lip Academy Course",
      description:
        "Course overview, weekly curriculum, duration, mode, tools, outcomes, certificate, and Naira tuition at Lip Academy.",
    },
  },
  {
    path: "/process/:projectId",
    name: "Process",
    component: Process,
    props: true,
  },
  {
    path: "/simulation/:simulationId",
    name: "Simulation",
    component: SimulationView,
    props: true,
  },
  {
    path: "/simulation/:simulationId/start",
    name: "SimulationRun",
    component: SimulationRunView,
    props: true,
  },
  {
    path: "/report/:reportId",
    name: "Report",
    component: ReportView,
    props: true,
  },
  {
    path: "/interaction/:reportId",
    name: "Interaction",
    component: InteractionView,
    props: true,
  },
  {
    path: "/boirsu",
    name: "BoiRsuPage",
    component: BoiRsuPage,
  },
  // Registration / enrollment form. ACADEMY_URL ("Academy" in the nav) points
  // here ΓÇö clicking Academy means "I want to join", not "show me the tour".
  {
    path: "/registration",
    name: "Registration",
    component: Registration,
  },
  // AI Automation class registration. Same form component as /registration;
  // the page locks the course and Grok Bot payment from this path or from
  // /registration?course=ai-automation.
  {
    path: "/registration/ai-automation",
    name: "AiAutomationRegistration",
    component: Registration,
  },
  // Marketing pages the nav links to. Without these the nav links resolved to
  // no route and rendered a blank page.
  {
    path: "/workspace",
    name: "Workspace",
    component: Workspace,
  },
  {
    path: "/job-offer",
    name: "JobOffer",
    component: JobOffer,
    meta: {
      title: "Lip Career Opportunities | Tech Jobs & Internships",
    },
  },
  {
    path: "/internet",
    name: "Internet",
    component: Internet,
  },
  {
    path: "/membership",
    name: "Membership",
    component: Membership,
  },
  // Services (build, security, training). SERVICES_URL in constants/academy.js
  // points here. /tech-team is the previous URL; keep the name so any
  // router.push({ name: "TechTeam" }) still resolves, then redirect.
  {
    path: "/services",
    name: "Services",
    component: Services,
    meta: {
      title: "Lip Services | Build, Security & Training",
      description:
        "Lip in Nigeria builds business websites, protects existing sites with authorised security assessments, and trains students for rewarded internships.",
    },
  },
  {
    path: "/faq",
    name: "Faq",
    component: Faq,
    meta: {
      title: "Lip Academy FAQ | Courses, Registration & Contact",
      description:
        "Answers about Lip Academy (Learning Intelligence Platform) in Port Harcourt, Nigeria: courses, who can join, cohort registration, job placement, Lip Security, and contact details.",
    },
  },
  {
    path: "/tech-team",
    name: "TechTeam",
    redirect: (to) => ({
      path: "/services",
      query: to.query,
      hash: to.hash,
    }),
  },
  // Partner / affiliate programme placeholder page. The nav's PARTNERS_URL in
  // constants/academy.js now points at /school/partner (the live PartnerPage);
  // this /partners route is kept so old links/bookmarks still render.
  {
    path: "/partners",
    name: "Partners",
    component: Partners,
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/dashboard",
    name: "StudentDashboard",
    component: StudentDashboard,
  },
  {
    path: "/student-dashboard",
    name: "StudentDashboardAlt",
    component: StudentDashboard,
  },
  {
    path: "/studentdashboard",
    name: "StudentDashboardLegacy",
    component: StudentDashboard,
  },
  {
    path: "/roadmap",
    name: "RoadmapPage",
    component: RoadmapPage,
  },
  {
    // Two frontend endpoints for the same live-classroom experience:
    //   /classroom/teacher -> the educator enters in teacher mode
    //   /classroom/student -> learners join in student mode
    // /classroom (with no mode) stays as a student-mode fallback so existing
    // links that predate this split keep working.
    path: "/classroom",
    name: "ClassroomPage",
    component: Classroom,
  },
  {
    // The teacher classroom sits behind the TeacherClassroomGate: only the
    // login created when an admin/partner adds the teacher can enter, and
    // one device per teacher session is enforced there.
    path: "/classroom/teacher",
    name: "TeacherClassroom",
    component: TeacherClassroomGate,
  },
  {
    path: "/classroom/student",
    name: "StudentClassroom",
    component: Classroom,
    props: { role: "student" },
  },
  {
    // Aliases let the short URLs work too: /admin, /teacher and /partner all
    // render the same portal pages as their /school/... counterparts, so a
    // hand-typed URL never lands on an unmatched (blank) route.
    // The admin room sits behind AdminGate: only a signed-in admin (admins row
    // + PBKDF2 password) ever mounts AdminPage, so visitors never see metrics,
    // staff lists or fee controls.
    path: "/school/admin",
    name: "SchoolAdmin",
    component: AdminGate,
    alias: ["/admin"],
  },
  {
    path: "/school/teacher",
    name: "SchoolTeacher",
    component: TeacherPage,
    alias: ["/teacher"],
  },
  {
    path: "/school/partner",
    name: "SchoolPartner",
    component: PartnerPage,
    alias: ["/partner"],
  },
  // Catch-all: any URL matching no route above redirects home instead of
  // rendering a blank page. App.vue is only a <router-view/>, so an
  // unmatched path used to show pure white with no clue what went wrong.
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Programs links push to /academy#apply from other pages and rely on this to
  // land on the section. The small delay lets the page mount and GSAP lay the
  // section out before we measure its position; without it we scroll to a
  // position that then shifts. Back/forward restores the previous scroll.
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(
          () => resolve({ el: to.hash, top: 0, behavior: "smooth" }),
          400,
        );
      });
    }
    return { top: 0 };
  },
});

// Per-route document title, meta description, canonical URL, and social tags.
// Only routes that set meta.title / meta.description override the defaults
// from index.html; every other navigation puts those defaults back. Captured
// once, before the first navigation, so a later route cannot overwrite the
// fallback.
if (typeof document !== "undefined") {
  const SITE_URL = "https://lipacademy.vercel.app";
  const defaultTitle = document.title;
  const descriptionEl = document.querySelector('meta[name="description"]');
  const defaultDescription = descriptionEl?.getAttribute("content") ?? "";
  const canonicalEl = document.querySelector('link[rel="canonical"]');
  const ogTitleEl = document.querySelector('meta[property="og:title"]');
  const ogDescriptionEl = document.querySelector(
    'meta[property="og:description"]',
  );
  const ogUrlEl = document.querySelector('meta[property="og:url"]');
  const twitterTitleEl = document.querySelector('meta[name="twitter:title"]');
  const twitterDescriptionEl = document.querySelector(
    'meta[name="twitter:description"]',
  );

  const setMeta = (el, value) => {
    if (el) el.setAttribute("content", value);
  };

  router.afterEach((to) => {
    const title = to.meta.title || defaultTitle;
    const description = to.meta.description || defaultDescription;
    const path = to.path === "/" ? "/" : to.path.replace(/\/$/, "");
    const url = `${SITE_URL}${path === "/" ? "/" : path}`;

    document.title = title;
    setMeta(descriptionEl, description);
    if (canonicalEl) canonicalEl.setAttribute("href", url);
    setMeta(ogTitleEl, title);
    setMeta(ogDescriptionEl, description);
    setMeta(ogUrlEl, url);
    setMeta(twitterTitleEl, title);
    setMeta(twitterDescriptionEl, description);
  });
}

export default router;
