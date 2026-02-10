import { defineStore } from 'pinia'
import axios from 'axios';
export const useResopitories = defineStore('respotitories', {
    state: () => {
        return {
            respotitories: []
        }
    },
    actions: {
        async fetchResopitories() {
            const { data } = await axios.get('https://api.github.com/users/tfd-ed/repos')
            this.respotitories = data;
        }
    }
})

export default useResopitories;