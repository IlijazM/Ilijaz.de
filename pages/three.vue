<template>
  <div ref="body"></div>
</template>

<script>
import * as THREE from "three";
import { InstancedInterleavedBuffer } from "three";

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
      this.camera.position.set(0, 2, 5);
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
      //       let material = new THREE.LineBasicMaterial({ color: 0x00ac00 });
      let material = new THREE.MeshPhongMaterial({ color: 0x777777 });

      let vertices = [];
      let indices = [];

      let i = 0;

      var geometry = new THREE.Geometry();

      const width = 100;
      const height = 100;

      for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
          geometry.vertices.push(
            new THREE.Vector3(
              x - width / 2 + 0.5,
              Math.random() * 2 - 5,
              -y + 2
            )
          );
        }
      }

      for (let x = 0; x < width - 1; x++) {
        for (let y = 0; y < height - 1; y++) {
          let i = y + x * height;
          geometry.faces.push(new THREE.Face3(i, i + height + 1, i + 1));
          geometry.faces.push(new THREE.Face3(i, i + height, i + height + 1));
        }
      }

      geometry.computeFaceNormals();

      let mesh = new THREE.Mesh(geometry, material);

      this.scene.add(mesh);
    },
    setupRenderer() {
      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setClearColor("#333333");
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.gammaFactor = 1.5;
      this.renderer.gammaOutput = true;
      this.$refs.body.appendChild(this.renderer.domElement);
    },
    render() {
      requestAnimationFrame(this.render);
      this.renderer.render(this.scene, this.camera);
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