<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/filter.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
