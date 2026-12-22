<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/server-bolt.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
