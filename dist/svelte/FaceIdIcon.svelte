<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/face-id.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
