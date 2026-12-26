import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { useLessonStore } from '@/stores/lesson'
import AuthView from '@/views/AuthView.vue'
import HomeView from '@/views/HomeView.vue'

declare module 'vue-router' {
  interface RouteMeta {
    /** Feste Farbe eines Bereichs. Ohne Angabe gilt die Farbe des aktiven Themas. */
    color?: string
  }
}

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: { name: 'register' } },
  { path: '/registrieren', name: 'register', component: AuthView, props: { mode: 'register' } },
  { path: '/anmelden', name: 'login', component: AuthView, props: { mode: 'login' } },
  { path: '/ziel', name: 'goal', component: () => import('@/views/GoalView.vue') },
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: 'lernen', name: 'home', component: HomeView },
      { path: 'ueben', name: 'practice', component: () => import('@/views/PracticeView.vue') },
      {
        path: 'sammlung',
        name: 'collection',
        component: () => import('@/views/CollectionView.vue'),
      },
      {
        path: 'profil',
        name: 'profile',
        component: () => import('@/views/ProfileView.vue'),
        meta: { color: 'teal' },
      },
    ],
  },
  {
    path: '/runde',
    name: 'lesson',
    component: () => import('@/views/LessonView.vue'),
    // Runden leben nur im Speicher: nach einem Reload zurück zum Lernpfad.
    beforeEnter: () => (useLessonStore().questions.length ? true : { name: 'home' }),
  },
  {
    path: '/geschafft',
    name: 'reward',
    component: () => import('@/views/RewardView.vue'),
    beforeEnter: () => (useLessonStore().result ? true : { name: 'home' }),
  },
  { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export default router
