<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/percentage-25.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
