<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mobile-pay.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
