<script setup>
import ClsIcon from './ClsIcon.vue'
import { pilares } from '../data/site.js'
</script>

<template>
  <section class="lp-pillars" aria-label="Nossos valores">
    <div class="lp-container lp-pillars__grid">
      <div v-for="pilar in pilares" :key="pilar.titulo" class="lp-pillar">
        <ClsIcon :name="pilar.icone" />
        <h3>{{ pilar.titulo }}</h3>
        <p>{{ pilar.texto }}</p>
      </div>
    </div>
  </section>
</template>
