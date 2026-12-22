<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/shirt-sport.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
