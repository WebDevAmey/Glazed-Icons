<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/color-swatch-off.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
