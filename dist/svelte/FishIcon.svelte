<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/fish.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
