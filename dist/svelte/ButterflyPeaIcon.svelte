<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/butterfly-pea.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
