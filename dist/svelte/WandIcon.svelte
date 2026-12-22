<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wand.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
