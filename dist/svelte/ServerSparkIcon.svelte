<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/server-spark.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
