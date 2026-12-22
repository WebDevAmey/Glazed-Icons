<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ai.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
