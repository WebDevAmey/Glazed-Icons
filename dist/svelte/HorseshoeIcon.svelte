<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/horseshoe.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
