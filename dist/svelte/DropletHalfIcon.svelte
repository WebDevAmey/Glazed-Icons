<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/droplet-half.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
