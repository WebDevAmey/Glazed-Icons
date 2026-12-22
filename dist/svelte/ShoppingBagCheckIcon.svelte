<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-bag-check.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
