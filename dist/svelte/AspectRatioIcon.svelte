<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/aspect-ratio.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
