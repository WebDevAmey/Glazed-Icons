<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/source-code.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
