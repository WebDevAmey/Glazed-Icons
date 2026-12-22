<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lasso.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
