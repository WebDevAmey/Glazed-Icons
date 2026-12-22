<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lego.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
