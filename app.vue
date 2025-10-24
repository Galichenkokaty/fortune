<script setup lang="ts">


</script>

<template>
  <div class="page">
    <Main/>
    <!-- <Icon name="icons:background" class="page__bg" /> -->
  </div>
</template>
<style lang="scss" scoped>
  .page{
    box-sizing: border-box;
      &__bg{
        width: 100vw;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        background-size: cover;
        background-position: center;
      }
  }
</style>