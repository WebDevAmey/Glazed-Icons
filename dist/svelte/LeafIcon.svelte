<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/leaf.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
