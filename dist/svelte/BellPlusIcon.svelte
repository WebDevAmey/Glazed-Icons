<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bell-plus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
