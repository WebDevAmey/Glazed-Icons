<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/building-skyscraper.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
