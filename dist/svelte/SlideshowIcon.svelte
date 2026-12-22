<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/slideshow.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
