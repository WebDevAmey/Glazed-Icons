<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ribbon-health.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
