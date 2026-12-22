<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bread.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
