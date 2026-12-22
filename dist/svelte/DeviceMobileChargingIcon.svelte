<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-mobile-charging.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
