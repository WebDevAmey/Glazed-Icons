<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/scale-outline.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
