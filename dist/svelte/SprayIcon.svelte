<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/spray.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
