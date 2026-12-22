<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/qrcode.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
