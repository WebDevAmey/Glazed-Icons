<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/joker.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
