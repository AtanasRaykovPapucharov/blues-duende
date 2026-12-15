<template>
  <!-- a flamenco dancer in silhouette, between the rose of Triana and the blue of the river -->
  <svg :width="size" :height="size" viewBox="0 0 64 64" class="logo-mark" aria-hidden="true">
    <defs><clipPath :id="id"><circle cx="32" cy="32" r="29"/></clipPath></defs><g :clip-path="`url(#${id})`"><rect width="64" height="64" fill="#f4b3c2"/><path d="M0,40 C14,34 24,44 36,40 C46,37 54,42 64,38 V64 H0 Z" fill="#b4d2ee"/><circle cx="44" cy="20" r="9" fill="#fae6a6"/></g><g transform="translate(32 32) scale(.25) translate(-114 -100)" fill="#2a2230">
<path d="M95,62 C99,57 107,57 112,61 C115,72 114,86 110,99 C108,104 107,108 106,112 L94,112 C93,104 91,96 90,88 C88,78 90,68 95,62 Z"/>
<path d="M110,63 C116,55 121,46 123,36 C124,28 122,21 118,15 L114,9 C112,6 109,7 110,10 L113,16 C116,22 117,29 115,37 C113,46 108,54 102,61 Z"/>
<path d="M113,11 C110,6 106,4 104,6 C106,8 109,10 111,13 Z M115,9 C114,4 112,1 110,2 C111,5 112,8 113,11 Z M117,10 C118,5 117,2 115,2 C115,5 115,8 115,11 Z"/>
<path d="M96,66 C86,71 76,79 70,89 C66,97 67,107 73,115 L79,120 C81,117 80,113 77,110 C73,103 75,95 82,88 C88,82 94,77 99,74 Z"/>
<path d="M97,106 C88,114 80,120 73,118 C66,130 58,146 52,160 C48,170 46,177 47,182 C66,184 86,182 104,186 C124,190 146,192 164,184 C172,180 178,173 183,164 C171,167 160,163 151,155 C139,141 124,126 112,110 C110,107 108,105 106,104 Z"/>
<path d="M100,185 L101,197 C101,199 99,200 97,200 L92,200 C90,200 90,197 92,196 L95,195 L95,184 Z"/>
<ellipse cx="102" cy="49" rx="9.5" ry="11.5" transform="rotate(12 102 49)"/>
<path d="M100,60 L106,60 L107,66 L99,66 Z"/>
<circle cx="111" cy="44" r="6.5"/>
</g><g transform="translate(32 32) scale(.25) translate(-114 -100)"><circle cx="96" cy="41" r="5.2" fill="#e0566f"/><path d="M50,181 C80,183 120,193 164,184 C172,180 178,173 183,164" stroke="#e0566f" stroke-width="5" fill="none" stroke-linecap="round"/></g><circle cx="32" cy="32" r="29.6" fill="none" stroke="#2a2230" stroke-width="2"/><circle cx="32" cy="32" r="26.8" fill="none" stroke="#2a2230" stroke-width=".55" stroke-dasharray="1.5 2.2" opacity=".5"/>
  </svg>
</template>
<script setup>
defineProps({ size: { type: Number, default: 36 } })
const id = 'lg' + Math.random().toString(36).slice(2, 7)
</script>
<style scoped>
.logo-mark { display: block; flex: 0 0 auto; filter: drop-shadow(0 2px 3px rgba(42, 34, 48, .18)); }
</style>
