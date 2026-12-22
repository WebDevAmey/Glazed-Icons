<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/phases.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
