<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rewind-forward-5.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
