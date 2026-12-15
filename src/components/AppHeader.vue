<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import ClsIcon from './ClsIcon.vue'
import { navegacao } from '../data/site.js'

const aberto = ref(false)
const fechar = () => { aberto.value = false }
const onKeydown = (e) => { if (e.key === 'Escape') fechar() }

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header id="topo" class="lp-header" :class="{ 'is-open': aberto }">
    <div class="lp-container lp-header__bar">
      <a class="lp-header__logo" href="#inicio" aria-label="Campos Lirio &amp; Souza Advogados Associados, início">
        <img src="/img/lp/logo-horizontal-positivo.png" width="200" height="50" alt="Campos Lirio &amp; Souza Advogados Associados">
      </a>
      <button
        class="lp-menu-toggle"
        type="button"
        aria-controls="menu"
        :aria-expanded="String(aberto)"
        :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
        @click="aberto = !aberto"
      >
        <ClsIcon name="menu" class="is-open" />
        <ClsIcon name="close" class="is-close" />
      </button>
      <nav id="menu" class="lp-nav" aria-label="Principal">
        <ul class="lp-nav__list">
          <li v-for="item in navegacao" :key="item.href">
            <a :href="item.href" @click="fechar">{{ item.label }}</a>
          </li>
        </ul>
        <a class="cls-btn cls-btn--primary" href="#contato" @click="fechar">Agendar atendimento</a>
      </nav>
    </div>
  </header>
</template>
