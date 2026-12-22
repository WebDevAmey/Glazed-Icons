<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/aperture.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
