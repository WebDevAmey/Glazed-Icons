<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cube-3d-sphere.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
