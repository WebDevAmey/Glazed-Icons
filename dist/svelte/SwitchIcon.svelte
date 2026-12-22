<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/switch.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
