<template>
  <div class="container" ref="container"></div>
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
      gltf_clicked_name: "",

      time: 0,
      randomIndices: []
    };
  },
  mounted() {
    this.setupCamera();
    this.setupScene();
    this.setupLight();

    this.testScene();

    this.setupRenderer();
    this.render();

    window.addEventListener("resize", this.resize);
  },
  methods: {
    setupCamera() {
      this.camera = new THREE.PerspectiveCamera(
        140,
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
      this.ambientLight = new THREE.AmbientLight(0x222222, 0.1);
      this.directionalLight = new THREE.DirectionalLight(0xffffff, 0.2);

      this.directionalLight.position.set(10, 10, 1);

      this.scene.add(this.ambientLight);
      this.scene.add(this.directionalLight);
    },
    testScene() {
      let material = new THREE.MeshLambertMaterial({
        vertexColors: THREE.VertexColors
      });

      let vertices = [];
      let indices = [];

      let i = 0;

      var geometry = new THREE.Geometry();

      geometry.colorsNeedUpdate = true;

      const width = 25;
      const height = 15;
      const color = 0x333333;

      for (let x = 0; x < width; x++) {
        for (let y = 0; y < height; y++) {
          geometry.vertices.push(
            new THREE.Vector3(
              (x - width / 2 + 0.5) * 80,
              (-y + height / 2) * 80,
              Math.random() * 15
            )
          );
        }
      }

      for (let x = 0; x < width - 1; x++) {
        for (let y = 0; y < height - 1; y++) {
          let i = y + x * height;
          let face;

          face = new THREE.Face3(i + height + 1, i, i + 1);
          face.vertexColors.push(
            new THREE.Color(color),
            new THREE.Color(color),
            new THREE.Color(color)
          );
          geometry.faces.push(face);

          face = new THREE.Face3(i + height, i, i + height + 1);
          face.vertexColors.push(
            new THREE.Color(color),
            new THREE.Color(color),
            new THREE.Color(color)
          );
          geometry.faces.push(face);
        }
      }

      geometry.computeFaceNormals();

      let mesh = new THREE.Mesh(geometry, material);
      mesh.translateZ(-150);

      this.bgm = mesh;

      this.scene.add(mesh);
    },
    setupRenderer() {
      this.renderer = new THREE.WebGLRenderer({ antialias: true });
      this.renderer.setClearColor("#111111");
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.gammaFactor = 1.5;
      this.renderer.gammaOutput = true;
      this.$refs.container.appendChild(this.renderer.domElement);
    },
    render() {
      requestAnimationFrame(this.render);

      if (this.time % 100 == 0) {
        this.randomIndices = [];
        for (let i = 0; i < 100; i++) {
          this.randomIndices.push(
            Math.floor(Math.random() * this.bgm.geometry.vertices.length)
          );
        }
      }

      this.time++;

      for (let i = 0; i < this.randomIndices.length; i++) {
        let el = this.bgm.geometry.vertices[this.randomIndices[i]];
        el.z += Math.sin(this.time / 40) * 0.04;

        if (el.z > 15) el.z = 15;
        if (el.z < -15) el.z = -15;
      }

      this.bgm.geometry.verticesNeedUpdate = true;
      this.bgm.geometry.normalsNeedUpdate = true;
      this.bgm.geometry.computeFaceNormals();

      this.renderer.render(this.scene, this.camera);
    },
    resize() {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
  }
};
</script>

<style scoped>
.container {
  position: absolute;

  z-index: -100;
  top: 0;
  left: 0;

  display: flex;

  width: 100vw;
  max-width: 100%;
  height: 100vh;
  max-height: 100%;

  background-image: url("/staticbackground.png");
  background-position: center center;
  background-size: cover;
}
</style>