<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/cup.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
