<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-number-5.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
