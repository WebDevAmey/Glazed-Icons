<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/home-eco.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
