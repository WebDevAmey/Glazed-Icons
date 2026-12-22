<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/exclamation-circle.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
