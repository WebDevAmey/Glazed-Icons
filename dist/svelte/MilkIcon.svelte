<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/milk.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
