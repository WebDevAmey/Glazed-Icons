<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hive.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
