<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/slope.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
