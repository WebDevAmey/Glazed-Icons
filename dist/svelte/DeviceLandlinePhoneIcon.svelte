<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/device-landline-phone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
