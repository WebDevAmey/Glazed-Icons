<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/news.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
