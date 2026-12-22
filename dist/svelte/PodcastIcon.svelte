<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/podcast.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
