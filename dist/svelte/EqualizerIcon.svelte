<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/equalizer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
