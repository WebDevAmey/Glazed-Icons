<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/picture-in-picture.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
