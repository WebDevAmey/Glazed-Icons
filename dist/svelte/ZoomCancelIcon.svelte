<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zoom-cancel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
