<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/masks-theater.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
