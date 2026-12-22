<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pill.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
