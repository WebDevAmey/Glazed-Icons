<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/math-xy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
