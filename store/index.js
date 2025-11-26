import { defineStore } from 'pinia';

export const useStore = defineStore('stone', {
  state: () => {
    return {
      diamonds: [],
      gemstones: []
    };
  },
  getters: {
    getDiamonds: (state) => state.diamonds,
    getGemstones: (state) => state.gemstones
  },
  actions: {
    addDiamond(diamond) {
      this.diamonds.push(diamond);
    },
    addGemstone(gemstone) {
      this.gemstones.push(gemstone);
    },
    removeDiamondStore(id) {
      this.diamonds = this.diamonds.filter((diamond) => diamond.id !== id);
    },
    removeGemstone(id) {
      this.gemstones = this.gemstones.filter((gemstone) => gemstone.id !== id);
    }
  }
});
