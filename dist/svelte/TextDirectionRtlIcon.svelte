<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/text-direction-rtl.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
