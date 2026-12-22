<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bubbles.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
