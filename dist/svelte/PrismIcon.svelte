<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/prism.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
