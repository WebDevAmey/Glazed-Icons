<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/bulldozer.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
