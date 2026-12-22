<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/moon-stars.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
