<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/rose.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
