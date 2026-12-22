<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/circle-half.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
