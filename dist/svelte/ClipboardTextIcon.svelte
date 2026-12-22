<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/clipboard-text.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
