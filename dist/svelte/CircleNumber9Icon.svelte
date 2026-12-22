<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-number-9.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
