<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/pray.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
