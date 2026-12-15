<script setup>
import ClsIcon from './ClsIcon.vue'
import ContactForm from './ContactForm.vue'
import { contato, whatsappUrl } from '../data/site.js'
</script>

<template>
  <section id="contato" class="lp-section lp-section--brand lp-contact">
    <div class="lp-container lp-contact__grid">
      <div class="lp-contact__info">
        <p class="lp-overline">Contato</p>
        <h2 class="lp-title lp-contact__title">Fale com o escritório</h2>
        <p class="lp-lead">Entre em contato para agendar um atendimento. Retornamos o mais breve possível.</p>
        <ul class="lp-contact__list">
          <li><ClsIcon name="phone" /> <a :href="whatsappUrl()" target="_blank" rel="noopener">{{ contato.telefone }}</a></li>
          <li><ClsIcon name="mail" /> <a :href="`mailto:${contato.email}`">{{ contato.email }}</a></li>
          <li>
            <ClsIcon name="map-pin" />
            <span>{{ contato.endereco }}<small>Ed. Work Center · {{ contato.bairroCidade }} · <a :href="contato.mapa" target="_blank" rel="noopener">Como chegar</a></small></span>
          </li>
        </ul>
      </div>
      <ContactForm />
    </div>
  </section>
</template>
