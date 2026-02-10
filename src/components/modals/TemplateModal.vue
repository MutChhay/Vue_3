<template>
  <transition name="fade">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <!-- Modal box -->
      <div
        class="bg-white border border-gray-300 rounded-xl shadow-2xl w-full max-w-md mx-4 relative"
      >
        <!-- Slot content (your form etc.) -->
        <slot></slot>

        <!-- Footer / Close button -->
        <div class="p-3 text-right border-t border-gray-200">
          <button
            @click="$emit('close')"
            class="text-sm font-semibold text-red-600 hover:text-red-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "TemplateModal",
  props: {
    open: { type: Boolean, default: false },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
