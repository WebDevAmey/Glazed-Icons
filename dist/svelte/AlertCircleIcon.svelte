<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/alert-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
