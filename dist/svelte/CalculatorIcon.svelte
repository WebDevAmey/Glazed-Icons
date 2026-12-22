<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/calculator.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
