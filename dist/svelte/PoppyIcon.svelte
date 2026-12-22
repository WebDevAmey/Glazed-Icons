<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/poppy.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
