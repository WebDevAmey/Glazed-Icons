<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/arrows-left-right.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
