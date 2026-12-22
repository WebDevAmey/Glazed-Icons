<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dumpling.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
