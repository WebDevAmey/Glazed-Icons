<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wave-sine.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
