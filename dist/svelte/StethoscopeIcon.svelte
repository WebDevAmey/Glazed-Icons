<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/stethoscope.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
