<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ascend.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
