<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/app-window.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
