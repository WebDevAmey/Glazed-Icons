<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/package-export.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
