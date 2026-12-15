<script setup>
import { reactive, ref, nextTick } from 'vue'
import { whatsappUrl } from '../data/site.js'

// Site estático, sem servidor: valida e abre a mensagem no WhatsApp do escritório.
const form = reactive({ nome: '', email: '', telefone: '', assunto: '', mensagem: '' })
// null = ainda não validado; true/false = resultado da última tentativa de envio
const valido = reactive({ nome: null, email: null, telefone: null, mensagem: null })
const formEl = ref(null)

const regras = {
  nome: (v) => v.trim() !== '',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  telefone: (v) => v.replace(/\D/g, '').length >= 10,
  mensagem: (v) => v.trim() !== '',
}

const invalido = (campo) => (valido[campo] === null ? null : String(!valido[campo]))

async function enviar() {
  for (const campo in regras) valido[campo] = regras[campo](form[campo])
  if (Object.values(valido).some((ok) => !ok)) {
    await nextTick()
    formEl.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  const texto =
    `Olá! Meu nome é ${form.nome.trim()}.\n` +
    `Telefone: ${form.telefone.trim()}\n` +
    (form.email ? `E-mail: ${form.email.trim()}\n` : '') +
    (form.assunto ? `Assunto: ${form.assunto.trim()}\n` : '') +
    `\n${form.mensagem.trim()}`
  window.open(whatsappUrl(texto), '_blank', 'noopener')
}
</script>

<template>
  <form ref="formEl" class="lp-form" novalidate @submit.prevent="enviar">
    <div class="lp-form__grid">
      <div class="cls-field">
        <label for="f-nome">Nome completo</label>
        <input id="f-nome" v-model="form.nome" name="nome" autocomplete="name" placeholder="Seu nome" required aria-describedby="f-nome-help" :aria-invalid="invalido('nome')">
        <span v-show="valido.nome === false" id="f-nome-help" class="cls-field__help">Informe o seu nome</span>
      </div>
      <div class="cls-field">
        <label for="f-email">E-mail</label>
        <input id="f-email" v-model="form.email" name="email" type="email" autocomplete="email" placeholder="Seu e-mail" aria-describedby="f-email-help" :aria-invalid="invalido('email')">
        <span v-show="valido.email === false" id="f-email-help" class="cls-field__help">Informe um e-mail válido</span>
      </div>
      <div class="cls-field">
        <label for="f-telefone">Telefone</label>
        <input id="f-telefone" v-model="form.telefone" name="telefone" type="tel" autocomplete="tel" placeholder="Telefone" required aria-describedby="f-telefone-help" :aria-invalid="invalido('telefone')">
        <span v-show="valido.telefone === false" id="f-telefone-help" class="cls-field__help">Informe um telefone para retorno</span>
      </div>
      <div class="cls-field">
        <label for="f-assunto">Assunto</label>
        <input id="f-assunto" v-model="form.assunto" name="assunto" placeholder="Assunto">
      </div>
      <div class="cls-field lp-form__full">
        <label for="f-mensagem">Mensagem</label>
        <textarea id="f-mensagem" v-model="form.mensagem" name="mensagem" placeholder="Descreva brevemente como podemos ajudar" required aria-describedby="f-mensagem-help" :aria-invalid="invalido('mensagem')" />
        <span v-show="valido.mensagem === false" id="f-mensagem-help" class="cls-field__help">Escreva uma breve descrição do caso</span>
      </div>
    </div>
    <button class="cls-btn cls-btn--primary cls-btn--lg cls-btn--block" type="submit">Enviar mensagem pelo WhatsApp</button>
    <p class="lp-form__note">Ao enviar, você concorda com o uso dos seus dados apenas para retorno deste contato, conforme a <a href="/privacidade.html">Política de Privacidade</a>.</p>
  </form>
</template>
