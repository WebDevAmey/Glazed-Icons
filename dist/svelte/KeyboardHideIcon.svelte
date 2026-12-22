<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/keyboard-hide.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
