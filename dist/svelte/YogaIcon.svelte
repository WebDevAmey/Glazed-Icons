<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/yoga.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
