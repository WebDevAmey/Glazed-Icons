<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/topology-star.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
