<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrow-wave-right-up.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
