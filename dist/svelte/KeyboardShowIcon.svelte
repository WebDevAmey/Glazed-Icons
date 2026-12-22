<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/keyboard-show.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
