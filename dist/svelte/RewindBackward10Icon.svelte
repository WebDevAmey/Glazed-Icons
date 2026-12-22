<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rewind-backward-10.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
