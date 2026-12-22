<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/underline.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
