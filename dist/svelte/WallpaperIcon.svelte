<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/wallpaper.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
