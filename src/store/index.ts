import { createStore } from "vuex";
import login from './login/login'
const store =  createStore({
  state() {
    return {
      name: 'coderwhy',
      age: 18
    }
  },
  getters: {},
  mutations: {
  },
  actions: {},
  modules: {
    login
  },
});

export function setupStore() {
  store.dispatch('login/loadLocalLogin')
}

setupStore()

export default store