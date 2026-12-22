<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/crocus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
