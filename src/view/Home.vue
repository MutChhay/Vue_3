<template>
    <div>
        
        <Banner />
        <Item />    
    </div>
</template>

<script>
import Banner from '../components/banner.vue';
import Item from '../components/Item.vue';

export default {
   components: {
       Banner,
        Item,
   },
};
</script>