<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/border-style.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
