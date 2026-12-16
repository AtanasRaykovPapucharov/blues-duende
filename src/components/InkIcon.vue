<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="ink-icon">
    <g v-html="ICONS[name] || ''" />
  </svg>
</template>
<script setup>
defineProps({ name: { type: String, required: true }, size: { type: [Number, String], default: 22 } })
const ICONS = {
  story: '<path d="M3 5.5c3-1.2 6-1.2 9 .8 3-2 6-2 9-.8v13c-3-1.2-6-1.2-9 .8-3-2-6-2-9-.8z"/><path d="M12 6.3v13.3"/><path d="M5.5 9c1.6-.4 3.2-.3 4.6.4M5.5 12c1.6-.4 3.2-.3 4.6.4M14 9.4c1.4-.7 3-.8 4.6-.4"/>',
  map: '<path d="M3 6.5l5.5-2 7 2 5.5-2v13l-5.5 2-7-2-5.5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/><path d="M12 9.2c0-1.3 2.4-1.3 2.4 0 0 1.2-1.2 2.4-1.2 2.4s-1.2-1.2-1.2-2.4z" fill="currentColor" stroke-width="1"/>',
  glossary: '<path d="M3.5 6.2c3-1.4 5.8-1.4 8.5.6 2.7-2 5.5-2 8.5-.6v13c-3-1.4-5.8-1.4-8.5.6-2.7-2-5.5-2-8.5-.6z"/><path d="M12 6.8v12.9"/><path d="M5.6 10.6c.7-.8 1.4-.8 2.1 0s1.4.8 2.1 0M5.8 13.6h4M14.3 11h4M14.3 14h3"/>',
  more: '<path d="M4 16.5c3-6.5 13-6.5 16 0"/><path d="M12 16.5 6.2 9.6M12 16.5 9 8.4M12 16.5 15 8.4M12 16.5l5.8-6.9"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/>',
  journal: '<path d="M6 3.5h11.5a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6z"/><path d="M6 3.5v17M9 8h7M9 11h7M9 14h4.5"/><path d="M15.5 3.5v5l1.5-1.2 1.5 1.2v-5" fill="currentColor" stroke-width="1"/>',
  lessons: '<path d="M10.5 13.5c-2.5-.5-4.8 1.2-5 3.6-.3 2.6 2 4.6 4.6 4.1 2.3-.4 3.6-2.6 3.1-5"/><path d="M10.6 13.5c.6-1.6 2-2.4 3.6-2.2 1.6.4 2.3 2 1.7 3.6-.6 1.4-2 2.1-3.3 1.6"/><circle cx="10.6" cy="17.2" r="1.1"/><path d="M13.6 13.2L20.5 3.5"/><path d="M19.4 2.6l2 1.4"/>',
  compas: '<circle cx="12" cy="12" r="8.5"/><g fill="currentColor" stroke="none"><circle cx="12" cy="3.5" r="1.3"/><circle cx="16.25" cy="4.6" r=".8"/><circle cx="19.4" cy="7.75" r=".8"/><circle cx="20.5" cy="12" r="1.3"/><circle cx="19.4" cy="16.25" r=".8"/><circle cx="16.25" cy="19.4" r="1.3"/><circle cx="12" cy="20.5" r=".8"/><circle cx="7.75" cy="19.4" r="1.3"/><circle cx="4.6" cy="16.25" r=".8"/><circle cx="3.5" cy="12" r="1.3"/><circle cx="4.6" cy="7.75" r=".8"/><circle cx="7.75" cy="4.6" r=".8"/></g><path d="M12 12l3-4.5"/>',
  progress: '<path d="M12 20s-7.5-4.6-7.5-10.2C4.5 7 6.4 5 8.8 5c1.5 0 2.6.8 3.2 2 .6-1.2 1.7-2 3.2-2 2.4 0 4.3 2 4.3 4.8C19.5 15.4 12 20 12 20z"/><path d="M8 11.5h2l1-2 2 4 1-2h2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/><path d="M17 4.5l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" fill="currentColor" stroke-width=".6"/>',
  tune: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  back: '<path d="M14 5l-7 7 7 7"/><path d="M8 12h11"/>'
}
</script>
<style scoped>
.ink-icon { display: inline-block; vertical-align: middle; flex: 0 0 auto; }
</style>
