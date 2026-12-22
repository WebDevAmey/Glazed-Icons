<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/id-badge.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
