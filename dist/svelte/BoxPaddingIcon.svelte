<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/box-padding.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
