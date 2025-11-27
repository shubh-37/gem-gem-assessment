<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <aside class="lg:col-span-1 space-y-8">
        <div>
          <h3 class="text-xl font-semibold mb-4">Stone *</h3>
          <p class="text-gray-500 text-sm mb-4">
            If your item has a diamond or gemstone, this is the place to define it!
          </p>
          <h5 class="font-semibold text-sm mb-4">Tips:</h5>
          <ul class="list-disc list-inside text-gray-500 text-sm mb-4">
            <li>If your item has multiple stones, first define the primary stone and then the secondary stones</li>
          </ul>
        </div>
      </aside>
      <main
        class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 border rounded bg-white p-6"
        :class="{ 'border-red-500': isValidForSubmission }"
      >
        <section
          class="border rounded-xl bg-white p-6 shadow-md"
          v-show="!isDiamondFormOpen && localDiamonds.length === 0"
        >
          <h2 class="text-xl font-semibold mb-4">Add a diamond</h2>
          <p class="text-gray-500 text-sm mb-4">
            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Quisquam, quos.
          </p>
          <button
            class="bg-gray-100 px-4 py-3 rounded-3xl flex items-center gap-2 font-semibold"
            @click="toggleDiamondForm"
          >
            <Plus />Add a diamond
          </button>
        </section>
        <section
          class="border rounded-xl bg-white p-6 shadow-md"
          v-show="!isDiamondFormOpen && localDiamonds.length > 0"
        >
          <h2 class="text-xl font-semibold mb-4">Diamond</h2>
          <p class="font-semibold text-sm mb-4">Total Qty: {{ getTotalQuantity }}</p>
          <div class="grid grid-cols-1 gap-4 mb-4">
            <div
              v-for="diamond in localDiamonds"
              :key="diamond.id"
              class="flex items-center justify-between border rounded-xl p-4"
            >
              <span @click="toggleDiamondForm(diamond.id)" class="flex items-center gap-2">
                <p>{{ diamond['stone-type'] }},</p>
                <p>{{ diamond.quantity }}qty,</p>
                <p>{{ diamond.shape }},</p>
                <p>{{ diamond.carat }}ct.</p>
              </span>
              <X color="gray" class="cursor-pointer" @click="removeDiamond(diamond.id)" />
            </div>
          </div>
          <button
            class="bg-gray-100 px-4 py-3 rounded-3xl flex items-center gap-2 font-semibold"
            @click="toggleDiamondForm"
          >
            <Plus />Add a diamond
          </button>
        </section>
        <form v-show="isDiamondFormOpen" @submit.prevent="saveDiamond">
          <h1 class="text-xl font-semibold mb-4">Diamond</h1>
          <div class="border rounded-xl p-4 grid grid-cols-1 gap-4">
            <div v-for="attribute in formAttributes" :key="attribute.code">
              <span class="grid grid-cols-2 gap-2">
                <label :for="attribute.code">{{ attribute.label }} *</label>
                <input
                  v-if="attribute.type === 'text'"
                  :value="diamondFormData ? diamondFormData[attribute.code] : ''"
                  :type="attribute.type"
                  :name="attribute.code"
                  :id="attribute.code"
                  :required="attribute.required"
                  class="border rounded p-2"
                />
                <select
                  v-if="attribute.type === 'select'"
                  :value="diamondFormData ? diamondFormData[attribute.code] : ''"
                  :name="attribute.code"
                  :id="attribute.code"
                  :required="attribute.required"
                  class="border rounded p-2"
                >
                  <option v-for="option in attribute.options" :key="option" :value="option">{{ option }}</option>
                </select>
                <input
                  v-if="attribute.type === 'number'"
                  :value="diamondFormData ? diamondFormData[attribute.code] : ''"
                  :type="attribute.type"
                  :name="attribute.code"
                  :id="attribute.code"
                  :required="attribute.required"
                  class="border rounded p-2"
                />
              </span>
            </div>
            <span class="flex items-center gap-2">
              <button type="submit" class="bg-black text-white px-4 py-2 rounded-3xl border flex items-center gap-2">
                Save Diamond
              </button>
              <button class="ml-2">Cancel</button>
            </span>
          </div>
        </form>
        <section class="border rounded-xl bg-white p-6 shadow-md" v-show="!isGemstoneFormOpen">
          <h2 class="text-xl font-semibold mb-4">Add a gemstone</h2>
          <p class="text-gray-500 text-sm mb-4">
            lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Quisquam, quos.
          </p>
          <button
            class="bg-gray-100 px-4 py-3 rounded-3xl flex items-center gap-2 font-semibold"
            @click="toggleGemstoneForm"
          >
            <Plus />Add a gemstone
          </button>
        </section>
        <form v-show="isGemstoneFormOpen"></form>
      </main>
      <p v-if="isValidForSubmission" class="lg:col-span-2 lg:col-start-2 text-red-500 text-sm">
        Please add at least one stone.
      </p>
    </div>
    <footer class="fixed bottom-0 w-full left-0 bg-gray-100 p-4 border-t">
      <div class="flex justify-end">
        <button class="bg-black text-white px-4 py-2 rounded-3xl border flex items-center gap-2" @click="submit">
          Submit
        </button>
      </div>
    </footer>
  </div>
