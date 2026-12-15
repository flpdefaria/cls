<script setup>
import { contato, navegacao, whatsappUrl } from '../data/site.js'

const ano = 2026 // fixo para o HTML pré-renderizado não divergir do navegador na virada do ano
</script>

<template>
  <footer class="lp-footer">
    <div class="lp-container">
      <div class="lp-footer__top">
        <a class="lp-footer__logo" href="#inicio" aria-label="Voltar ao início">
          <img src="/img/lp/logo-horizontal-negativo.png" width="220" height="55" alt="Campos Lirio &amp; Souza Advogados Associados" loading="lazy">
        </a>
        <div class="lp-footer__cols">
          <div>
            <h4>Navegação</h4>
            <ul>
              <li v-for="item in navegacao" :key="item.href"><a :href="item.href">{{ item.label }}</a></li>
            </ul>
          </div>
          <div>
            <h4>Contato</h4>
            <ul>
              <li><a :href="whatsappUrl()" target="_blank" rel="noopener">{{ contato.telefone }}</a></li>
              <li><a :href="`mailto:${contato.email}`">{{ contato.email }}</a></li>
              <li>{{ contato.edificio }}<br>{{ contato.bairroCidade }}</li>
            </ul>
          </div>
          <div>
            <h4>Sede</h4>
            <ul>
              <li>Vitória · Espírito Santo</li>
              <li>Sediados em Vitória, com atuação em todo o Brasil</li>
            </ul>
          </div>
        </div>
      </div>
      <div class="lp-footer__bottom">
        <span>© {{ ano }} Campos Lirio &amp; Souza Advogados Associados · Vitória/ES</span>
        <a href="/privacidade.html">Política de Privacidade</a>
        <span class="lp-footer__legal">Conteúdo de caráter meramente informativo, nos termos do Provimento 205/2021 do CFOAB.</span>
      </div>
    </div>
  </footer>
</template>
