<template>

 <article @click="handdleClick"class="rounded-[10px] hover:cursor-pointer border border-gray-200 bg-white px-4 pt-12 pb-4 ">
        <time datetime="2022-10-10" class="block text-xs text-gray-500"> {{ Date }} </time>

    <h3 class="mt-0.5 text-lg font-medium text-gray-900">
      {{ Title }}
    </h3>

  <div class="mt-4 flex flex-wrap gap-1">
    <span
      class="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs whitespace-nowrap text-purple-600"
    >
      {{Goal}}
    </span>

    <span
      class="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs whitespace-nowrap text-purple-600"
    >
      {{Category}}
    </span>
  </div>
</article>

</template>
<script>
export default {
    id: {
        type: String
    },
    props: ['id', 'Date','Title', 'Goal', 'Category'],
    methods:{
        handdleClick() {
        this.$router.push(`/project/${this.id}`);
        }
    },
};
</script>