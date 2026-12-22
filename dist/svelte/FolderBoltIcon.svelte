<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/folder-bolt.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
