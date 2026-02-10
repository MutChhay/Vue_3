<template>
  <div>
    <Header @open-modal="showModal = true" />
    <TemplateModal />
    <router-view v-slot="{ Component }">
      <transition name="fade">
        <component :is="Component" />
      </transition>
    </router-view>
    <registerModule id="register-modal" :open="showModal" @close="showModal = false">
    <TemplateModal />
  </registerModule>
    <Footer />
  </div>
</template>

<script>
import registerModule from './components/modals/RegisterModal.vue'
import TemplateModal from './components/modals/TemplateModal.vue';
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
// import { onMounted } from 'vue';
// onMounted(() => {
//   setTimeout(() => window.HSStaticMethods.autoInit(), 100)
// })
export default {
  components: {
    Header,
    Footer,
    TemplateModal,
    registerModule,
  }
}
</script>
<script setup>
import { ref } from 'vue'
const showModal = ref(false)
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style> 
