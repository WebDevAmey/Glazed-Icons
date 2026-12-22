<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/artboard.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
