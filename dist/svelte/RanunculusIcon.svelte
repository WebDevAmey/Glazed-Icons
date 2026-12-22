<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ranunculus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
