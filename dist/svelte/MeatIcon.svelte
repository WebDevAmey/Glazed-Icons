<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/meat.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
