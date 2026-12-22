<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pencil.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
