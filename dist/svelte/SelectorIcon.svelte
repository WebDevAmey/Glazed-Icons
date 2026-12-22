<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/selector.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
