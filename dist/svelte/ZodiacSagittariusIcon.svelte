<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/zodiac-sagittarius.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
