<template>
  <ul class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="(item, index) in store.respotitories" :key="index">
      <ProductCart
        :Date="item.id"
        :Title="item.node_id"
        :Goal="item.full_name"
        :Category="item.topic"
        :id="item.id"
      />
    </li>
  </ul>
</template>

<script>
import { useResopitories } from '../../Stores/resopitories'
import ProductCart from './Product-cart.vue'

export default {
  components: { ProductCart },

  setup() {
    const store = useResopitories()
    store.fetchResopitories() // fetch data on mount

    return { store }
  },
}
</script>
