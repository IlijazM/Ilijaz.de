<template>
  <div class="container">
    <div>
      <BreathingBackground />
      <h1>Ilijaz Mehmedovic</h1>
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
.container {
  margin: 0 auto;
  min-height: 100vh;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

h1 {
  z-index: 1;

  font-size: 5vh;

  color: white;
}
</style>
