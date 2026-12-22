<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/face-mask.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
