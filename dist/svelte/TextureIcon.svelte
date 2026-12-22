<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/texture.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
