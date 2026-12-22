<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/photo-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
