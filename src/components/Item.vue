<template>
    <section class="bg-white py-8 px-4 sm:py-12 sm:px-6 lg:py-16 lg:px-8">
         <ul class="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-4 xl:gap-x-8">
            <item1 v-for="value in items"
                :key="value.title"
                :img1="value.img1"
                :img2="value.img2"
                :title="value.title"
                :price="value.price"
                :colors="value.colors"
            />
            </ul>
    </section>
    
</template>

<script>
    import item1 from './cart/Item1.vue';
    export default {
        components: {
            item1,
        },
        data() {
            return {
                items: [
                    {
                        title: 'Limited Edition Sports Trainer',
                        price: '$189.99',
                        colors: '6 Colors',
                        img1: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                        img2: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                    },
                    {
                        title: 'Limited Edition Sports Trainer',
                        price: '$163.99',
                        colors: '1 Colors',
                        img1: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                        img2: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                    },
                    {
                        title: 'Limited Edition Sports Trainer',
                        price: '$189.99',
                        colors: '6 Colors',
                        img1: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                        img2: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                    },
                    {
                        title: 'Limited Edition Sports Trainer',
                        price: '$189.99',
                        colors: '6 Colors',
                        img1: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                        img2: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1450&q=80',
                    },
                    
                ],
            };
        },
    };

</script>