<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lock-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
