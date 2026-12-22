<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/road-sign.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
