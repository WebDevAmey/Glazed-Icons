<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/presentation-analytics.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
