<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/user-bolt.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
