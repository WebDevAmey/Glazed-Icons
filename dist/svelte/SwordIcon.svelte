<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sword.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
