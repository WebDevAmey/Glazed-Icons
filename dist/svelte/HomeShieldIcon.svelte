<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/home-shield.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
