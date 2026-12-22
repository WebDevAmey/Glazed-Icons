<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/file-music.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
