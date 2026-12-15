<script setup>
import { etapas } from '../data/site.js'

const numero = (i) => String(i + 1).padStart(2, '0')
</script>

<template>
  <section id="como-trabalhamos" class="lp-section">
    <div class="lp-container">
      <div class="lp-head lp-head--split">
        <div>
          <p class="lp-overline">Como trabalhamos</p>
          <h2 class="lp-title">Método em cada etapa</h2>
        </div>
        <p class="lp-lead">Cada caso segue um percurso claro, para que o cliente saiba sempre em que ponto está e quais são os próximos passos.</p>
      </div>
      <ol class="lp-steps" role="list">
        <li v-for="(etapa, i) in etapas" :key="etapa.titulo" class="lp-step">
          <p class="lp-step__num" aria-hidden="true">{{ numero(i) }}</p>
          <h3>{{ etapa.titulo }}</h3>
          <p>{{ etapa.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
