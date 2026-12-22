<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/scribble.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
