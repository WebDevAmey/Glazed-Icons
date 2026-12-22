<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/candy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
