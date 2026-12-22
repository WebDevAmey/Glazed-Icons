<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-funnel.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
