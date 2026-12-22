<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chair-director.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
