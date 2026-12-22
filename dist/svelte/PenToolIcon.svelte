<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pen-tool.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
