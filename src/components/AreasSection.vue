<script setup>
import { areas } from '../data/site.js'

const numero = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section id="areas" class="lp-section lp-section--subtle">
    <div class="lp-container">
      <div class="lp-head lp-head--split">
        <div>
          <p class="lp-overline">Áreas de atuação</p>
          <h2 class="lp-title">Como podemos ajudar</h2>
        </div>
        <p class="lp-lead">Atuação consultiva e contenciosa, tanto na prevenção de conflitos quanto na defesa de interesses em juízo.</p>
      </div>
      <div class="lp-areas__grid">
        <article v-for="(area, i) in areas" :key="area.titulo" class="cls-card cls-card--elevated">
          <p class="cls-card__eyebrow cls-overline">Área {{ numero(i) }}</p>
          <h3 class="cls-card__title cls-h3">{{ area.titulo }}</h3>
          <p class="cls-card__description">{{ area.texto }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
