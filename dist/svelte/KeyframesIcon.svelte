<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/keyframes.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
