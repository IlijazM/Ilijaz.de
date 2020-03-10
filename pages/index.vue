<template>
  <div>
    <div class="container">
      <div>
        <BreathingBackground />
        <h1>Ilijaz Mehmedovic</h1>
      </div>
    </div>

    <div class="distance"></div>

    <div class="content">
      <article>HELLO</article>
    </div>
  </div>
</template>

<script>
import BreathingBackground from "~/components/BreathingBackground.vue";

export default {
  components: {
    BreathingBackground
  }
};
</script>

<style scoped>
h1 {
  z-index: 1;
  width: 100vw;

  font-size: 5vh;

  color: white;
}
</style>
