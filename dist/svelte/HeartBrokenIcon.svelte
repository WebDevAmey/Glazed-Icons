<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/heart-broken.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
