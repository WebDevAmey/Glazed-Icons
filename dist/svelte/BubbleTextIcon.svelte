<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bubble-text.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
