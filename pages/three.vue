<template>
  <div ref="body"></div>
</template>

<script>
import * as THREE from "three";

export default {
  data() {
    return {
      camera: null,
      scene: null,
      renderer: null,
      gltf: null,
      orbit_controls: null,
      transform_controls: null,

      assets: [],
      gltf_clicked_name: ""
    };
  },
  mounted() {
    this.setupCamera();
    this.setupScene();
    this.setupLight();

    this.testScene();

    this.setupRenderer();
    this.render();
  },
  methods: {
    setupCamera() {
      this.camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      this.camera.position.set(0, 2, 2);
    },
    setupScene() {
      this.scene = new THREE.Scene();
    },
    setupLight() {
      this.ambientLight = new THREE.AmbientLight(0xffffff);
      this.directionalLight = new THREE.DirectionalLight();

      this.directionalLight.position.set(1, 1, -1);

      this.scene.add(this.ambientLight);
      this.scene.add(this.directionalLight);
    },
    testScene() {
      var geometry = new THREE.BoxBufferGeometry();
      var material = new THREE.MeshPhongMaterial({ color: 0x777777 });
      this.cube = new THREE.Mesh(geometry, material);

      this.cube.translateY(1.2);
      this.cube.translateZ(-2);

      this.scene.add(this.cube);
    },
    setupRenderer() {
      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setClearColor("#dbdbdb");
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.gammaFactor = 1.5;
      this.renderer.gammaOutput = true;
      this.$refs.body.appendChild(this.renderer.domElement);
    },
    render() {
      requestAnimationFrame(this.render);
      this.renderer.render(this.scene, this.camera);

      this.cube.rotateY(0.1);
    }
  }
};
</script>

<style scoped>
.body {
  height: 100%;
}

canvas {
  width: 100% !important;
  height: 100%;
}
</style>