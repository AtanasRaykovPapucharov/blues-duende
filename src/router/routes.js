import MainLayout from 'layouts/MainLayout.vue'
import { lessonById } from 'src/content/structure'

const routes = [
  {
    path: '/',
    component: MainLayout, // on every page: no extra round trip before the first one
    children: [
      { path: '', name: 'home', component: () => import('pages/CoverPage.vue') },
      { path: 'story', name: 'story', component: () => import('pages/StoryPage.vue') },
      { path: 'journal', name: 'journal', component: () => import('pages/JournalPage.vue') },
      { path: 'map', name: 'map', component: () => import('pages/MapPage.vue') },
      { path: 'lessons', name: 'lessons', component: () => import('pages/LessonsPage.vue') },
      { path: 'lessons/:id', name: 'lesson', component: () => import('pages/LessonPage.vue'), beforeEnter: (to) => (lessonById[to.params.id] ? true : { name: 'lessons' }) },
      { path: 'compas', name: 'compas', component: () => import('pages/CompasPage.vue') },
      { path: 'glossary', name: 'glossary', component: () => import('pages/GlossaryPage.vue') },
      { path: 'progress', name: 'progress', component: () => import('pages/ProgressPage.vue') }
    ]
  },
  { path: '/:catchAll(.*)*', redirect: '/' }
]
export default routes
