<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/highlight.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
