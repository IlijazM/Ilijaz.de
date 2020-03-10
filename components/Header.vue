<template>
  <header>
    <h1>ILIJAZ DE</h1>

    <div class="right">
      <nav>
        <li>
          <a>Home</a>
        </li>
        <li>
          <a>About</a>
        </li>
        <li>
          <a>Programming</a>
        </li>
        <li>
          <a>Webdesign</a>
        </li>
        <li>
          <a>Contact</a>
        </li>
      </nav>
    </div>
  </header>
</template>

<script>
export default {};
</script>

<style scoped>
header {
  position: fixed;

  display: flex;
  width: 100%;

  margin-top: 25px;
  padding: 0 100px;

  color: white;
}

header .right {
  margin-left: auto;
}

nav {
  display: flex;

  height: 100%;
}

nav li {
  display: flex;
  align-items: center;

  height: 100%;
  padding: 0 15px;
}

nav li a {
  color: white;
  text-decoration: none;
}
</style>