<script setup>
import ClsIcon from './ClsIcon.vue'
import { equipe } from '../data/site.js'
</script>

<template>
  <section id="equipe" class="lp-section lp-section--subtle">
    <div class="lp-container">
      <p class="lp-overline">Equipe</p>
      <h2 class="lp-title">Nossos advogados</h2>
      <div class="lp-team__grid">
        <article v-for="pessoa in equipe" :key="pessoa.nome" class="lp-profile">
          <div class="lp-profile__head">
            <span
              class="cls-avatar cls-avatar--xl"
              :class="{ [`cls-avatar--${pessoa.avatar}`]: pessoa.avatar }"
              role="img"
              :aria-label="pessoa.nome"
            >{{ pessoa.iniciais }}</span>
            <div>
              <h3>{{ pessoa.nome }}</h3>
              <p class="lp-profile__oab">{{ pessoa.oab }}</p>
            </div>
          </div>
          <p class="lp-profile__bio">{{ pessoa.bio }}</p>
          <a class="lp-profile__link" :href="pessoa.cartao">Cartão de visita virtual <ClsIcon name="arrow-right" /></a>
        </article>
      </div>
    </div>
  </section>
</template>
