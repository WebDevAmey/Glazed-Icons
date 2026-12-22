<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bubble.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
