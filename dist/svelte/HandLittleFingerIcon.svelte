<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hand-little-finger.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
