<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/balloon.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
