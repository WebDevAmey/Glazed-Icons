<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/lotus.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
