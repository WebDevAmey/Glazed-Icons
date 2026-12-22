<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/smoking-no.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
