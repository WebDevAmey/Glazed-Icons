<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/window-maximize.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
