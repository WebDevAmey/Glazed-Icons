<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/abc.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
