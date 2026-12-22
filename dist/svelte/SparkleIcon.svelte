<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sparkle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
