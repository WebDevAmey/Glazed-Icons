<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/paint.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
