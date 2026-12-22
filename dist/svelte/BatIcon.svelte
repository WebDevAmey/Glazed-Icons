<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bat.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
