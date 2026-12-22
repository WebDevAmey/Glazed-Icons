<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/load-balancer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
