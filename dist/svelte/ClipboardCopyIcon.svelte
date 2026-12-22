<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clipboard-copy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
