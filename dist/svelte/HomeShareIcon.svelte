<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/home-share.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
