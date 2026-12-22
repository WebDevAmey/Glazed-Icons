<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-community.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
