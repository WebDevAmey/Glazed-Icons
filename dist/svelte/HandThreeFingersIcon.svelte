<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hand-three-fingers.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
