<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/octagon.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
