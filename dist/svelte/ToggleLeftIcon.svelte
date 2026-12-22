<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/toggle-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
