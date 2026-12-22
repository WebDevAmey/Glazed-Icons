<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/row-insert-bottom.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
