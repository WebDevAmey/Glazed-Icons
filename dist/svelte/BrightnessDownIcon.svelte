<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/brightness-down.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
