<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shopping-bag-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
