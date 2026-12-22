<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/dice-4.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
