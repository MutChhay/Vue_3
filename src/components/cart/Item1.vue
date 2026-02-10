<template>
  <li>
    <a href="#" class="group block overflow-hidden">
  <div class="relative h-[350px] sm:h-[450px]">
    <img
      :src="img1" alt=""
      class="absolute inset-0 h-full w-full object-cover opacity-100 group-hover:opacity-0"
    />

    <img
      :src="img2"
      alt=""
      class="absolute inset-0 h-full w-full object-cover opacity-0 group-hover:opacity-100"
    />
  </div>

  <div class="relative bg-white pt-3">
    <h3 class="text-sm text-gray-700 group-hover:underline group-hover:underline-offset-4">
      {{ title }}
    </h3>

    <div class="mt-1.5 flex items-center justify-between text-gray-900">
      <p class="tracking-wide">{{ price }}</p>

      <p class="text-xs tracking-wide uppercase">{{ colors }}</p>
    </div>
  </div>
  </a>
</li>

</template>

<script>
  export default {
   props: ['img1', 'img2', 'title', 'price', 'colors']
  };
</script>