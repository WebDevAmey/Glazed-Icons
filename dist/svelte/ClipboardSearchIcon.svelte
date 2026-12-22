<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clipboard-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
