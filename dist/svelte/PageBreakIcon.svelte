<script>
  import Tile from './Tile.svelte';
  import icon from '../icons/page-break.js';
  let props = $props();
</script>

<Tile {...props} {icon} />
