<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/braille.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
