<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/column-insert-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
