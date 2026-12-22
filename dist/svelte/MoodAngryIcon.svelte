<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/mood-angry.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
