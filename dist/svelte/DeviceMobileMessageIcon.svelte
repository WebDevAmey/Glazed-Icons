<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-mobile-message.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