</template>

<script>
import { Plus, X } from 'lucide-vue-next';
import stoneAttributes from '~/data/stoneAttributes.js';
import { mapActions, mapState } from 'pinia';
import { useStore } from '~/store/index.js';
export default defineComponent({
  name: 'IndexPage',
  components: {
    Plus,
    X
  },
  data() {
    return {
      isDiamondFormOpen: false,
      isGemstoneFormOpen: false,
      localDiamonds: [],
      localGemstones: [],
      formAttributes: [],
      diamondFormData: null,
      isValidForSubmission: false
    };
  },
  computed: {
    ...mapState(useStore, ['diamonds', 'gemstones']),
    getTotalQuantity() {
      return this.localDiamonds.reduce((acc, diamond) => acc + Number(diamond.quantity), 0);
    }
  },
  mounted() {
    this.getStoneAttributes();
  },
  methods: {
    ...mapActions(useStore, ['addDiamond', 'removeDiamondStore']),
    toggleDiamondForm(id) {
      if (id) {
        this.diamondFormData = this.localDiamonds.find((diamond) => diamond.id === id);
      }
      this.isValidForSubmission = false;
      this.isDiamondFormOpen = !this.isDiamondFormOpen;
    },
    toggleGemstoneForm() {
      this.isValidForSubmission = false;
      this.isGemstoneFormOpen = !this.isGemstoneFormOpen;
    },
    async getStoneAttributes() {
      const response = await stoneAttributes();
      this.formAttributes = response.attributes;
    },
    saveDiamond(event) {
      if (this.diamondFormData) {
        const data = new FormData(event.target);
        const diamond = {
          id: this.diamondFormData.id,
          'stone-type': data.get('stone-type'),
          quantity: data.get('quantity'),
          shape: data.get('shape'),
          carat: data.get('carat')
        };
        this.localDiamonds = this.localDiamonds.map((d) => {
          if (d.id === this.diamondFormData.id) {
            return diamond;
          }
          return d;
        });
        this.removeDiamondStore(this.diamondFormData.id);
        this.addDiamond(diamond);
        this.diamondFormData = null;
        this.isDiamondFormOpen = false;
        return;
      }
      const data = new FormData(event.target);

      const diamond = {
        id: Date.now(),
        'stone-type': data.get('stone-type'),
        quantity: data.get('quantity'),
        shape: data.get('shape'),
        carat: data.get('carat')
      };
      this.addDiamond(diamond);
      this.localDiamonds.push(diamond);
      this.isDiamondFormOpen = false;
    },
    removeDiamond(id) {
      this.localDiamonds = this.localDiamonds.filter((diamond) => diamond.id !== id);
      this.removeDiamondStore(id);
    },
    submit() {
      if (this.localDiamonds.length === 0 && this.localGemstones.length === 0) {
        this.isValidForSubmission = true;
        return;
      }
      this.$router.push('/summary');
    }
  }
});
</script>
