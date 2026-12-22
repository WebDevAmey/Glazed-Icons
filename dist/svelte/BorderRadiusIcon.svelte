<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/border-radius.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
