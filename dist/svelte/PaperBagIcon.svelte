<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/paper-bag.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
