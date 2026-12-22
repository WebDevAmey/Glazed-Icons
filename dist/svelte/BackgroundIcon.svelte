<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/background.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
