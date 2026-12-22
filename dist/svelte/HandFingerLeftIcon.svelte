<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/hand-finger-left.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
