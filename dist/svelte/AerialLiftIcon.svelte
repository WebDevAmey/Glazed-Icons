<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/aerial-lift.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
