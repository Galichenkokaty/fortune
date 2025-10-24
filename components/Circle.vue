<script setup lang="ts">

import { Roulette } from 'vue3-roulette'
const wheel = ref(null);
const items = [
  { id: 1, name: "50", htmlContent: "50", textColor: "", background: "linear-gradient(0deg, #340F6D, #4C2686)" },
  { id: 2, name: "Пусто", htmlContent: "Пусто", textColor: "", background: "linear-gradient(0deg, #262676, #4D70B6)" },
  { id: 3, name: "100", htmlContent: "100", textColor: "", background: "linear-gradient(0deg, #340F6D, #4C2686)" },
  { id: 4, name: "Повтор", htmlContent: "Повтор", textColor: "", background: "linear-gradient(0deg, #262676, #4D70B6)" },
  { id: 5, name: "150", htmlContent: "150", textColor: "", background: "linear-gradient(0deg, #340F6D, #4C2686)" },
  { id: 6, name: "Пусто", htmlContent: "Пусто", textColor: "", background: "linear-gradient(0deg, #262676, #4D70B6)" },
  { id: 7, name: "300", htmlContent: "300", textColor: "", background: "linear-gradient(0deg, #340F6D, #4C2686)" },
  { id: 8, name: "Повтор", htmlContent: "Повтор", textColor: "", background: "linear-gradient(0deg, #262676, #4D70B6)" },
];

const modalResult = ref(false)
const result = ref<number>(0);
const start = ref<number>(0);

function launchWheel (){
  wheel.value.launchWheel();
}

const onWheelEnd = () =>{
    setTimeout(()=>{
        modalResult.value = true
    }, 1800)
    result.value = 6
}

const wheelStartedCallback = () =>{
    start.value = result.value
}

</script>

<template>
    <div class="circle">
        <div class="circle__fortune">
            <Roulette 
                ref="wheel" 
                :items="items" 
                :easing="'bounce'"
                :firstItemIndex="{value: 0}"
                :wheelResultIndex="{value: 6}" 
                @wheel-end="onWheelEnd"
                @wheel-start="wheelStartedCallback"
                :centered-indicator="true"
                :counter-clockwise="false"
            />
        </div>
        <button @click="launchWheel" class="circle__btn btn">
            <span class="circle__btn-text btn-text text-border-gradient">крути</span>
        </button>
        <Modal 
            v-if="modalResult"
            :result="items[result]"
        />
    </div>
</template>


<style lang="scss" scoped>
    .circle{
        margin-top: 8rem;
        display: flex;
        flex-direction: column;
        gap: 9.3rem;
        
        &__fortune{
            position: relative;
            width: 48.1rem;
            height: 48.1rem;
        }
        &__fortune::before{
            content: '';
            background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg width='566' height='566' viewBox='0 0 566 566' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath fill-rule='evenodd' clip-rule='evenodd' d='M565.183 282.591C565.183 438.662 438.662 565.183 282.591 565.183C126.52 565.183 0 438.662 0 282.591C0 126.52 126.52 0 282.591 0C438.662 0 565.183 126.52 565.183 282.591ZM282.617 518.261C412.628 518.261 518.022 412.867 518.022 282.857C518.022 152.847 412.628 47.453 282.617 47.453C152.607 47.453 47.2133 152.847 47.2133 282.857C47.2133 412.867 152.607 518.261 282.617 518.261Z' fill='url(%23paint0_linear_1_57)'/%3e%3cpath fill-rule='evenodd' clip-rule='evenodd' d='M540.233 282.677C540.233 425.435 424.505 541.163 281.747 541.163C138.989 541.163 23.2612 425.435 23.2612 282.677C23.2612 139.92 138.989 24.1917 281.747 24.1917C424.505 24.1917 540.233 139.92 540.233 282.677ZM282.704 518.347C412.714 518.347 518.108 412.953 518.108 282.943C518.108 152.933 412.714 47.539 282.704 47.539C152.693 47.539 47.2994 152.933 47.2994 282.943C47.2994 412.953 152.693 518.347 282.704 518.347Z' fill='url(%23paint1_linear_1_57)' fill-opacity='0.8'/%3e%3cpath fill-rule='evenodd' clip-rule='evenodd' d='M522.883 283.307C522.883 416.135 415.205 523.814 282.377 523.814C149.549 523.814 41.8701 416.135 41.8701 283.307C41.8701 150.479 149.549 42.8008 282.377 42.8008C415.205 42.8008 522.883 150.479 522.883 283.307ZM282.402 518.562C412.307 518.562 517.657 413.238 517.657 283.307C517.657 153.352 412.357 48.0269 282.402 48.0269C152.446 48.0269 47.1214 153.377 47.1214 283.307C47.1214 413.238 152.496 518.562 282.402 518.562Z' fill='url(%23paint2_linear_1_57)'/%3e%3cdefs%3e%3clinearGradient id='paint0_linear_1_57' x1='76.9745' y1='161.264' x2='347.824' y2='565.759' gradientUnits='userSpaceOnUse'%3e%3cstop stop-color='%23789CD2'/%3e%3cstop offset='0.48' stop-color='%23403EA6'/%3e%3cstop offset='1' stop-color='%233E1E72'/%3e%3c/linearGradient%3e%3clinearGradient id='paint1_linear_1_57' x1='169.383' y1='56.0978' x2='329.662' y2='509.009' gradientUnits='userSpaceOnUse'%3e%3cstop stop-color='%235977C4'/%3e%3cstop offset='1' stop-color='%2354268D'/%3e%3c/linearGradient%3e%3clinearGradient id='paint2_linear_1_57' x1='107.381' y1='180.049' x2='337.894' y2='524.304' gradientUnits='userSpaceOnUse'%3e%3cstop stop-color='%23789CD2'/%3e%3cstop offset='0.48' stop-color='%23403EA6'/%3e%3cstop offset='1' stop-color='%233E1E72'/%3e%3c/linearGradient%3e%3c/defs%3e%3c/svg%3e ");
            background-size: 57.8rem 57.8rem;
            width: 57.8rem;
            height: 57.8rem;
            display: block;
            position: absolute;
            left: -4.8rem;
            top: -4.9rem;
        }
    }
</style>