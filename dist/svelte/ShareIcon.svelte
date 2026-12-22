<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/share.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
