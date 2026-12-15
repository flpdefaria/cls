<script setup>
import ClsIcon from './ClsIcon.vue'
import { contato, whatsappUrl } from '../data/site.js'
</script>

<template>
  <section id="inicio" class="lp-hero">
    <div class="lp-container lp-hero__grid">
      <div>
        <p class="lp-overline">Escritório de Advocacia</p>
        <h1 class="lp-hero__title">Orientação jurídica com seriedade, ética e atenção a cada caso.</h1>
        <p class="lp-hero__text">Atuamos de forma consultiva e contenciosa, oferecendo atendimento próximo e soluções jurídicas construídas a partir da realidade de cada cliente.</p>
        <div class="lp-hero__actions">
          <a class="lp-hero__link" href="#areas">Conheça nossas áreas <ClsIcon name="arrow-right" /></a>
        </div>
      </div>
      <aside class="lp-hero__panel" aria-labelledby="hero-atendimento">
        <p class="lp-overline">Atendimento</p>
        <h2 id="hero-atendimento">Fale com o escritório</h2>
        <ul>
          <li>
            <ClsIcon name="phone" />
            <span><a :href="whatsappUrl()" target="_blank" rel="noopener">{{ contato.telefone }}</a><small>Telefone e WhatsApp</small></span>
          </li>
          <li>
            <ClsIcon name="mail" />
            <span><a :href="`mailto:${contato.email}`">{{ contato.email }}</a><small>E-mail</small></span>
          </li>
          <li>
            <ClsIcon name="map-pin" />
            <span>{{ contato.edificio }}<small>{{ contato.bairroCidade }}</small></span>
          </li>
        </ul>
        <a class="cls-btn cls-btn--accent cls-btn--lg cls-btn--block" href="#contato">Agendar atendimento</a>
        <p class="lp-hero__panel-note">Atuação em todo o Brasil</p>
      </aside>
    </div>
  </section>
</template>
