<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-bag-search.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
