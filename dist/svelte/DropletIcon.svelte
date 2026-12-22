<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/droplet.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
