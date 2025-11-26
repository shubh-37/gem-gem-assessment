<template>
  <div class="p-8 bg-gray-50 min-h-screen">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-10">
      <aside class="lg:col-span-1 space-y-8">
        <div>
          <h3>Stone Detail Summary</h3>
        </div>
      </aside>
      <main class="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
        <section v-if="diamonds.length > 0" class="">
          <h2 class="text-xl font-semibold mb-4">Diamond</h2>
          <div
            v-for="diamond in diamonds"
            :key="diamond.id"
            class="flex flex-col gap-2 mb-4 border rounded-xl bg-white p-6 shadow-md text-gray-800"
          >
            <p class="flex items-center gap-2">Stone Type: {{ diamond['stone-type'] }}</p>
            <p class="flex items-center gap-2">Quantity: {{ diamond.quantity }}</p>
            <p class="flex items-center gap-2">Shape: {{ diamond.shape }}</p>
            <p class="flex items-center gap-2">Carat: {{ diamond.carat }}ct</p>
          </div>
        </section>
        <section v-else class="border rounded-xl bg-white p-6 shadow-md">
          <h2 class="text-xl font-semibold mb-4">Diamond</h2>
          <p>No diamonds added</p>
        </section>
        <section v-if="gemstones.length > 0" class="h-min border rounded-xl bg-white p-6 shadow-md">
          <h2 class="text-xl font-semibold mb-4">Gemstone</h2>
          <div
            v-for="gemstone in gemstones"
            :key="gemstone.id"
            class="flex flex-col gap-2 mb-4 border rounded-xl bg-white p-6 shadow-md text-gray-800"
          >
            <p class="flex items-center gap-2">Stone Type: {{ gemstone['stone-type'] }}</p>
            <p class="flex items-center gap-2">Quantity: {{ gemstone.quantity }}</p>
            <p class="flex items-center gap-2">Shape: {{ gemstone.shape }}</p>
            <p class="flex items-center gap-2">Carat: {{ gemstone.carat }}ct</p>
          </div>
        </section>
        <section v-else class="border rounded-xl bg-white p-6 shadow-md">
          <h2 class="text-xl font-semibold mb-4">Gemstone</h2>
          <p>No gemstones added</p>
        </section>
      </main>
    </div>
  </div>
</template>
<script>
import { mapState } from 'pinia';
import { useStore } from '~/store/index.js';
export default defineComponent({
  name: 'SummaryPage',
  computed: {
    ...mapState(useStore, ['diamonds', 'gemstones'])
  }
});
</script>
