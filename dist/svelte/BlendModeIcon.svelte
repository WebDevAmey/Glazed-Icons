<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/blend-mode.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
