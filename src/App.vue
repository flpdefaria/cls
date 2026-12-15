<script setup>
import AppHeader from './components/AppHeader.vue'
import HeroSection from './components/HeroSection.vue'
import PillarsSection from './components/PillarsSection.vue'
import AreasSection from './components/AreasSection.vue'
import AboutSection from './components/AboutSection.vue'
import TeamSection from './components/TeamSection.vue'
import StepsSection from './components/StepsSection.vue'
import ContactSection from './components/ContactSection.vue'
import AppFooter from './components/AppFooter.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'
import { useCardEffects } from './composables/useCardEffects.js'

useCardEffects()
</script>

<template>
  <AppHeader />
  <main>
    <HeroSection />
    <PillarsSection />
    <AreasSection />
    <AboutSection />
    <TeamSection />
    <StepsSection />
    <ContactSection />
  </main>
  <AppFooter />
  <WhatsAppButton />
</template>
