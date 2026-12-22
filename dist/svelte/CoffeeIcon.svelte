<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/coffee.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
