<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/chart-cohort.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
