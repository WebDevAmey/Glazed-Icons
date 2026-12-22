<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/report-analytics.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
