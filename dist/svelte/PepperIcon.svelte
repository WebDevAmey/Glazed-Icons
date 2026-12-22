<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pepper.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
