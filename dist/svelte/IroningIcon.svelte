<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/ironing.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
