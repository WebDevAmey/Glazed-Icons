<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zodiac-pisces.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
