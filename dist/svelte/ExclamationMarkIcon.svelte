<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/exclamation-mark.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
