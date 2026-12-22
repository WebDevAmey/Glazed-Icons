<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layers-linked.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
