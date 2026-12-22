<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/medal-2.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
