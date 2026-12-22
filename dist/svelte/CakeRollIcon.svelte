<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cake-roll.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
