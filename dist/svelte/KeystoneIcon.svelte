<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/keystone.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
