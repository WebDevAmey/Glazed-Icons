<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ladle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
