import { defineStore } from 'pinia'

export const defineCounterStore = defineStore('counter', {
    state: () => ({
        count: 0
    }),
    actions: {
        increment() {
            this.count++
        }
    }
})

export default defineCounterStore;