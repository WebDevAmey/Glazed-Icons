<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/package.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
