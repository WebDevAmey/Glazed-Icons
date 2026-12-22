<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/engine.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
