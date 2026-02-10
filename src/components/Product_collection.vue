<template>
  <section>
    <div class="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header>
        <h2 class="text-xl font-bold text-gray-900 sm:text-3xl">
          {{ profile.name }}
        </h2>

        <p class="mt-4 max-w-md text-gray-500">
          {{ profile.bio }}
        </p>
      </header>

      <router-view />
    </div>
  </section>
</template>

<script>
import { useProfileStore } from '../Stores/profile' // ✅ named import
import { mapState, mapActions } from 'pinia'

export default {
  async mounted() {
    await this.fetchProfile()
  },
  computed: {
    ...mapState(useProfileStore, ['profile']), // ✅ lowercase matches store
  },
  methods: {
    ...mapActions(useProfileStore, ['fetchProfile']),
  },
}
</script>
