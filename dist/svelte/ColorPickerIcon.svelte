<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/color-picker.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
