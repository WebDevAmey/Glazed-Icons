<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layers-union.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
