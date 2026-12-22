<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/swimming.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
