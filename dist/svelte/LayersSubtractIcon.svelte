<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/layers-subtract.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
