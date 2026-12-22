<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/input-ai.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
