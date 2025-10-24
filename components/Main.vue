<script setup lang="ts">

</script>

<template>
  <div class="main">
    <Icon name="icons:logo" class="main__logo" />
    <Circle/>
  </div>
</template>

<style lang="scss" scoped>
    .main{
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      gap: 9.3rem;
      z-index: 2;
      box-sizing: border-box;
      padding: 6rem 0 6.4rem;
      &__logo{
        width: 14rem;
        height: 4.2rem;
        aspect-ratio: 140 / 42;
      }
      
  }
</style>