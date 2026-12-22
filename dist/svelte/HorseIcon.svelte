<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/horse.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
