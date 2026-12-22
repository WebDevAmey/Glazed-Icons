<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/external-link.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
