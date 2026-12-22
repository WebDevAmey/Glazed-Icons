<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/steering-wheel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
