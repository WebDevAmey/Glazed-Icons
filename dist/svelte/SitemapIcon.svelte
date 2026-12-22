<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/sitemap.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
