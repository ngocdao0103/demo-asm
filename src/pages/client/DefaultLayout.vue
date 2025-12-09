<script setup>
import Header from '../../components/Header.vue';
import Footer from '../../components/Footer.vue';
</script>

<template>
  <Header></Header>
  <!-- <Banner></Banner> -->
  <div class="container-fluid">
    <!-- <Home></Home> -->
     <RouterView></RouterView>
  </div>
  <Footer></Footer>
</template>