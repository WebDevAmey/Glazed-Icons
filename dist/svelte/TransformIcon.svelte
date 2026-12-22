<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/transform.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
