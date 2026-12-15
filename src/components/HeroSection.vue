<script setup>
import ClsIcon from './ClsIcon.vue'
import { equipe } from '../data/site.js'
</script>

<template>
  <section id="inicio" class="lp-hero">
    <div class="lp-container lp-hero__grid">
      <div>
        <p class="lp-overline">Escritório de Advocacia</p>
        <h1 class="lp-hero__title">Orientação jurídica com seriedade, ética e atenção a cada caso.</h1>
        <p class="lp-hero__text">Atuamos de forma consultiva e contenciosa, oferecendo atendimento próximo e soluções jurídicas construídas a partir da realidade de cada cliente.</p>
        <div class="lp-hero__actions">
          <a class="cls-btn cls-btn--accent cls-btn--lg" href="#contato">Agendar atendimento</a>
          <a class="lp-hero__link" href="#areas">Conheça nossas áreas <ClsIcon name="arrow-right" /></a>
        </div>
      </div>
      <aside class="lp-hero__team" aria-labelledby="hero-advogados">
        <p id="hero-advogados" class="lp-overline">Nossos advogados</p>
        <ul>
          <li v-for="pessoa in equipe" :key="pessoa.nome" class="lp-hero__person">
            <span
              class="cls-avatar cls-avatar--xl"
              :class="{ [`cls-avatar--${pessoa.avatar}`]: pessoa.avatar }"
              aria-hidden="true"
            >{{ pessoa.iniciais }}</span>
            <div>
              <p class="lp-hero__person-name">{{ pessoa.nome }}</p>
              <p class="lp-hero__person-role">{{ pessoa.cargo }} · {{ pessoa.oab }}</p>
              <a class="lp-hero__person-link" :href="pessoa.cartao" :aria-label="`Ver cartão virtual de ${pessoa.nome}`">Ver cartão virtual <ClsIcon name="arrow-right" /></a>
            </div>
          </li>
        </ul>
        <p class="lp-hero__team-note">Sediados em Vitória/ES, com atuação em todo o Brasil.</p>
      </aside>
    </div>
  </section>
</template>
