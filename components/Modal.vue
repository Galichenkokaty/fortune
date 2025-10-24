<script setup lang="ts">
const { result } = defineProps<{
        result: {
            id: number, 
            name: string, 
            htmlContent: string, 
            textColor: string, 
            background: string
        }
    }>()
</script>

<template>
    <div class="modal">
        <div class="modal__wrap">
            <h2 class="modal__title text-border-gradient">Ты молодец!</h2>
            <p class="modal__text text-border-gradient">Вот твои {{ result.name }}</p>
            <button class="modal__btn btn">
                <span class="modal__btn-text btn-text text-border-gradient">Забрать</span>
            </button>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    .modal{
        width: 100%;
        height: 100%;
        background-color: rgb(32, 10, 67, 0.7);
        position: fixed;
        top: 0;
        left: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        &__wrap{
            max-width: 51.8rem;
            width: 100%;
            border-radius: 6.3rem;
            padding: 8.7rem 4rem 4rem;
            background: linear-gradient(170deg, #5977C3 , #54268D);
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        &__title{
            font-size: 4rem;
            line-height: 4.8rem;
            margin: 0;
        }
        &__text{
            margin: 4.8rem 0 6.2rem;
            color: #F5BA00;
            font-size: 4rem;
            line-height: 4.8rem;
        }
        &__btn{
            width: 100%;
        }
    }
</style>