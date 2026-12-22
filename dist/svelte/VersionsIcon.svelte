<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/versions.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
