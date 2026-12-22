<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/temperature-minus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
